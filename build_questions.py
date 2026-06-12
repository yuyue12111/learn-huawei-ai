#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""把 华为笔试题库.md 解析成 questions.js（供 index.html 刷题用）。
单选/不定项 → CHOICE[]；编程题 → CODING[]。以后加模拟题只需重跑本脚本。"""
import re, json, sys, os

HERE = os.path.dirname(os.path.abspath(__file__))
MD = os.path.join(HERE, "华为笔试题库.md")
OUT = os.path.join(HERE, "questions.js")

lines = open(MD, encoding="utf-8").read().split("\n")

choice, coding = [], []
board = sub = ""
i = 0
n = len(lines)

def parse_options(text):
    """按全角空格/换行切分选项；内部全角空格会并回上一项。"""
    raw = re.split(r'　+', text)
    opts = []
    for piece in raw:
        piece = piece.strip()
        if not piece:
            continue
        m = re.match(r'^([A-E])[\.．]\s*(.*)$', piece)
        if m:
            opts.append([m.group(1), m.group(2).strip()])
        elif opts:                       # 选项内含全角空格，接回上一项
            opts[-1][1] += " " + piece
    return opts

while i < n:
    line = lines[i]
    # 板块 / 子知识点标题
    mb = re.match(r'^##\s+(.*)', line)
    if mb and not line.startswith('###'):
        t = mb.group(1).strip()
        if t.startswith('板块') or t.startswith('编程'):
            board = re.sub(r'（\d+.*?）', '', t).strip()
            sub = ""
        i += 1; continue
    ms = re.match(r'^###\s+(.*)', line)
    if ms:
        sub = re.sub(r'^[\d\.]+[　\s]*', '', ms.group(1).strip())
        i += 1; continue

    # 题目块：以 **[ 开头
    if line.startswith('**['):
        # 收集本块直到下一题/标题/分隔
        block = [line]; j = i + 1
        while j < n and not (lines[j].startswith('**[') or lines[j].startswith('#')
                             or lines[j].startswith('---') or lines[j].startswith('> ')):
            block.append(lines[j]); j += 1
        btext = "\n".join(block)
        mid = re.search(r'\*\*\[([^\]]+)\]', block[0])
        qid = mid.group(1) if mid else ""

        if '考点：' in btext:            # —— 编程题 ——
            mname = re.search(r'\*\*\[[^\]]+\]\s*(.*?)\*\*', block[0])
            name = mname.group(1).strip() if mname else qid
            mkp = re.search(r'考点：([^`]+)`', block[0])
            kp = mkp.group(1).strip() if mkp else ""
            code = ""
            mcode = re.search(r'```python\n(.*?)```', btext, re.S)
            if mcode: code = mcode.group(1).rstrip("\n")
            body = re.sub(r'```python.*?```', '', btext, flags=re.S)
            body = re.sub(r'\*\*\[[^\]]+\][^\n]*\n', '', body, count=1)  # 去标题行
            mappr = re.split(r'\*\*思路\*\*[：:]', body, maxsplit=1)
            statement = mappr[0].strip()
            approach = mappr[1].strip() if len(mappr) > 1 else ""
            approach = re.sub(r'\n>.*', '', approach).strip()
            coding.append({"id": qid, "board": board, "name": name, "kp": kp,
                           "statement": statement, "approach": approach, "code": code})
        else:                            # —— 单选/不定项 ——
            multi = '（多选）' in block[0]
            stem = re.sub(r'\*\*\[[^\]]+\]\*\*', '', block[0])
            stem = stem.replace('（多选）', '').strip()
            opts, ans, expl = [], "", ""
            extra_stem = []
            for bl in block[1:]:
                if bl.strip().startswith('**答案'):
                    ma = re.search(r'\*\*答案[：:]\s*(.+?)\*\*\s*(?:[—-]\s*(.*))?$', bl.strip())
                    if ma:
                        ans = ma.group(1).strip()
                        expl = (ma.group(2) or "").strip()
                elif re.match(r'^[A-E][\.．]', bl.strip()):
                    opts = parse_options(bl.strip())
                elif bl.strip():
                    extra_stem.append(bl.strip())
            if extra_stem:               # 题干跨行
                stem = (stem + " " + " ".join(extra_stem)).strip()
            mc = re.match(r'^([A-E]+)', ans)
            correct = list(mc.group(1)) if (mc and opts) else []
            qtype = "multi" if multi else ("open" if not opts else "single")
            choice.append({"id": qid, "board": board, "sub": sub, "type": qtype,
                           "stem": stem, "options": opts, "correct": correct,
                           "answer": ans, "explain": expl})
        i = j; continue
    i += 1

# 诊断
from collections import Counter
bc = Counter(q["board"] for q in choice)
print("=== 单选/不定项 ===  共", len(choice))
for b, c in bc.items():
    print(f"  {b}: {c}")
print("  类型分布:", Counter(q["type"] for q in choice))
anom = [q["id"] for q in choice if q["type"] in ("single", "multi") and not q["correct"]]
print("  ⚠️ 有选项但未解析出正确答案:", anom or "无")
noopt = [q["id"] for q in choice if q["type"] != "open" and len(q["options"]) < 2]
print("  ⚠️ 选项<2 且非开放题:", noopt or "无")
print("=== 编程题 ===  共", len(coding))
print("  无代码的:", [q["id"] for q in coding if not q["code"]] or "无")

with open(OUT, "w", encoding="utf-8") as f:
    f.write("// 自动生成 by build_questions.py，请勿手改；改题请改 .md 后重跑\n")
    f.write("window.CHOICE = " + json.dumps(choice, ensure_ascii=False, indent=1) + ";\n")
    f.write("window.CODING = " + json.dumps(coding, ensure_ascii=False, indent=1) + ";\n")
print("\n已写出:", OUT)
