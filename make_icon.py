import io
import struct
from PIL import Image, ImageDraw, ImageFilter

def render_master():
    S = 2048
    CX, CY = S // 2, S // 2
    canvas = Image.new("RGBA", (S, S), (0, 0, 0, 0))

    # Расширяем щит на всю площадь кадра (минимальные поля 24px), чтобы в панели задач он был крупным
    outer_pts = [
        (CX, 24),
        (1980, 490),
        (1980, 1558),
        (CX, 2024),
        (68, 1558),
        (68, 490)
    ]

    shield_mask = Image.new("L", (S, S), 0)
    ImageDraw.Draw(shield_mask).polygon(outer_pts, fill=255)

    shield_grad = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    sd = ImageDraw.Draw(shield_grad)
    for y in range(24, 2025):
        t = (y - 24) / 2000.0
        col = (int(37 - 22 * t), int(99 - 68 * t), int(235 - 125 * t), 255)
        sd.line(((60, y), (1990, y)), fill=col)

    shield_body = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    shield_body.paste(shield_grad, (0, 0), shield_mask)

    facets = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    fd = ImageDraw.Draw(facets)
    fd.polygon([(CX, 24), (1980, 490), (CX, CY), (68, 490)], fill=(56, 189, 248, 85))
    fd.polygon([(68, 490), (CX, CY), (68, 1558)], fill=(37, 99, 235, 105))
    fd.polygon([(1980, 490), (1980, 1558), (CX, CY)], fill=(12, 18, 52, 130))
    shield_body = Image.composite(Image.alpha_composite(shield_body, facets), shield_body, shield_mask)

    # Утолщённая цельная рамка (68px), чтобы ни один пиксель не пропадал при уменьшении
    ImageDraw.Draw(shield_body).polygon(outer_pts, outline=(56, 189, 248, 255), width=68)
    canvas = Image.alpha_composite(canvas, shield_body)

    # Крупная монограмма K
    k_left = [(510, 480), (760, 480), (760, 1568), (510, 1568)]
    k_top  = [(805, 1005), (1295, 480), (1610, 480), (1010, 1060)]
    k_bot  = [(880, 1035), (1060, 895), (1625, 1568), (1305, 1568)]

    k_shadow = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    ksd = ImageDraw.Draw(k_shadow)
    for poly in (k_left, k_top, k_bot):
        ksd.polygon([(x + 20, y + 28) for (x, y) in poly], fill=(4, 7, 20, 235))
    canvas = Image.alpha_composite(canvas, k_shadow.filter(ImageFilter.GaussianBlur(10)))

    kd = ImageDraw.Draw(canvas)
    kd.polygon(k_left, fill=(255, 255, 255, 255))
    kd.polygon(k_bot, fill=(56, 189, 248, 255))
    kd.polygon(k_top, fill=(0, 245, 212, 255))
    return canvas

def save_crisp_ico(master_img, filename):
    sizes = [256, 128, 64, 48, 32, 24, 16]
    png_blobs = []
    for sz in sizes:
        im = master_img.resize((sz, sz), Image.Resampling.LANCZOS)
        buf = io.BytesIO()
        im.save(buf, format="PNG")
        png_blobs.append((sz, buf.getvalue()))

    header = struct.pack("<HHH", 0, 1, len(png_blobs))
    offset = 6 + 16 * len(png_blobs)
    entries = b""
    for sz, blob in png_blobs:
        w = 0 if sz >= 256 else sz
        entries += struct.pack("<BBBBHHII", w, w, 0, 0, 1, 32, len(blob), offset)
        offset += len(blob)

    with open(filename, "wb") as f:
        f.write(header + entries + b"".join(b for _, b in png_blobs))

master = render_master()
save_crisp_ico(master, "kryonix.ico")
master.resize((256, 256), Image.Resampling.LANCZOS).save("kryonix_hd.png")
print("4K-иконка kryonix.ico и kryonix_hd.png созданы!")
