# v2: los puntos se colocan SOBRE el arco (no en la tangente) y crecen
# hasta que el hueco entre pares se acerca al ritmo interno -> se lee círculo.
import math
def logo(n=4, R=100, r=28, overlap=0.03, rot=45, fill="#fff", bg=None, size=400, guide=False):
    sep = 2*r*(1-overlap)
    d = 2*math.asin(sep/2/R)          # ángulo entre los 2 puntos de un par (cuerda = sep)
    c = size/2; out=[]
    for i in range(n):
        base = math.radians(rot + i*360/n - 90)
        for s in (-.5,.5):
            a = base + s*d
            out.append(f'<circle cx="{c+R*math.cos(a):.2f}" cy="{c+R*math.sin(a):.2f}" r="{r}"/>')
    g = f'<circle cx="{c}" cy="{c}" r="{R+r}" fill="none" stroke="#fff" stroke-opacity=".25" stroke-dasharray="3 4"/>' if guide else ""
    bgr = f'<rect width="{size}" height="{size}" fill="{bg}"/>' if bg else ""
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size} {size}" width="{size}" height="{size}">{bgr}{g}<g fill="{fill}">{"".join(out)}</g></svg>'
def gap(R,r,n=4,overlap=.03):   # hueco entre pares, en diámetros de punto
    d=2*math.asin(r*(1-overlap)/R); step=2*math.pi/n-d
    return (2*R*math.sin(step/2)-2*r)/(2*r)
V={"E":dict(r=24),"F":dict(r=28),"G":dict(r=32),"H":dict(r=36)}
for k,p in V.items():
    for rot,tag in((45,"diag"),(0,"cruz")):
        open(f"v2-{k}-{tag}.svg","w").write(logo(fill="#0F1A24",rot=rot,**p))
        open(f"v2-{k}-{tag}-neg.svg","w").write(logo(fill="#fff",bg="#3E5A72",rot=rot,**p))
        open(f"/tmp/claude-0/s/106603316740/scratchpad/g-{k}-{tag}.svg","w").write(logo(fill="#fff",bg="#3E5A72",rot=rot,guide=True,**p))
    print(k,p,"hueco=%.2f diámetros"%gap(100,p["r"]))
