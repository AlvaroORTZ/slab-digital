<?php
// Formulario de contacto de slabdigital.es: recibe el POST del formulario y lo envía por correo
// con mail() de PHP del hosting. Los destinatarios están aquí y no aparecen en la web.
// No guarda nada en el servidor: los datos solo viajan en el correo.

header('Content-Type: application/json; charset=utf-8');
header('X-Robots-Tag: noindex');

const DESTINATARIOS = ['info@slabdigital.es', 'mariapia@slabdigital.es', 'alvaro.ortiz@office2000.es'];
const REMITENTE = 'info@slabdigital.es'; // buzón del propio dominio (evita que el correo acabe en spam)
const ASUNTO = 'Nuevo mensaje desde slabdigital.es';

function responder($ok, $error = '', $codigo = 200) {
  http_response_code($codigo);
  echo json_encode($ok ? ['ok' => true] : ['ok' => false, 'error' => $error], JSON_UNESCAPED_UNICODE);
  exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') responder(false, 'Método no permitido.', 405);

// Trampa para robots: si viene relleno, se responde como si se hubiera enviado
if (!empty($_POST['web'])) responder(true);

$limpiar = function ($v, $max) { return mb_substr(trim(str_replace("\0", '', (string)($v ?? ''))), 0, $max); };
$nombre  = preg_replace('/[\r\n]+/', ' ', $limpiar($_POST['nombre'] ?? '', 120));
$email   = $limpiar($_POST['email'] ?? '', 200);
$mensaje = $limpiar($_POST['mensaje'] ?? '', 5000);
$servicio = preg_replace('/[\r\n]+/', ' ', $limpiar($_POST['servicio'] ?? '', 120));
$acepto  = !empty($_POST['acepto']);

if ($nombre === '') responder(false, 'Escribe tu nombre.', 422);
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || preg_match('/[\r\n]/', $email)) responder(false, 'Revisa tu email.', 422);
if (!$acepto) responder(false, 'Tienes que aceptar la política de privacidad.', 422);

$cuerpo = "Nuevo mensaje desde el formulario de slabdigital.es\n\n"
        . "Nombre: $nombre\n"
        . "Email: $email\n"
        . "Qué necesita: " . ($servicio !== '' ? $servicio : '(sin indicar)') . "\n"
        . "Fecha: " . date('d/m/Y H:i') . "\n"
        . "Aceptó la política de privacidad: sí\n\n"
        . "Mensaje:\n" . ($mensaje !== '' ? $mensaje : '(sin mensaje)') . "\n";

$cabeceras = implode("\r\n", [
  'From: Slab <' . REMITENTE . '>',
  'Reply-To: ' . $email,
  'MIME-Version: 1.0',
  'Content-Type: text/plain; charset=UTF-8',
  'Content-Transfer-Encoding: 8bit',
]);
$asunto = '=?UTF-8?B?' . base64_encode(ASUNTO . ' · ' . $nombre) . '?=';

$enviado = @mail(implode(', ', DESTINATARIOS), $asunto, $cuerpo, $cabeceras, '-f' . REMITENTE);
if (!$enviado) responder(false, 'No se ha podido enviar el mensaje. Escríbenos a info@slabdigital.es.', 500);
responder(true);
