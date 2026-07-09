"""Genera og-image.png 1200x630 con el logo del cliente + tagline.

- Fondo: gradient muy sutil del primary claro a blanco (paleta tokens)
- Logo cliente a la izquierda
- Tagline + nombre a la derecha (tipografia Montserrat via PIL)
- Esquinas: esquinas muy suaves para look premium
"""
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import os

# Paths
ROOT = r"c:\Users\manue\Desktop\REPOS\REFORMAS 360 BNC"
LOGO = os.path.join(ROOT, "landing", "graphic", "logo", "logo-full-letras.png")
OUT = os.path.join(ROOT, "landing", "graphic", "og-image.png")

# Tokens
PRIMARY = (44, 62, 80)      # #2c3e50
PRIMARY_LIGHT = (61, 90, 115)  # #3d5a73
ACCENT = (160, 69, 0)        # #a04500
BG = (250, 248, 245)         # warm off-white

# Canvas
W, H = 1200, 630
canvas = Image.new("RGB", (W, H), BG)
draw = ImageDraw.Draw(canvas)

# Background gradient (subtle): radial de primary-light arriba-izquierda a blanco abajo-derecha
for y in range(H):
    t = y / H
    r = int(PRIMARY_LIGHT[0] * (1 - t) * 0.04 + BG[0] * (1 - 0.04 * (1 - t)))
    g = int(PRIMARY_LIGHT[1] * (1 - t) * 0.04 + BG[1] * (1 - 0.04 * (1 - t)))
    b = int(PRIMARY_LIGHT[2] * (1 - t) * 0.04 + BG[2] * (1 - 0.04 * (1 - t)))
    draw.line([(0, y), (W, y)], fill=(r, g, b))

# Banda naranja sutil a la derecha (decorativa)
draw.rectangle([W - 12, 0, W, H], fill=ACCENT)

# Logo del cliente (logo-full-letras.png trae el texto "REFORMA 360 BCN" ya incrustado)
logo = Image.open(LOGO).convert("RGBA")
# Escalar manteniendo aspect ratio: max height 380, max width 600
max_h = 380
ratio = max_h / logo.height
new_w = int(logo.width * ratio)
if new_w > 600:
    new_w = 600
    ratio = new_w / logo.width
    max_h = int(logo.height * ratio)
logo = logo.resize((new_w, max_h), Image.LANCZOS)

# Posicionar el logo a la izquierda
logo_x = 80
logo_y = (H - max_h) // 2
canvas.paste(logo, (logo_x, logo_y), logo)

# Texto a la derecha (tagline + nombre)
# Tipografia: intentar usar Montserrat si esta disponible, si no fallback a DejaVu
def find_font(size, bold=False):
    candidates = [
        r"C:\Windows\Fonts\Montserrat-Bold.ttf" if bold else r"C:\Windows\Fonts\Montserrat-Regular.ttf",
        r"C:\Windows\Fonts\Montserrat-Medium.ttf",
        r"C:\Windows\Fonts\segoeuib.ttf" if bold else r"C:\Windows\Fonts\segoeui.ttf",
        r"C:\Users\manue\AppData\Local\Microsoft\Windows\Fonts\Montserrat-Bold.ttf" if bold else r"C:\Users\manue\AppData\Local\Microsoft\Windows\Fonts\Montserrat-Regular.ttf",
    ]
    for p in candidates:
        if os.path.exists(p):
            try:
                return ImageFont.truetype(p, size)
            except Exception:
                continue
    return ImageFont.load_default()

# Tagline principal (grande)
tagline_font = find_font(54, bold=False)
tagline_y = 200
tagline = "Reforma tu hogar sin sorpresas"
# Dibujar con sombra sutil
for dx, dy in [(2, 2)]:
    draw.text((660 + dx, tagline_y + dy), tagline, font=tagline_font, fill=(0, 0, 0, 50))
draw.text((660, tagline_y), tagline, font=tagline_font, fill=PRIMARY)

# Subtitle (mediano)
subtitle_font = find_font(28, bold=False)
draw.text((660, 280), "Equipo propio en Barcelona desde 2014", font=subtitle_font, fill=(80, 95, 110))

# Badge (pequeno)
badge_font = find_font(22, bold=True)
draw.text((660, 340), "PRESUPUESTO CERRADO  -  GARANTIA ESCRITA  -  SIN INTERMEDIARIOS", font=badge_font, fill=ACCENT)

# URL abajo
url_font = find_font(24, bold=True)
draw.text((660, 540), "reforma360bcn.com", font=url_font, fill=PRIMARY)

# Guardar
canvas.save(OUT, "PNG", optimize=True)
size = os.path.getsize(OUT) / 1024
print(f"OG image guardado: {OUT}")
print(f"Tamanyo: {W}x{H}, {size:.1f} KB")