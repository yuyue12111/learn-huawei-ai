#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""把题库 markdown 解析成 questions.js（供 index.html 刷题用）。
支持多来源：华为笔试题库.md(来源=真题) + 面经题库.md(来源=面经)。
单选/不定项 → CHOICE[]；编程题 → CODING[]。每题带 source 字段。
加题流程：把题写进对应 .md 的「## 板块X / ### 子知识点」下，重跑本脚本即可。"""
import re, json, os
from collections import Counter

HERE = os.path.dirname(os.path.abspath(__file__))
SOURCES = [                       # (文件名, 来源标签)
    ("华为笔试题库.md", "真题"),
    ("面经题库.md",     "面经"),
    ("方向题库.md",     "方向"),   # 岗位方向题：## 🎯方向=板块, ### L1/L2/L3=层次
]
OUT = os.path.join(HERE, "questions.js")

def parse_options(text):
    """按全角空格/换行切分选项；内部全角空格会并回上一项。"""
    opts = []
    for piece in re.split(r'　+', text):
        piece = piece.strip()
        if not piece:
            continue
        m = re.match(r'^([A-E])[\.．]\s*(.*)$', piece)
        if m:
            opts.append([m.group(1), m.group(2).strip()])
        elif opts:
            opts[-1][1] += " " + piece
    return opts

def parse_md(path, source):
    """解析单个题库文件，返回 (choice_list, coding_list)，每题带 source。"""
    choice, coding = [], []
    if not os.path.exists(path):
        return choice, coding
    content = open(path, encoding="utf-8").read()
    content = re.sub(r'<!--.*?-->', '', content, flags=re.S)   # 跳过注释块（示例不入库）
    lines = content.split("\n")
    board = sub = ""
    i, n = 0, len(lines)
    while i < n:
        line = lines[i]
        mb = re.match(r'^##\s+(.*)', line)
        if mb and not line.startswith('###'):
            t = mb.group(1).strip()
            if t.startswith('板块') or t.startswith('编程') or t.startswith('🎯'):
                board = re.sub(r'（\d+.*?）', '', t).strip(); sub = ""
            i += 1; continue
        ms = re.match(r'^###\s+(.*)', line)
        if ms:
            sub = re.sub(r'^[\d\.]+[　\s]*', '', ms.group(1).strip()); i += 1; continue
        if line.startswith('**['):
            block = [line]; j = i + 1
            while j < n and not (lines[j].startswith('**[') or lines[j].startswith('#')
                                 or lines[j].startswith('---') or lines[j].startswith('> ')):
                block.append(lines[j]); j += 1
            btext = "\n".join(block)
            mid = re.search(r'\*\*\[([^\]]+)\]', block[0])
            qid = mid.group(1) if mid else ""
            if '考点：' in btext:                       # 编程题
                mname = re.search(r'\*\*\[[^\]]+\]\s*(.*?)\*\*', block[0])
                name = mname.group(1).strip() if mname else qid
                mkp = re.search(r'考点：([^`]+)`', block[0])
                kp = mkp.group(1).strip() if mkp else ""
                code = ""
                mcode = re.search(r'```python\n(.*?)```', btext, re.S)
                if mcode: code = mcode.group(1).rstrip("\n")
                body = re.sub(r'```python.*?```', '', btext, flags=re.S)
                body = re.sub(r'\*\*\[[^\]]+\][^\n]*\n', '', body, count=1)
                parts = re.split(r'\*\*思路\*\*[：:]', body, maxsplit=1)
                statement = parts[0].strip()
                approach = re.sub(r'\n>.*', '', parts[1]).strip() if len(parts) > 1 else ""
                coding.append({"id": qid, "source": source, "board": board, "name": name,
                               "kp": kp, "statement": statement, "approach": approach, "code": code})
            else:                                       # 单选/不定项
                multi = '（多选）' in block[0]
                stem = re.sub(r'\*\*\[[^\]]+\]\*\*', '', block[0]).replace('（多选）', '').strip()
                opts, ans, expl, extra = [], "", "", []
                for bl in block[1:]:
                    s = bl.strip()
                    if s.startswith('**答案'):
                        ma = re.search(r'\*\*答案[：:]\s*(.+?)\*\*\s*(?:[—-]\s*(.*))?$', s)
                        if ma: ans = ma.group(1).strip(); expl = (ma.group(2) or "").strip()
                    elif re.match(r'^[A-E][\.．]', s):
                        opts = parse_options(s)
                    elif s:
                        extra.append(s)
                if extra: stem = (stem + " " + " ".join(extra)).strip()
                mc = re.match(r'^([A-E]+)', ans)
                correct = list(mc.group(1)) if (mc and opts) else []
                qtype = "multi" if multi else ("open" if not opts else "single")
                choice.append({"id": qid, "source": source, "board": board, "sub": sub,
                               "type": qtype, "stem": stem, "options": opts,
                               "correct": correct, "answer": ans, "explain": expl})
            i = j; continue
        i += 1
    return choice, coding

choice, coding = [], []
for fname, src in SOURCES:
    c, k = parse_md(os.path.join(HERE, fname), src)
    if c or k: print(f"[{src}] {fname}: 单选 {len(c)} / 编程 {len(k)}")
    choice += c; coding += k

print("\n=== 汇总 ===  单选", len(choice), " 编程", len(coding))
print("  来源分布:", dict(Counter(q["source"] for q in choice)))
print("  板块分布:", dict(Counter(q["board"] for q in choice)))
anom = [q["id"] for q in choice if q["type"] in ("single", "multi") and not q["correct"]]
print("  ⚠️ 有选项但无答案:", anom or "无")

with open(OUT, "w", encoding="utf-8") as f:
    f.write("// 自动生成 by build_questions.py，请勿手改；改题请改对应 .md 后重跑\n")
    f.write("window.CHOICE = " + json.dumps(choice, ensure_ascii=False, indent=1) + ";\n")
    f.write("window.CODING = " + json.dumps(coding, ensure_ascii=False, indent=1) + ";\n")
print("\n已写出:", OUT)
