"""Generates the VELORA signature isometric salon scene (30°, 1.5px outlines)
and writes components/illustrations/IsoSalonScene.tsx.

Usage:  python3 scripts/generate-iso-scene.py
World units: 1 unit = 26px; P(x, y, z) projects to screen space.
"""
import math, json, re, os

C = math.cos(math.radians(30))
S = 0.5
U = 26.0
OX, OY = 0.0, 0.0


def P(x, y, z=0.0):
    return (OX + (x - y) * C * U, OY + (x + y) * S * U - z * U)


def fmt(p):
    return f"{p[0]:.1f},{p[1]:.1f}"


out = []


def add(s):
    out.append(s)


def poly(points, fill, extra="", stroke=True):
    st = ' stroke="var(--iso-line)" stroke-width="1.5" stroke-linejoin="round"' if stroke else ""
    add(f'<polygon points="{" ".join(fmt(p) for p in points)}" fill="{fill}"{st}{extra}/>')


def box(x0, y0, z0, dx, dy, dz, top, left, right, extra=""):
    x1, y1, z1 = x0 + dx, y0 + dy, z0 + dz
    # face y = y1 (faces down-left)
    poly([P(x0, y1, z0), P(x1, y1, z0), P(x1, y1, z1), P(x0, y1, z1)], left, extra)
    # face x = x1 (faces down-right)
    poly([P(x1, y0, z0), P(x1, y1, z0), P(x1, y1, z1), P(x1, y0, z1)], right, extra)
    # top
    poly([P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1)], top, extra)


def circle_plane(cx, cy, cz, r, plane, n=36):
    pts = []
    for i in range(n):
        t = 2 * math.pi * i / n
        if plane == "y":  # circle in xz plane at y=cy
            pts.append(P(cx + r * math.cos(t), cy, cz + r * math.sin(t)))
        elif plane == "x":
            pts.append(P(cx, cy + r * math.cos(t), cz + r * math.sin(t)))
        else:  # floor
            pts.append(P(cx + r * math.cos(t), cy + r * math.sin(t), cz))
    return pts


def ellipse_floor(cx, cy, cz, r, fill, extra=""):
    poly(circle_plane(cx, cy, cz, r, "z"), fill, extra)


def text_plane(x, y, z, plane, txt, size, fill, weight="600", anchor="start", extra="", family="Manrope, sans-serif", ls="0"):
    px, py = P(x, y, z)
    if plane == "y":
        m = f"matrix({C:.4f},{S:.4f},0,1,{px:.1f},{py:.1f})"
    else:  # plane x, reading along -y
        m = f"matrix({C:.4f},{-S:.4f},0,1,{px:.1f},{py:.1f})"
    add(f'<text transform="{m}" font-family="{family}" font-size="{size}" font-weight="{weight}" fill="{fill}" text-anchor="{anchor}" letter-spacing="{ls}"{extra}>{txt}</text>')


def g_open(part, extra=""):
    add(f'<g data-part="{part}"{extra}>')


def g_close():
    add("</g>")


# ---------------------------------------------------------------- defs
add('<defs>')
add('<pattern id="vl-liya-y" patternUnits="userSpaceOnUse" width="26" height="14" '
    f'patternTransform="matrix({C:.4f},{S:.4f},0,1,0,0)">'
    '<path d="M0 7 C4 1 9 1 13 7 S22 13 26 7" fill="none" stroke="var(--iso-pattern)" stroke-width="1.1"/>'
    '<path d="M13 7 c-2 -3 -2 -5 0 -6 c2 1 2 3 0 6z" fill="var(--iso-pattern)"/>'
    '<circle cx="6.5" cy="9.5" r="1" fill="var(--iso-pattern)"/><circle cx="19.5" cy="4.5" r="1" fill="var(--iso-pattern)"/>'
    '</pattern>')
add('<pattern id="vl-liya-x" patternUnits="userSpaceOnUse" width="26" height="14" '
    f'patternTransform="matrix({C:.4f},{-S:.4f},0,1,0,0)">'
    '<path d="M0 7 C4 1 9 1 13 7 S22 13 26 7" fill="none" stroke="var(--iso-pattern)" stroke-width="1.1"/>'
    '<path d="M13 7 c-2 -3 -2 -5 0 -6 c2 1 2 3 0 6z" fill="var(--iso-pattern)"/>'
    '<circle cx="6.5" cy="9.5" r="1" fill="var(--iso-pattern)"/><circle cx="19.5" cy="4.5" r="1" fill="var(--iso-pattern)"/>'
    '</pattern>')
add('<linearGradient id="vl-balayage" x1="0" y1="0" x2="0" y2="1">'
    '<stop offset="0" stop-color="#2A1F22"/><stop offset="0.45" stop-color="#6B4433"/><stop offset="1" stop-color="#D8B27A"/></linearGradient>')
add('<radialGradient id="vl-pool"><stop offset="0" stop-color="#F2C98A" stop-opacity="0.75"/><stop offset="1" stop-color="#F2C98A" stop-opacity="0"/></radialGradient>')
add('<filter id="vl-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.4" result="b"/>'
    '<feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>')
add('</defs>')

# ---------------------------------------------------------------- sky stars (night)
g_open("stars", ' class="vl-night"')
import random
random.seed(7)
for i in range(26):
    sx = random.uniform(-230, 420)
    sy = random.uniform(-230, -60)
    r = random.choice([0.8, 1.0, 1.3, 1.6])
    add(f'<circle class="vl-twinkle" cx="{sx:.1f}" cy="{sy:.1f}" r="{r}" fill="#F7F2EC"/>')
g_close()

# ---------------------------------------------------------------- ground
g_open("ground")
poly([P(-1.2, -1.2), P(17.2, -1.2), P(17.2, 9.8), P(-1.2, 9.8)], "var(--iso-ground)")
ellipse_floor(13.2, 1.3, 0, 1.7, "var(--iso-grass)")
ellipse_floor(13.6, 6.2, 0, 1.6, "var(--iso-grass)")
ellipse_floor(16.0, 2.0, 0, 0.9, "var(--iso-grass)")
g_close()

# light pools (night)
g_open("lamp-glow", ' class="vl-night"')
for (lx, ly) in [(11.6, 2.1), (11.6, 5.3)]:
    cx, cy = P(lx, ly)
    add(f'<ellipse cx="{cx:.1f}" cy="{cy:.1f}" rx="46" ry="24" fill="url(#vl-pool)"/>')
cx, cy = P(11.2, 3.6)
add(f'<ellipse cx="{cx:.1f}" cy="{cy:.1f}" rx="90" ry="40" fill="url(#vl-pool)" opacity="0.7"/>')
g_close()

# path
g_open("path")
x = 10.6
while x < 16.6:
    pts = [P(x, 3.1, 0.02), P(x + 0.55, 3.1, 0.02), P(x + 0.55, 4.3, 0.02), P(x, 4.3, 0.02)]
    poly(pts, "var(--iso-stone)")
    x += 0.85
g_close()

# ---------------------------------------------------------------- floor
g_open("floor")
box(0, 0, -0.3, 10, 7, 0.3, "var(--iso-floor)", "var(--iso-floor-l)", "var(--iso-floor-r)")
for i in range(1, 10):
    a, b = P(i, 0, 0), P(i, 7, 0)
    add(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="var(--iso-tile)" stroke-width="0.8"/>')
for j in range(1, 7):
    a, b = P(0, j, 0), P(10, j, 0)
    add(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="var(--iso-tile)" stroke-width="0.8"/>')
# rug under nail bar
poly([P(4.6, 4.4, 0.01), P(8.0, 4.4, 0.01), P(8.0, 6.8, 0.01), P(4.6, 6.8, 0.01)], "var(--iso-blush)")
g_close()

# ---------------------------------------------------------------- walls
g_open("walls")
box(0, -0.3, 0, 10, 0.3, 5, "var(--iso-wall-top)", "var(--iso-wall-b)", "var(--iso-wall-top)")
box(-0.3, -0.3, 0, 0.3, 7.3, 5, "var(--iso-wall-top)", "var(--iso-wall-top)", "var(--iso-wall-a)")
# skirting
poly([P(0, 0, 0), P(10, 0, 0), P(10, 0, 0.25), P(0, 0, 0.25)], "var(--iso-gold)")
poly([P(0, 0, 0), P(0, 7, 0), P(0, 7, 0.25), P(0, 0, 0.25)], "var(--iso-gold)")
g_close()

# liyawela band
g_open("pattern")
poly([P(0.05, 0, 4.0), P(10, 0, 4.0), P(10, 0, 4.7), P(0.05, 0, 4.7)], "url(#vl-liya-y)", stroke=False)
poly([P(0, 0.05, 4.0), P(0, 7, 4.0), P(0, 7, 4.7), P(0, 0.05, 4.7)], "url(#vl-liya-x)", stroke=False)
for z in (4.0, 4.7):
    a, b, c2 = P(0, 7, z), P(0, 0, z), P(10, 0, z)
    add(f'<polyline points="{fmt(a)} {fmt(b)} {fmt(c2)}" fill="none" stroke="var(--iso-gold)" stroke-width="1"/>')
g_close()

# ---------------------------------------------------------------- roof (back L)
g_open("roof")
box(-0.6, -0.6, 5, 10.9, 1.1, 0.5, "var(--iso-ink-2)", "var(--iso-ink)", "var(--iso-ink)")
box(-0.6, -0.6, 5, 1.1, 8.0, 0.5, "var(--iso-ink-2)", "var(--iso-ink)", "var(--iso-ink)")
g_close()

# ---------------------------------------------------------------- stations: counters + mirrors + bulbs
stations = [3.0, 5.6, 8.2]
g_open("stations")
for idx, cxs in enumerate(stations):
    box(cxs - 1.0, 0, 0, 2.0, 0.7, 1.45, "var(--iso-cream)", "var(--iso-blush)", "var(--iso-blush)")
    # product bottles
    for k, col in enumerate(["var(--iso-rose)", "var(--iso-sage)", "var(--iso-gold)"]):
        box(cxs - 0.8 + k * 0.28, 0.12, 1.45, 0.18, 0.18, 0.45 - k * 0.08, col, col, col)
    # mirror
    poly(circle_plane(cxs, 0.02, 2.95, 0.95, "y"), "var(--iso-gold)")
    poly(circle_plane(cxs, 0.03, 2.95, 0.8, "y"), "var(--iso-mirror)")
    a = P(cxs - 0.35, 0.03, 3.35); b = P(cxs + 0.05, 0.03, 3.6)
    add(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" opacity="0.8"/>')
g_close()

g_open("bulbs")
for cxs in stations:
    for i in range(10):
        t = 2 * math.pi * i / 10 + 0.3
        bx, by = P(cxs + 1.12 * math.cos(t), 0.04, 2.95 + 1.12 * math.sin(t))
        add(f'<circle class="vl-night" cx="{bx:.1f}" cy="{by:.1f}" r="5.5" fill="#F5D59A" opacity="0.5" filter="url(#vl-glow)"/>')
        add(f'<circle class="vl-bulb" cx="{bx:.1f}" cy="{by:.1f}" r="2.4" fill="var(--iso-bulb)" stroke="var(--iso-line)" stroke-width="0.9"/>')
g_close()

# ---------------------------------------------------------------- left wall: basin, board, shelves
g_open("basin")
box(0, 0.6, 0, 0.9, 1.6, 1.35, "var(--iso-cream)", "var(--iso-sage)", "var(--iso-sage-d)")
poly(circle_plane(0.45, 1.4, 1.36, 0.36, "z"), "var(--iso-mirror)")
a = P(0.12, 1.4, 1.36); b = P(0.12, 1.4, 1.8); c3 = P(0.35, 1.4, 1.8)
add(f'<polyline points="{fmt(a)} {fmt(b)} {fmt(c3)}" fill="none" stroke="var(--iso-line)" stroke-width="1.5" stroke-linecap="round"/>')
# wash chair
box(0.95, 0.75, 0.55, 1.05, 1.3, 0.35, "var(--iso-ink-2)", "var(--iso-ink)", "var(--iso-ink)")
box(0.95, 0.75, 0, 0.25, 1.3, 0.55, "var(--iso-ink)", "var(--iso-ink)", "var(--iso-ink)")
g_close()

g_open("board")
poly([P(0, 2.7, 2.15), P(0, 4.7, 2.15), P(0, 4.7, 4.0), P(0, 2.7, 4.0)], "var(--iso-ink)")
text_plane(0, 4.55, 3.62, "x", "TODAY", 5.6, "var(--iso-gold)", "700", ls="1.2")
text_plane(0, 4.55, 3.18, "x", "10:00  ST-01  Booked", 4.6, "#F7F2EC", "500")
add('<g data-part="board-available">')
text_plane(0, 4.55, 2.78, "x", "14:30  ST-02  Available", 4.6, "#9BAE9A", "700")
add('</g>')
add('<g data-part="board-booked" opacity="0">')
text_plane(0, 4.55, 2.78, "x", "14:30  ST-02  Booked ✓", 4.6, "#E7A898", "700")
add('</g>')
text_plane(0, 4.55, 2.38, "x", "16:00  ST-03  Booked", 4.6, "#F7F2EC", "500")
g_close()

g_open("shelves")
for z in (1.7, 2.6, 3.5):
    box(0, 5.0, z, 0.5, 1.7, 0.08, "var(--iso-gold)", "var(--iso-gold)", "var(--iso-gold)")
    cols = ["var(--iso-rose)", "var(--iso-cream)", "var(--iso-sage)", "var(--iso-blush)", "var(--iso-gold)"]
    for k in range(4):
        h = 0.35 + ((k + int(z * 3)) % 3) * 0.1
        col = cols[(k + int(z)) % len(cols)]
        box(0.12, 5.12 + k * 0.38, z + 0.08, 0.22, 0.22, h, col, col, col)
g_close()

# reception counter
g_open("reception")
box(1.1, 2.9, 0, 1.0, 1.8, 1.65, "var(--iso-cream)", "var(--iso-ink)", "var(--iso-ink-2)")
a, b = P(2.1, 2.9, 1.2), P(2.1, 4.7, 1.2)
add(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="var(--iso-gold)" stroke-width="1.5"/>')
# vase with lotus
box(1.4, 3.2, 1.65, 0.25, 0.25, 0.4, "var(--iso-sage)", "var(--iso-sage)", "var(--iso-sage-d)")
vx, vy = P(1.52, 3.32, 2.25)
add(f'<path d="M{vx:.1f} {vy:.1f} c-4 -3 -4 -8 0 -11 c4 3 4 8 0 11z M{vx:.1f} {vy:.1f} c-7 0 -9 -4 -9 -7 c4 0 7 2 9 7z M{vx:.1f} {vy:.1f} c7 0 9 -4 9 -7 c-4 0 -7 2 -9 7z" fill="var(--iso-rose)" stroke="var(--iso-line)" stroke-width="1"/>')
# laptop
box(1.3, 3.9, 1.65, 0.5, 0.6, 0.05, "var(--iso-mist)", "var(--iso-ink)", "var(--iso-ink)")
g_close()


# ---------------------------------------------------------------- chairs
def chair(cx, label, part):
    g_open(part, ' class="vl-chair"')
    ellipse_floor(cx, 2.2, 0.01, 0.55, "var(--iso-ink)")
    box(cx - 0.08, 2.12, 0, 0.16, 0.16, 0.9, "var(--iso-gold)", "var(--iso-gold)", "var(--iso-gold)")
    box(cx - 0.6, 1.7, 0.9, 1.2, 1.0, 0.38, "var(--iso-rose)", "var(--iso-rose-d)", "var(--iso-rose-d)")
    box(cx - 0.6, 1.7, 1.28, 0.18, 1.0, 0.45, "var(--iso-rose)", "var(--iso-rose-d)", "var(--iso-rose-d)")
    box(cx + 0.42, 1.7, 1.28, 0.18, 1.0, 0.45, "var(--iso-rose)", "var(--iso-rose-d)", "var(--iso-rose-d)")
    box(cx - 0.6, 2.5, 1.28, 1.2, 0.22, 1.45, "var(--iso-rose)", "var(--iso-rose-d)", "var(--iso-rose-d)")
    # label tag on back
    poly([P(cx - 0.45, 2.72, 1.9), P(cx + 0.45, 2.72, 1.9), P(cx + 0.45, 2.72, 2.3), P(cx - 0.45, 2.72, 2.3)], "var(--iso-cream)", stroke=False)
    text_plane(cx - 0.36, 2.72, 1.98, "y", label, 6.2, "var(--iso-ink)", "800", ls="0.4")
    g_close()


chair(stations[0], "ST-01", "chair-st01")
chair(stations[1], "ST-02", "chair-st02")
chair(stations[2], "ST-03", "chair-st03")


# ---------------------------------------------------------------- people
def person(fx, fy, top_col, hair, part, extra="", balayage=False, skin="var(--iso-skin)"):
    """Draw a person at screen point (fx, fy) = feet."""
    add(f'<g data-part="{part}"{extra}>')
    add('<g class="vl-bob">')
    # shadow
    add(f'<ellipse cx="{fx:.1f}" cy="{fy:.1f}" rx="9" ry="4" fill="var(--iso-line)" opacity="0.18"/>')
    # legs
    add(f'<rect x="{fx-5.5:.1f}" y="{fy-17:.1f}" width="4.2" height="17" rx="2" fill="var(--iso-ink)" stroke="var(--iso-line)" stroke-width="1"/>')
    add(f'<rect x="{fx+1.3:.1f}" y="{fy-17:.1f}" width="4.2" height="17" rx="2" fill="var(--iso-ink)" stroke="var(--iso-line)" stroke-width="1"/>')
    # body
    add(f'<path d="M{fx-8:.1f} {fy-14:.1f} L{fx-6:.1f} {fy-34:.1f} Q{fx:.1f} {fy-38:.1f} {fx+6:.1f} {fy-34:.1f} L{fx+8:.1f} {fy-14:.1f} Z" fill="{top_col}" stroke="var(--iso-line)" stroke-width="1.5" stroke-linejoin="round"/>')
    # neck & head
    add(f'<rect x="{fx-1.8:.1f}" y="{fy-40:.1f}" width="3.6" height="5" fill="{skin}"/>')
    add(f'<circle cx="{fx:.1f}" cy="{fy-45:.1f}" r="6.3" fill="{skin}" stroke="var(--iso-line)" stroke-width="1.5"/>')
    hair_d = (f'M{fx-6.8:.1f} {fy-44:.1f} Q{fx-7.5:.1f} {fy-53.5:.1f} {fx:.1f} {fy-52.5:.1f} Q{fx+7.5:.1f} {fy-53.5:.1f} {fx+6.8:.1f} {fy-44:.1f} '
              f'L{fx+7.6:.1f} {fy-31:.1f} Q{fx+4:.1f} {fy-29:.1f} {fx+3.2:.1f} {fy-33:.1f} L{fx+4.2:.1f} {fy-44:.1f} Q{fx:.1f} {fy-48:.1f} {fx-4.2:.1f} {fy-44:.1f} '
              f'L{fx-3.2:.1f} {fy-33:.1f} Q{fx-4:.1f} {fy-29:.1f} {fx-7.6:.1f} {fy-31:.1f} Z')
    if hair == "short":
        hair_d = (f'M{fx-6.6:.1f} {fy-44:.1f} Q{fx-7:.1f} {fy-53:.1f} {fx:.1f} {fy-52.5:.1f} Q{fx+7:.1f} {fy-53:.1f} {fx+6.6:.1f} {fy-44:.1f} '
                  f'Q{fx+3:.1f} {fy-48:.1f} {fx-6.6:.1f} {fy-44:.1f} Z')
    if balayage:
        add(f'<path data-part="hair-dark" d="{hair_d}" fill="#2A1F22" stroke="var(--iso-line)" stroke-width="1.2"/>')
        add(f'<path data-part="hair-balayage" d="{hair_d}" fill="url(#vl-balayage)" stroke="var(--iso-line)" stroke-width="1.2" opacity="0"/>')
    else:
        add(f'<path d="{hair_d}" fill="#1E1A1D" stroke="var(--iso-line)" stroke-width="1.2"/>')
    add('</g>')
    add('</g>')


# stylist behind ST-02
sx, sy = P(stations[1] + 1.25, 3.25)
person(sx, sy, "var(--iso-ink-2)", "short", "stylist", skin="#8C5A44")
# gold lanyard on stylist
add(f'<path d="M{sx-3:.1f} {sy-35:.1f} L{sx:.1f} {sy-26:.1f} L{sx+3:.1f} {sy-35:.1f}" fill="none" stroke="var(--iso-gold)" stroke-width="1.2"/>')
add(f'<rect x="{sx-2.2:.1f}" y="{sy-26:.1f}" width="4.4" height="5.5" rx="0.8" fill="var(--iso-cream)" stroke="var(--iso-line)" stroke-width="0.8"/>')

# ---------------------------------------------------------------- nail bar
g_open("nailbar")
box(5.0, 4.9, 0, 2.4, 0.8, 1.35, "#FFFFFF", "var(--iso-sage)", "var(--iso-sage-d)")
box(5.4, 5.05, 1.35, 0.5, 0.4, 0.25, "var(--iso-mist)", "var(--iso-ink)", "var(--iso-ink)")  # lamp
for k, col in enumerate(["var(--iso-rose)", "#B84A5A", "var(--iso-gold)", "var(--iso-blush)"]):
    box(6.3 + k * 0.22, 5.15, 1.35, 0.13, 0.13, 0.22, col, col, col)
for stx in (5.6, 6.9):
    ellipse_floor(stx, 6.35, 0.01, 0.32, "var(--iso-ink)")
    box(stx - 0.05, 6.3, 0, 0.1, 0.1, 0.75, "var(--iso-gold)", "var(--iso-gold)", "var(--iso-gold)")
    poly(circle_plane(stx, 6.35, 0.8, 0.38, "z"), "var(--iso-blush)")
g_close()


# ---------------------------------------------------------------- hanging plants
def hanging_plant(x, y, top_z, pot_z, part_extra=""):
    a, b = P(x, y, top_z), P(x, y, pot_z + 0.3)
    add(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="var(--iso-line)" stroke-width="1"/>')
    box(x - 0.2, y - 0.2, pot_z, 0.4, 0.4, 0.32, "var(--iso-cream)", "var(--iso-rose)", "var(--iso-rose-d)")
    px, py = P(x + 0.2, y + 0.2, pot_z + 0.3)
    add(f'<path d="M{px-8:.1f} {py:.1f} q-6 10 -3 22 M{px-4:.1f} {py:.1f} q-2 12 2 20 M{px+2:.1f} {py+2:.1f} q6 8 4 18 M{px-10:.1f} {py+1:.1f} q-10 4 -12 14" '
        f'fill="none" stroke="var(--iso-sage-d)" stroke-width="2" stroke-linecap="round"/>')
    for (ox, oy) in [(-11, 9), (-7, 18), (-1, 12), (4, 15), (-17, 12)]:
        add(f'<ellipse cx="{px+ox:.1f}" cy="{py+oy:.1f}" rx="3.2" ry="1.8" fill="var(--iso-sage)" stroke="var(--iso-line)" stroke-width="0.8" transform="rotate(-30 {px+ox:.1f} {py+oy:.1f})"/>')


g_open("plants", ' class="vl-sway"')
hanging_plant(4.3, 0.9, 5.0, 4.0)
hanging_plant(9.4, 0.9, 5.0, 3.8)
g_close()

# ---------------------------------------------------------------- shopfront glass + door (cut-away height)
g_open("glass")
poly([P(10, 0, 0), P(10, 2.4, 0), P(10, 2.4, 2.7), P(10, 0, 2.7)], "var(--iso-glass)", ' fill-opacity="0.22"')
poly([P(10, 5.0, 0), P(10, 7, 0), P(10, 7, 2.7), P(10, 5.0, 2.7)], "var(--iso-glass)", ' fill-opacity="0.22"')
for (y0, y1) in [(0.5, 1.2), (5.5, 6.1)]:
    a, b = P(10, y0, 0.7), P(10, y1, 2.1)
    add(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" opacity="0.6"/>')
for yy in (0.0, 7.0):
    box(10, yy - 0.06, 0, 0.12, 0.12, 2.7, "var(--iso-ink)", "var(--iso-ink)", "var(--iso-ink-2)")
box(9.95, -0.05, 2.7, 0.18, 7.1, 0.16, "var(--iso-ink-2)", "var(--iso-ink)", "var(--iso-ink)")
add('<g class="vl-night">')
poly([P(10.01, 0, 0), P(10.01, 7, 0), P(10.01, 7, 2.7), P(10.01, 0, 2.7)], "#F2C98A", ' fill-opacity="0.22"', stroke=False)
add('</g>')
g_close()

g_open("door")
poly([P(10.05, 2.58, 0.02), P(10.05, 4.82, 0.02), P(10.05, 4.82, 2.62), P(10.05, 2.58, 2.62)], "var(--iso-glass)", ' fill-opacity="0.38"')
a, b = P(10.06, 2.85, 0.9), P(10.06, 2.85, 1.7)
add(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="var(--iso-gold)" stroke-width="2.4" stroke-linecap="round"/>')
text_plane(10.06, 4.45, 1.95, "x", "OPEN", 5.4, "var(--iso-rose)", "800", ls="1")
g_close()

# door portal
g_open("portal")
box(9.9, 2.36, 0, 0.3, 0.2, 3.45, "var(--iso-ink-2)", "var(--iso-ink)", "var(--iso-ink-2)")
box(9.9, 4.84, 0, 0.3, 0.2, 3.45, "var(--iso-ink-2)", "var(--iso-ink)", "var(--iso-ink-2)")
box(9.9, 2.36, 3.1, 0.3, 2.68, 0.38, "var(--iso-ink-2)", "var(--iso-ink)", "var(--iso-ink)")
text_plane(10.2, 4.5, 3.19, "x", "VELORA", 7.5, "var(--iso-gold)", "600", family="Fraunces, Georgia, serif", ls="2.4")
g_close()

# ---------------------------------------------------------------- awning over door
g_open("awning")
y = 2.2
k = 0
while y < 5.15:
    w = 0.42
    col = "var(--iso-rose)" if k % 2 == 0 else "var(--iso-cream)"
    poly([P(10.22, y, 3.1), P(10.22, y + w, 3.1), P(11.2, y + w, 2.62), P(11.2, y, 2.62)], col)
    poly([P(11.2, y, 2.62), P(11.2, y + w, 2.62), P(11.2, y + w, 2.4), P(11.2, y, 2.4)], col)
    y += w
    k += 1
g_close()

# ---------------------------------------------------------------- rooftop sign
g_open("sign")
for lx in (3.2, 6.8):
    a, b = P(lx, -0.05, 5.5), P(lx, -0.05, 5.75)
    add(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="var(--iso-ink)" stroke-width="2.4"/>')
box(2.3, -0.2, 5.72, 5.4, 0.16, 1.2, "var(--iso-ink-2)", "var(--iso-ink)", "var(--iso-ink)")
poly([P(2.45, -0.03, 5.82), P(7.55, -0.03, 5.82), P(7.55, -0.03, 6.82), P(2.45, -0.03, 6.82)], "none", ' stroke="var(--iso-gold)" stroke-width="1"', stroke=False)
add('<g class="vl-night" filter="url(#vl-glow)">')
text_plane(2.95, -0.04, 5.98, "y", "VELORA", 22, "#F5D59A", "600", family="Fraunces, Georgia, serif", ls="6")
add('</g>')
add('<g class="vl-sign-text">')
text_plane(2.95, -0.04, 5.98, "y", "VELORA", 22, "var(--iso-sign)", "600", family="Fraunces, Georgia, serif", ls="6")
add('</g>')
g_close()

# ---------------------------------------------------------------- lamps
g_open("lamps")
for (lx, ly) in [(11.6, 2.1), (11.6, 5.3)]:
    ellipse_floor(lx, ly, 0.01, 0.22, "var(--iso-ink)")
    a, b = P(lx, ly, 0), P(lx, ly, 3.4)
    add(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="var(--iso-ink)" stroke-width="2.6" stroke-linecap="round"/>')
    hx, hy = P(lx, ly, 3.6)
    add(f'<circle class="vl-night" cx="{hx:.1f}" cy="{hy:.1f}" r="11" fill="#F5D59A" opacity="0.55" filter="url(#vl-glow)"/>')
    add(f'<path d="M{hx-5:.1f} {hy+5:.1f} L{hx-3.5:.1f} {hy-4:.1f} L{hx+3.5:.1f} {hy-4:.1f} L{hx+5:.1f} {hy+5:.1f} Z" fill="var(--iso-bulb)" stroke="var(--iso-line)" stroke-width="1.3" stroke-linejoin="round"/>')
    add(f'<path d="M{hx-5.5:.1f} {hy-4:.1f} L{hx:.1f} {hy-9:.1f} L{hx+5.5:.1f} {hy-4:.1f} Z" fill="var(--iso-ink)" stroke="var(--iso-line)" stroke-width="1.3" stroke-linejoin="round"/>')
g_close()


# ---------------------------------------------------------------- frangipani trees
def tree(x, y, scale=1.0):
    bx, by = P(x, y, 0)
    s = scale
    add(f'<ellipse cx="{bx:.1f}" cy="{by:.1f}" rx="{14*s:.1f}" ry="{7*s:.1f}" fill="var(--iso-line)" opacity="0.15"/>')
    add(f'<path d="M{bx:.1f} {by:.1f} C{bx-2*s:.1f} {by-25*s:.1f} {bx+2*s:.1f} {by-40*s:.1f} {bx:.1f} {by-52*s:.1f} '
        f'M{bx:.1f} {by-34*s:.1f} C{bx-10*s:.1f} {by-42*s:.1f} {bx-16*s:.1f} {by-52*s:.1f} {bx-18*s:.1f} {by-62*s:.1f} '
        f'M{bx:.1f} {by-40*s:.1f} C{bx+12*s:.1f} {by-46*s:.1f} {bx+16*s:.1f} {by-56*s:.1f} {bx+19*s:.1f} {by-64*s:.1f}" '
        f'fill="none" stroke="var(--iso-trunk)" stroke-width="{4*s:.1f}" stroke-linecap="round"/>')
    clusters = [(-18, -66, 13), (19, -68, 13), (0, -58, 12), (-6, -74, 11), (9, -78, 11)]
    for (ox, oy, r) in clusters:
        add(f'<circle cx="{bx+ox*s:.1f}" cy="{by+oy*s:.1f}" r="{r*s:.1f}" fill="var(--iso-leaf)" stroke="var(--iso-line)" stroke-width="1.2"/>')
    flowers = [(-22, -72), (-12, -62), (14, -74), (24, -64), (2, -82), (-4, -60), (8, -66)]
    for (ox, oy) in flowers:
        fx, fy = bx + ox * s, by + oy * s
        petals = []
        for p in range(5):
            ang = p * 72
            petals.append(f'<ellipse cx="{fx:.1f}" cy="{fy-2.2:.1f}" rx="1.6" ry="2.6" fill="#FFFDF7" stroke="var(--iso-line)" stroke-width="0.5" transform="rotate({ang} {fx:.1f} {fy:.1f})"/>')
        add('<g class="vl-flower">' + "".join(petals) + f'<circle cx="{fx:.1f}" cy="{fy:.1f}" r="1.2" fill="#E8B84A"/></g>')


g_open("trees")
tree(13.0, 1.3, 1.0)
tree(13.4, 6.3, 0.9)
g_close()

# ---------------------------------------------------------------- tuk-tuk
g_open("tuktuk", ' transform="translate(-13.5 23.4)"')


def wheel(x, y):
    cx, cy = P(x, y, 0.3)
    add(f'<ellipse cx="{cx:.1f}" cy="{cy:.1f}" rx="5.2" ry="7" fill="var(--iso-ink)" stroke="var(--iso-line)" stroke-width="1.2" transform="rotate(-30 {cx:.1f} {cy:.1f})"/>')
    add(f'<ellipse cx="{cx:.1f}" cy="{cy:.1f}" rx="2" ry="2.8" fill="var(--iso-gold)" transform="rotate(-30 {cx:.1f} {cy:.1f})"/>')


wheel(15.9, 7.1)
add(f'<ellipse cx="{P(15.2,7.8)[0]:.1f}" cy="{P(15.2,7.8)[1]:.1f}" rx="34" ry="12" fill="var(--iso-line)" opacity="0.15"/>')
box(14.3, 7.1, 0.35, 1.8, 1.25, 0.95, "var(--iso-tuk)", "var(--iso-tuk-d)", "var(--iso-tuk-d)")
# nose
poly([P(13.7, 7.45, 0.35), P(14.3, 7.25, 0.35), P(14.3, 8.15, 0.35), P(13.7, 7.95, 0.35)], "var(--iso-tuk-d)")
poly([P(13.7, 7.95, 0.35), P(14.3, 8.15, 0.35), P(14.3, 8.15, 1.3), P(13.7, 7.95, 1.0)], "var(--iso-tuk)")
# windscreen
poly([P(14.3, 7.15, 1.3), P(14.3, 8.3, 1.3), P(14.3, 8.3, 2.35), P(14.3, 7.15, 2.35)], "var(--iso-glass)", ' fill-opacity="0.5"')
# pillars
for (px_, py_) in [(16.05, 8.3), (16.05, 7.15)]:
    a, b = P(px_, py_, 1.3), P(px_, py_, 2.45)
    add(f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="var(--iso-ink)" stroke-width="2"/>')
# seat back
box(15.5, 7.2, 1.3, 0.45, 1.05, 0.55, "var(--iso-ink-2)", "var(--iso-ink)", "var(--iso-ink)")
# canopy
box(14.15, 7.0, 2.35, 2.05, 1.45, 0.3, "var(--iso-ink-2)", "var(--iso-ink)", "var(--iso-ink)")
poly([P(14.15, 8.45, 2.38), P(16.2, 8.45, 2.38), P(16.2, 8.45, 2.5), P(14.15, 8.45, 2.5)], "var(--iso-gold)", stroke=False)
# headlight
hx, hy = P(13.72, 7.7, 0.85)
add(f'<circle cx="{hx:.1f}" cy="{hy:.1f}" r="2.4" fill="var(--iso-bulb)" stroke="var(--iso-line)" stroke-width="1"/>')
wheel(13.85, 7.7)
wheel(15.9, 8.35)
g_close()

# ---------------------------------------------------------------- client (moves)
waypoints_world = [(15.6, 3.7), (10.9, 3.7), (8.6, 3.7), (6.9, 2.95)]
waypoints = [P(x, y) for (x, y) in waypoints_world]
wx0, wy0 = waypoints[0]
add(f'<g data-part="client-wrap" transform="translate({wx0:.1f} {wy0:.1f})">')
person(0, 0, "var(--iso-sage)", "long", "client", balayage=True, skin="var(--iso-skin)")
add('</g>')

# ---------------------------------------------------------------- dryer + air near final client head
fx, fy = waypoints[-1]
hx, hy = fx, fy - 45
dx, dy = hx + 17, hy - 9
g_open("dryer", ' opacity="0"')
add(f'<path d="M{dx:.1f} {dy-4:.1f} h10 a4 4 0 0 1 0 8 h-10 z" fill="var(--iso-rose)" stroke="var(--iso-line)" stroke-width="1.3" stroke-linejoin="round"/>')
add(f'<rect x="{dx+5:.1f}" y="{dy+4:.1f}" width="3.4" height="8" rx="1.2" fill="var(--iso-ink)"/>')
add(f'<rect x="{dx-3:.1f}" y="{dy-2.6:.1f}" width="3.2" height="5.2" rx="1" fill="var(--iso-ink)"/>')
g_close()
g_open("dryer-air", ' opacity="0"')
for i, off in enumerate((-4, 0, 4)):
    add(f'<path class="vl-air" d="M{dx-5:.1f} {dy+off:.1f} q-4 -2 -8 0 t-8 0" fill="none" stroke="var(--iso-gold)" stroke-width="1.3" stroke-linecap="round"/>')
g_close()

# ---------------------------------------------------------------- compute bounds
nums = re.findall(r'(-?\d+\.\d+),(-?\d+\.\d+)', " ".join(out))
xs = [float(a) for a, b in nums]
ys = [float(b) for a, b in nums]
minx, maxx, miny, maxy = min(xs) - 12, max(xs) + 12, min(min(ys), -235) - 8, max(ys) + 12
vb = f"{minx:.0f} {miny:.0f} {maxx-minx:.0f} {maxy-miny:.0f}"

svg_inner = "\n".join(out)


# JSX conversion
jsx = svg_inner
attr_map = {
    "stroke-width": "strokeWidth", "stroke-linejoin": "strokeLinejoin", "stroke-linecap": "strokeLinecap",
    "stroke-dasharray": "strokeDasharray", "font-family": "fontFamily", "font-size": "fontSize",
    "font-weight": "fontWeight", "letter-spacing": "letterSpacing", "text-anchor": "textAnchor",
    "stop-color": "stopColor", "stop-opacity": "stopOpacity", "fill-opacity": "fillOpacity",
    "patternUnits": "patternUnits", "patternTransform": "patternTransform", "stdDeviation": "stdDeviation",
    "class": "className",
}
for k, v in attr_map.items():
    jsx = re.sub(rf'(\s){re.escape(k)}=', rf'\1{v}=', jsx)
jsx = jsx.replace("✓", "&#10003;")

body = "\n".join("      " + l for l in jsx.split("\n"))
wp = json.dumps([[round(a, 1), round(b, 1)] for a, b in waypoints])
tsx = f'''/* eslint-disable */
// AUTO-GENERATED by scripts/generate-iso-scene.py — edit the script, not this file.
// 30° isometric, 1.5px outlines. Every animatable part is a <g data-part="..."> so GSAP can target it.
import {{ cn }} from "@/lib/utils";

export const ISO_VIEWBOX = "{vb}";
/** Screen-space waypoints for the client walking: outside → door → inside → ST-02 */
export const ISO_WAYPOINTS: [number, number][] = {wp};

export function IsoSalonScene({{ className, label }}: {{ className?: string; label?: string }}) {{
  return (
    <svg
      viewBox={{ISO_VIEWBOX}}
      className={{cn("iso h-auto w-full", className)}}
      role="img"
      aria-label={{label ?? "Illustration of the VELORA salon: a client walks through the glass door to styling chair ST-02 and leaves with a warm balayage"}}
    >
{body}
    </svg>
  );
}}
'''
here = os.path.dirname(os.path.abspath(__file__))
target = os.path.join(here, "..", "components", "illustrations", "IsoSalonScene.tsx")
open(target, "w").write(tsx)
print("Wrote", os.path.normpath(target), "viewBox", vb)
