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

FB = "C:/Windows/Fonts/msyhbd.ttc"
FR = "C:/Windows/Fonts/msyh.ttc"

OUT = "D:/workbuddy_project/video/posts/2026-10-09-personal-agent/images"
os.makedirs(OUT, exist_ok=True)


def f(path, size):
    try:
        return ImageFont.truetype(path, size)
    except Exception:
        return ImageFont.truetype("C:/Windows/Fonts/simhei.ttf", size)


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


# ---------- 01 封面 ----------
def cover():
    img, d = new_page()
    d.text((72, 116), "Ziv学AI", font=f(FB, 30), fill=INK)
    d.text((72 + d.textlength("Ziv学AI", font=f(FB, 30)) + 16, 116), "· 每周情报", font=f(FR, 30), fill=GRAY)
    d.rectangle([72, 250, 192, 260], fill=BLUE)
    y = 360
    rows = ["AI 个人助理", "为什么突然", "爆火？"]
    for ln in rows:
        d.text((72, y), ln, font=f(FB, 96), fill=INK)
        y += 130
    d.text((72, y + 26), "从工具调用到主动办事，一次讲透", font=f(FR, 36), fill=GRAY)
    py = y + 150
    for p in ["大厂为什么扎堆上云", "上云的代价是什么", "国内为什么抄不出来"]:
        d.ellipse([78, py + 12, 90, py + 24], fill=BLUE)
        d.text((116, py), p, font=f(FR, 34), fill=INK)
        py += 68
    d.rectangle([72, 1180, 72 + 430, 1284], fill=BLUE)
    d.text((104, 1232), "每周情报 · 01", font=f(FB, 40), fill=WHITE, anchor="lm")
    d.text((W - 72, 1232), "2026.10", font=f(FR, 32), fill=GRAY, anchor="rm")
    d.line([72, 1348, W - 72, 1348], fill=LINE, width=2)
    img.save(os.path.join(OUT, "01-cover.png"))
    print("01 ok")


# ---------- 02 Agent 演进 ----------
def evolution():
    img, d = new_page()
    header(d, "知识梳理", "Agent 是怎么长出来的")
    steps = [
        ("聊天机器人", "一问一答，知识到训练数据为止"),
        ("写死的搜索流程", "改写关键词 → 搜索 → 拼提示词 → 作答"),
        ("工具调用", "模型只写请求清单，程序真正去执行"),
        ("循环 Loop", "清单 → 执行 → 返回 → 再问下一步"),
        ("Agent", "模型 + harness（负责跑腿转圈的程序）"),
    ]
    x0, y0, gap = 118, 372, 178
    d.line([x0, y0, x0, y0 + gap * (len(steps) - 1)], fill=LINE, width=3)
    for i, (t, s) in enumerate(steps):
        y = y0 + i * gap
        r = 20 if i == len(steps) - 1 else 15
        d.ellipse([x0 - r, y - r, x0 + r, y + r], fill=BLUE if i == len(steps) - 1 else WHITE, outline=BLUE, width=3)
        d.text((x0 + 56, y - 30), t, font=f(FB, 42), fill=INK)
        d.text((x0 + 56, y + 26), s, font=f(FR, 30), fill=GRAY)
    footer(d, "02")
    img.save(os.path.join(OUT, "02-evolution.png"))
    print("02 ok")


# ---------- 03 四样新东西 ----------
def four_things():
    img, d = new_page()
    header(d, "关键变化", "比上一代多了四样")
    items = [
        ("01", "常驻", "加了闹钟，7×24 到点或有事主动找你"),
        ("02", "替你行动", "背后连邮箱、日程、支付，不只是聊天"),
        ("03", "随处可达", "在飞书钉钉微信发句话就能指挥"),
        ("04", "长期记忆", "记住你是谁、偏好、经验，越用越懂你"),
    ]
    cw, ch, gx, gy = 468, 396, 12, 22
    ox, oy = 72, 368
    for i, (n, t, s) in enumerate(items):
        cx = ox + (i % 2) * (cw + gx)
        cy = oy + (i // 2) * (ch + gy)
        d.rounded_rectangle([cx, cy, cx + cw, cy + ch], radius=20, fill=CARD, outline=LINE, width=2)
        d.text((cx + 40, cy + 48), n, font=f(FB, 56), fill=BLUE)
        d.text((cx + 40, cy + 148), t, font=f(FB, 44), fill=INK)
        yy = cy + 228
        for ln in wrap(d, s, f(FR, 30), cw - 80):
            d.text((cx + 40, yy), ln, font=f(FR, 30), fill=GRAY)
            yy += 44
    footer(d, "03")
    img.save(os.path.join(OUT, "03-four-things.png"))
    print("03 ok")


# ---------- 04 上云的账 ----------
def cloud():
    img, d = new_page()
    header(d, "为什么都上云", "得到什么，付出什么")
    cw, ch = 468, 800
    ox, oy = 72, 368
    boxes = [
        (ox, "搬上云，你得到", [
            "门槛归零：小白也能用",
            "环境统一：云端预装好",
            "连接器现成：几千个接好了",
            "全程可观测：出错查得到",
        ], SOFT, INK),
        (ox + cw + 12, "代价是什么", [
            "贵：一人一台常驻虚拟机",
            "框死：只能用接好的功能",
            "隐私：运行轨迹在厂商手里",
            "锁定：记忆和授权搬不走",
        ], CARD, INK),
    ]
    for bx, title, rows, bg, tc in boxes:
        d.rounded_rectangle([bx, oy, bx + cw, oy + ch], radius=20, fill=bg, outline=LINE, width=2)
        d.text((bx + 36, oy + 48), title, font=f(FB, 40), fill=tc)
        yy = oy + 150
        for r in rows:
            d.ellipse([bx + 40, yy + 12, bx + 52, yy + 24], fill=BLUE)
            for ln in wrap(d, r, f(FR, 30), cw - 120):
                d.text((bx + 74, yy), ln, font=f(FR, 30), fill=tc)
                yy += 42
            yy += 56
    footer(d, "04")
    img.save(os.path.join(OUT, "04-cloud.png"))
    print("04 ok")


# ---------- 05 终局 ----------
def ending():
    img, d = new_page()
    header(d, "最后一步", "控制权是怎么交出去的")
    stages = [
        ("聊天机器人", "只给建议，动手的还是你"),
        ("工具调用", "模型开始决定怎么做"),
        ("Personal Agent", "连什么时候开始，都不用你开口"),
    ]
    y = 372
    for i, (t, s) in enumerate(stages):
        d.rounded_rectangle([72, y, W - 72, y + 176], radius=18, fill=CARD, outline=LINE, width=2)
        d.rectangle([72, y, 82, y + 176], fill=BLUE)
        d.text((124, y + 38), t, font=f(FB, 42), fill=INK)
        d.text((124, y + 104), s, font=f(FR, 30), fill=GRAY)
        y += 200
    d.rectangle([72, 1030, W - 72, 1230], fill=SOFT)
    d.text((112, 1082), "你只剩一个按钮：同意", font=f(FB, 48), fill=BLUE)
    for i, ln in enumerate(wrap(d, "看过短视频的人都懂：名义上你在自己刷，看到什么早就被排好了。", f(FR, 28), W - 224)):
        d.text((112, 1168 + i * 38), ln, font=f(FR, 28), fill=GRAY)
    footer(d, "05")
    img.save(os.path.join(OUT, "05-ending.png"))
    print("05 ok")


cover()
evolution()
four_things()
cloud()
ending()
print("ALL DONE ->", OUT)
