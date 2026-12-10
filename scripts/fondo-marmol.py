# Genera src/assets/marmol-negro.webp: mármol negro de líneas fluidas hecho con ruido propio (sin imágenes de terceros).
# Uso: python3 scripts/fondo-marmol.py salida.jpg 7   (el 7 es la semilla usada en la web)
import numpy as np, sys
from PIL import Image
W,H=2400,1500
rng=np.random.default_rng(int(sys.argv[2]) if len(sys.argv)>2 else 7)
def noise(x,y,oct=4,seed=0):
    r=np.random.default_rng(seed); v=np.zeros_like(x); a=1; f=1
    for o in range(oct):
        for k in range(3):
            th=r.uniform(0,2*np.pi); ph=r.uniform(0,2*np.pi)
            v+=a*np.sin(f*(x*np.cos(th)+y*np.sin(th))*r.uniform(.8,1.3)+ph)
        a*=.5; f*=2
    return v/3
y,x=np.mgrid[0:H,0:W].astype(np.float32)
x/=1000; y/=1000
x0=x+0.6*y
q1=noise(x,y,4,1); q2=noise(x+5.2,y+1.3,4,2)
r1=noise(x+2.0*q1+1.7,y+2.0*q2+9.2,4,3); r2=noise(x+2.0*q1+8.3,y+2.0*q2+2.8,4,4)
f=0.8*noise(x+2.6*r1,y+2.6*r2,3,5)+1.6*(x*0.55-y*0.85)+0.5*r1
bands=np.abs(np.sin(f*34.0))
lines=np.exp(-bands*22)*(0.5+0.5*np.sin(f*2.3+1))**2          # finas
lines2=np.exp(-np.abs(np.sin(f*3.0))*60)*0.8
glow=np.clip(noise(x*1.3+r2,y*1.3,2,9)*0.5+0.5,0,1)**2.5
img=(lines*0.35+lines2*0.55)*(0.25+0.95*glow)
img=np.clip(img,0,1)**1.1
g=(img*255*0.9+6).clip(0,255).astype(np.uint8)
Image.fromarray(g).convert('RGB').save(sys.argv[1],quality=82)
