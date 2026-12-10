# Generador del isotipo: N grupos de 2 círculos sobre un anillo.
# Proporciones medidas del original (8 pares): R≈120, r≈17, separación≈0.97·2r
import math, sys
def logo(n=4, R=120, r=17, overlap=0.03, rot=0, fill="#fff", bg=None, size=400):
    sep = 2*r*(1-overlap)               # distancia entre centros del par
    half = sep/2
    c = size/2
    dots = []
    for i in range(n):
        a = math.radians(rot + i*360/n - 90)   # posición del par en el anillo
        px, py = c + R*math.cos(a), c + R*math.sin(a)
        tx, ty = -math.sin(a), math.cos(a)     # dirección tangente
        for s in (-1, 1):
            dots.append(f'<circle cx="{px+s*half*tx:.2f}" cy="{py+s*half*ty:.2f}" r="{r}"/>')
    bgr = f'<rect width="{size}" height="{size}" fill="{bg}"/>' if bg else ""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size} {size}" width="{size}" height="{size}">'
            f'{bgr}<g fill="{fill}">' + "".join(dots) + "</g></svg>")
V = {
 "A-cruz":            dict(rot=0),
 "B-diagonal":        dict(rot=45),
 "C-cruz-bold":       dict(rot=0,  R=110, r=24),
 "D-diagonal-bold":   dict(rot=45, R=110, r=24),
}
for k, p in V.items():
    open(f"isotipo-{k}.svg","w").write(logo(fill="#0F1A24", **p))
    open(f"isotipo-{k}-neg.svg","w").write(logo(fill="#fff", bg="#3E5A72", **p))
open("isotipo-original-8pares.svg","w").write(logo(n=8, fill="#fff", bg="#3E5A72"))
