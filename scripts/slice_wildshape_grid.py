#!/usr/bin/env python3
"""Slice a 4x4 Wild Shape beast grid into zoomed-out round tokens (images/tokens/wildshape/).
Usage: python scripts/slice_wildshape_grid.py <grid.png> set1|set2
set1 = raven, spider, fox, badger, wolf, panther, boar, bear (+ *_alt in rows 3-4)
set2 = viper, bat, hawk, stag, lion, crocodile, giant_eagle, dire_wolf, capybear, then alts of first 7
"""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
import slice_race_grid as S
from PIL import Image, ImageFilter

SETS = {
    "set1": ["raven","spider","fox","badger","wolf","panther","boar","bear",
             "raven_alt","spider_alt","fox_alt","badger_alt","wolf_alt","panther_alt","boar_alt","bear_alt"],
    "set2": ["viper","bat","hawk","stag","lion","crocodile","giant_eagle","dire_wolf","capybear",
             "viper_alt","bat_alt","hawk_alt","stag_alt","lion_alt","crocodile_alt","giant_eagle_alt"],
}
T = S.TOKEN_SIZE

def zoomed_out(cell, frac=0.80):
    w, h = cell.size; m = int(w * 0.01)
    cell = cell.crop((m, m, w - m, h - m)).convert("RGB")
    bg = cell.resize((T, T), Image.Resampling.LANCZOS).filter(ImageFilter.GaussianBlur(28))
    bg = Image.eval(bg, lambda v: int(v * 0.55))
    s = int(T * frac)
    bg.paste(cell.resize((s, s), Image.Resampling.LANCZOS), ((T - s) // 2, (T - s) // 2))
    return bg

def final(img):
    pad = int(T * 0.045); P = T + 2 * pad
    big = img.resize((P, P))
    big.paste(img.resize((T, T)), (pad, pad))
    return S.make_circular_token(big)

if __name__ == "__main__":
    grid = Image.open(sys.argv[1]).convert("RGB"); names = SETS[sys.argv[2]]
    W, H = grid.size
    for i, name in enumerate(names):
        r, c = divmod(i, 4)
        cell = grid.crop((c * W // 4, r * H // 4, (c + 1) * W // 4, (r + 1) * H // 4))
        final(zoomed_out(cell)).save(os.path.join("images", "tokens", "wildshape", f"{name}.png"))
        print(name)
