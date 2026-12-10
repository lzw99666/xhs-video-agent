import os
from PIL import Image, ImageDraw, ImageFont

W, H = 1080, 1440
BG = (245, 245, 240)
INK = (26, 26, 26)
GRAY = (138, 138, 133)
BLUE = (43, 91, 255)
WHITE = (255, 255, 255)
CARD = (255, 255, 255)
SOFT = (232, 236, 255)
LINE = (216, 214, 206)
PILL_OFF = (233, 233, 227)

FB = "C:/Windows/Fonts/msyhbd.ttc"
FR = "C:/Windows/Fonts/msyh.ttc"
OUT = "D:/workbuddy_project/video/posts/2026-10-09-personal-agent/images"
os.makedirs(OUT, exist_ok=True)


def f(path, size):
    return ImageFont.truetype(path, size)


def wrap(d, text, font, maxw):
    lines, cur = [], ""
    for ch in text:
        if d.textlength(cur + ch, font=font) <= maxw:
            cur += ch
        else:
            if cur:
                lines.append(cur)
            cur = ch
    if cur:
        lines.append(cur)
    return lines


def new_page():
    img = Image.new("RGB", (W, H), BG)
    return img, ImageDraw.Draw(img)


def header(d, tag, title):
    tw = d.textlength(tag, font=f(FB, 26))
    d.rectangle([72, 80, 72 + tw + 44, 136], fill=BLUE)
    d.text((72 + 22, 109), tag, font=f(FB, 26), fill=WHITE, anchor="lm")
    y = 190
    for ln in wrap(d, title, f(FB, 52), W - 144):
        d.text((72, y), ln, font=f(FB, 52), fill=INK)
        y += 76
    d.rectangle([72, y + 18, 72 + 96, y + 26], fill=BLUE)
    return y + 80


def footer(d, page):
    d.line([72, H - 110, W - 72, H - 110], fill=LINE, width=2)
    d.text((72, H - 78), "Ziv学AI", font=f(FR, 26), fill=GRAY)
    d.text((W - 72, H - 78), page, font=f(FR, 26), fill=GRAY, anchor="ra")


def cover2():
    img, d = new_page()
    d.text((72, 116), "Ziv学AI", font=f(FB, 30), fill=INK)
    d.text((72 + d.textlength("Ziv学AI", font=f(FB, 30)) + 16, 116), "· 每周情报", font=f(FR, 30), fill=GRAY)
    d.rectangle([72, 250, 192, 260], fill=BLUE)
    y = 360
    for ln in ["四款 AI 助理", "国内能用", "几个？"]:
        d.text((72, y), ln, font=f(FB, 96), fill=INK)
        y += 130
    d.text((72, y + 26), "别急着装，先看四个变量", font=f(FR, 36), fill=GRAY)
    py = y + 150
    for p in ["一个全能助手，还是一组分工", "它用你的身份，还是自己有名分", "能不能用，这条最实际"]:
        d.ellipse([78, py + 12, 90, py + 24], fill=BLUE)
        d.text((116, py), p, font=f(FR, 34), fill=INK)
        py += 68
    d.rectangle([72, 1180, 72 + 430, 1284], fill=BLUE)
    d.text((104, 1232), "每周情报 · 02", font=f(FB, 40), fill=WHITE, anchor="lm")
    d.text((W - 72, 1232), "2026.10", font=f(FR, 32), fill=GRAY, anchor="rm")
    d.line([72, 1348, W - 72, 1348], fill=LINE, width=2)
    img.save(os.path.join(OUT, "06-cover-2.png"))
    print("06 ok")


def compare():
    img, d = new_page()
    header(d, "怎么选", "四款产品速览")
    rows = [
        ("Grok Bot", "SpaceXAI（马斯克系）", "一组 Bot 分工，做业务流程自动化"),
        ("Muse", "Meta", "一个长期主助手，管生活琐事"),
        ("Cue", "Manus", "每个助理有独立邮箱、电话、钱包"),
        ("dots", "OpenAI", "常驻助手，和 ChatGPT / Codex 打通"),
    ]
    x0, y0, hh, gap = 72, 372, 190, 20
    for i, (name, vendor, desc) in enumerate(rows):
        cy = y0 + i * (hh + gap)
        d.rounded_rectangle([x0, cy, W - 72, cy + hh], radius=18, fill=CARD, outline=LINE, width=2)
        d.rectangle([x0, cy, x0 + 10, cy + hh], fill=BLUE)
        d.text((x0 + 46, cy + 34), name, font=f(FB, 44), fill=INK)
        d.text((x0 + 46, cy + 104), vendor + " · " + desc, font=f(FR, 28), fill=GRAY)
    footer(d, "07")
    img.save(os.path.join(OUT, "07-compare.png"))
    print("07 ok")


def cn_avail():
    img, d = new_page()
    header(d, "能不能用", "国内实际能用的")
    rows = [
        ("Muse", "用不了", "仅美国和加拿大开放", PILL_OFF, GRAY),
        ("dots", "用不了", "国内基本无法使用", PILL_OFF, GRAY),
        ("Cue", "待定", "邀请码制，还在早期", SOFT, BLUE),
        ("Grok Bot", "可用", "需订套餐，实测能用", BLUE, WHITE),
        ("开源方案", "可用", "自托管可行，代价是折腾", BLUE, WHITE),
    ]
    x0, y0, hh, gap = 72, 372, 132, 16
    for i, (name, pill, desc, pbg, ptc) in enumerate(rows):
        cy = y0 + i * (hh + gap)
        d.rounded_rectangle([x0, cy, W - 72, cy + hh], radius=18, fill=CARD, outline=LINE, width=2)
        d.text((x0 + 40, cy + 26), name, font=f(FB, 40), fill=INK)
        pw = d.textlength(pill, font=f(FB, 28)) + 56
        px = W - 72 - 40 - pw
        d.rounded_rectangle([px, cy + 22, px + pw, cy + 78], radius=28, fill=pbg)
        d.text((px + pw / 2, cy + 50), pill, font=f(FB, 28), fill=ptc, anchor="mm")
        d.text((x0 + 40, cy + 86), desc, font=f(FR, 28), fill=GRAY)
    d.text((72, 1130), "先问自己：有没有现成订阅？权限愿意给多少？", font=f(FR, 30), fill=GRAY)
    footer(d, "08")
    img.save(os.path.join(OUT, "08-cn.png"))
    print("08 ok")


cover2()
compare()
cn_avail()
print("DONE 02 ->", OUT)
