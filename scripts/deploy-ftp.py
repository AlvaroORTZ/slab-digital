#!/usr/bin/env python3

import os
import json
import hashlib
from ftplib import FTP, FTP_TLS, error_perm
from pathlib import Path
from datetime import datetime

def calculate_sha256(file_path):
    """Calculate SHA256 hash of a file."""
    sha256_hash = hashlib.sha256()
    with open(file_path, "rb") as f:
        for byte_block in iter(lambda: f.read(4096), b""):
            sha256_hash.update(byte_block)
    return sha256_hash.hexdigest()

def build_local_manifest():
    """Build manifest of dist/ directory with SHA256 hashes."""
    manifest = {}
    dist_path = Path("dist")

    if not dist_path.exists():
        raise FileNotFoundError("dist/ directory not found. Run 'npm run build' first.")

    for file_path in dist_path.rglob("*"):
        if file_path.is_file():
            relative_path = str(file_path.relative_to(dist_path)).replace("\\", "/")
            file_hash = calculate_sha256(file_path)
            manifest[relative_path] = file_hash

    return manifest

def download_remote_manifest(ftp):
    """Download existing .deploy-manifest.json from FTP server."""
    try:
        manifest_data = []

        def handle_binary(more_data):
            manifest_data.append(more_data)

        ftp.retrbinary(f"RETR .deploy-manifest.json", handle_binary)
        return json.loads(b"".join(manifest_data).decode("latin-1"))
    except Exception:
        return {}

def remote_site_present(ftp, local_manifest):
    """True si los archivos de la raíz de dist/ siguen en el servidor.
    Si el listado falla, se asume que sí para no forzar subidas completas sin motivo."""
    try:
        ftp.cwd("/")
        remote_names = {name.rsplit("/", 1)[-1] for name in ftp.nlst()}
    except Exception:
        return True
    root_files = [p for p in local_manifest if "/" not in p and p != ".deploy-manifest.json"]
    return all(name in remote_names for name in root_files)

def connect_ftp():
    """Connect to FTP server with proper configuration."""
    raw = {k: os.environ.get(k) or "" for k in ("FTP_HOST", "FTP_USER", "FTP_PASSWORD")}
    # Al pegar los secretos es fácil colar un espacio o un salto de línea: se quitan.
    for k, v in raw.items():
        if v != v.strip():
            print(f"   ⚠ {k} tenía espacios o saltos de línea al principio o al final; se ignoran")
    host = raw["FTP_HOST"].strip()
    for prefix in ("ftp://", "ftps://"):
        if host.lower().startswith(prefix):
            host = host[len(prefix):]
    host = host.rstrip("/")
    user = raw["FTP_USER"].strip()
    password = raw["FTP_PASSWORD"].strip()

    if not all([host, user, password]):
        raise ValueError("Missing FTP credentials: FTP_HOST, FTP_USER, or FTP_PASSWORD")
    print(f"   Usuario: {len(user)} caracteres{' (con @)' if '@' in user else ' (sin @)'}")

    ftp = FTP_TLS(encoding="latin-1")
    ftp.connect(host, 21, timeout=30)
    try:
        ftp.auth()
    except error_perm as e:
        # Sin soporte TLS en el servidor: se sigue en FTP plano para no romper el deploy.
        print(f"   ⚠ El servidor no admite FTPS ({e}); usando FTP sin cifrar")
        ftp = FTP(encoding="latin-1")
        ftp.connect(host, 21, timeout=30)
        ftp.login(user, password)
        return ftp
    try:
        ftp.login(user, password)
    except error_perm as e:
        if not str(e).startswith("530"):
            raise
        # Algunos servidores rechazan el usuario por FTPS y lo aceptan en FTP plano.
        print(f"   ⚠ Acceso rechazado por FTPS ({e}); se reintenta en FTP sin cifrar")
        ftp = FTP(encoding="latin-1")
        ftp.connect(host, 21, timeout=30)
        ftp.login(user, password)
        return ftp
    ftp.prot_p()
    print("   🔒 Conexión cifrada (FTPS)")
    return ftp

def deploy_files():
    """Execute incremental FTP deployment."""
    print("=== newo2 - FTP Deployment ===\n")

    try:
        # Build local manifest
        print("📦 Building local file manifest...")
        local_manifest = build_local_manifest()
        print(f"   Found {len(local_manifest)} files\n")

        # Connect to FTP
        print("🔗 Connecting to FTP server...")
        ftp = connect_ftp()
        print("   Conectado\n")

        try:
            # Download remote manifest
            print("📋 Downloading existing manifest from server...")
            remote_manifest = download_remote_manifest(ftp)
            print(f"   Previous deployment had {len(remote_manifest)} files\n")

            # Si el manifiesto dice que la web está subida pero faltan archivos en el servidor
            # (por ejemplo, tras instalar y desinstalar un WordPress en la misma carpeta),
            # se ignora y se vuelve a subir todo.
            if remote_manifest and not remote_site_present(ftp, local_manifest):
                print("   ⚠ Faltan archivos de la web en el servidor: se vuelve a subir todo\n")
                remote_manifest = {}

            # Calculate changes
            uploaded_files = []
            deleted_files = []
            unchanged_files = []

            # Upload new and modified files
            print("📤 Uploading files...")
            for file_path, file_hash in local_manifest.items():
                if file_path not in remote_manifest or remote_manifest[file_path] != file_hash:
                    try:
                        # Ensure directory exists on FTP
                        dir_path = file_path.rsplit("/", 1)[0] if "/" in file_path else ""
                        if dir_path:
                            ensure_remote_dir(ftp, dir_path)

                        # Go back to root before upload
                        try:
                            ftp.cwd("/")
                        except:
                            pass

                        # Upload file
                        with open(f"dist/{file_path}", "rb") as f:
                            ftp.storbinary(f"STOR {file_path}", f)
                        uploaded_files.append(file_path)
                        print(f"   ✓ {file_path}")
                    except Exception as e:
                        print(f"   ✗ Error uploading {file_path}: {e}")
                        raise
                else:
                    unchanged_files.append(file_path)

            if not uploaded_files and not deleted_files:
                print("   (no changes)\n")
            else:
                print()

            # Delete files that no longer exist in dist/
            print("🗑️  Removing old files...")
            for file_path in remote_manifest.keys():
                if file_path not in local_manifest and file_path != ".deploy-manifest.json":
                    try:
                        ftp.delete(file_path)
                        deleted_files.append(file_path)
                        print(f"   ✓ {file_path}")
                    except Exception as e:
                        print(f"   ⚠ Warning: Could not delete {file_path}: {e}")

            local_dirs = {str(Path(p).parent) for p in local_manifest}
            stale_dirs = {str(parent) for p in deleted_files for parent in Path(p).parents if str(parent) != "."}
            for dir_path in sorted(stale_dirs - local_dirs, key=lambda d: d.count("/"), reverse=True):
                try:
                    ftp.rmd(dir_path)
                    print(f"   ✓ {dir_path}/")
                except error_perm:
                    pass

            if not deleted_files:
                print("   (no deletions)\n")
            else:
                print()

            # Upload new manifest
            print("💾 Uploading deployment manifest...")
            manifest_json = json.dumps(local_manifest, indent=2)
            ftp.storbinary(f"STOR .deploy-manifest.json",
                          __import__('io').BytesIO(manifest_json.encode("latin-1")))
            print("   ✓ Manifest uploaded\n")

            # Print summary
            print("=== Deployment Summary ===")
            print(f"✓ Uploaded:  {len(uploaded_files)} files")
            print(f"✗ Deleted:   {len(deleted_files)} files")
            print(f"→ Unchanged: {len(unchanged_files)} files")
            print(f"📊 Total:    {len(local_manifest)} files\n")

            if uploaded_files:
                print("Uploaded files:")
                for f in uploaded_files[:10]:
                    print(f"  - {f}")
                if len(uploaded_files) > 10:
                    print(f"  ... and {len(uploaded_files) - 10} more")

            if deleted_files:
                print("\nDeleted files:")
                for f in deleted_files[:10]:
                    print(f"  - {f}")
                if len(deleted_files) > 10:
                    print(f"  ... and {len(deleted_files) - 10} more")

            print("\n✅ Deployment completed successfully!")

        finally:
            ftp.quit()

    except Exception as e:
        print(f"\n❌ Deployment failed: {e}")
        raise

def ensure_remote_dir(ftp, path):
    """Ensure directory exists on FTP server, creating if needed."""
    # Start from root
    try:
        ftp.cwd("/")
    except:
        pass

    parts = path.split("/")
    for part in parts:
        if not part:
            continue

        try:
            ftp.cwd(part)
        except error_perm:
            ftp.mkd(part)
            ftp.cwd(part)

if __name__ == "__main__":
    deploy_files()
