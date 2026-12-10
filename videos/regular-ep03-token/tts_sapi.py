#!/usr/bin/env python3
"""Offline TTS via Windows SAPI (Microsoft Huihui zh-CN) -> PCM -> WAV -> mp3.

SpFileStream is not registered in this environment, so we use
SpMemoryStream + SpAudioFormat(SAFT24kHz16BitMono) to capture raw PCM,
wrap it in a WAV header, then encode to mp3 with ffmpeg.

Run from the presentation project root (cwd) so audio-segments.json and
public/audio/ resolve correctly.
"""
import json
import os
import struct
import subprocess
import sys
import traceback
import win32com.client

ROOT = os.getcwd()
FFMPEG = r"C:/Users/lzw/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin/ffmpeg.exe"
VOICE_NAME = "Microsoft Huihui Desktop"

# SAFT22kHz16BitMono — SAPI 枚举真值：7=22kHz，9=24kHz（24kHz 触发缺失 ACM codec）
# 2026-10-13 修复：原代码误用 Type=9，SAPI 吐回垃圾字节流，整条配音不可听（RMS -1dB 砖墙噪声）
SAFT_22K_MONO = 7
SR = 22050

segs = json.load(open(os.path.join(ROOT, "audio-segments.json"), encoding="utf-8"))

v = win32com.client.Dispatch("SAPI.SpVoice")
voices = v.GetVoices()
target = None
for i in range(voices.Count):
    if VOICE_NAME.lower() in voices.Item(i).GetAttribute("Name").lower():
        target = voices.Item(i)
        break
if target is None:
    target = voices.Item(0)
v.Voice = target
v.Rate = int(os.environ.get("TTS_RATE", "1"))


def write_wav(path, pcm, sr=SR, channels=1, bits=16):
    with open(path, "wb") as f:
        f.write(b"RIFF")
        f.write(struct.pack("<I", 36 + len(pcm)))
        f.write(b"WAVE")
        f.write(b"fmt ")
        f.write(struct.pack("<IHHIIHH", 16, 1, channels, sr,
                            channels * sr * bits // 8, channels * bits // 8, bits))
        f.write(b"data")
        f.write(struct.pack("<I", len(pcm)))
        f.write(pcm)


ok = 0
fail = 0
for seg in segs:
    chapter = seg["chapter"]
    step = seg["step"]
    text = seg["text"]
    out_dir = os.path.join(ROOT, "public", "audio", chapter)
    os.makedirs(out_dir, exist_ok=True)
    wav = os.path.join(out_dir, f"{step}.wav")
    mp3 = os.path.join(out_dir, f"{step}.mp3")
    try:
        ms = win32com.client.Dispatch("SAPI.SpMemoryStream")
        fmt = win32com.client.Dispatch("SAPI.SpAudioFormat")
        fmt.Type = SAFT_22K_MONO
        ms.Format = fmt
        v.AudioOutputStream = ms
        v.Speak(text)
        v.AudioOutputStream = None
        pcm = ms.GetData()
        if isinstance(pcm, str):
            pcm = pcm.encode("latin-1")
        write_wav(wav, bytes(pcm), sr=SR)
        subprocess.run(
            [FFMPEG, "-y", "-hide_banner", "-loglevel", "error",
             "-i", wav, "-ar", "24000", "-ac", "1",
             "-c:a", "libmp3lame", "-b:a", "64k", mp3],
            check=True,
        )
        os.remove(wav)
        print(f"[{chapter}/{step}] OK {os.path.getsize(mp3)}B")
        ok += 1
    except Exception as e:
        print(f"[{chapter}/{step}] FAILED: {e}", file=sys.stderr)
        traceback.print_exc()
        fail += 1

print(f"\nTTS done: {ok} ok, {fail} failed")
sys.exit(1 if fail else 0)
