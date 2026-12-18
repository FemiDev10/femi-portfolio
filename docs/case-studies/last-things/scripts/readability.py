"""Readability of every Last Things screen's copy.
Input: a folder of DOM dumps from /lab/lastthings?id=<screen> (headless Chrome --dump-dom).
Output: JSON per screen: words, sentences, words/sentence, Flesch Reading Ease, Flesch-Kincaid grade, longest sentence.
Syllables use a vowel-group heuristic, so scores are approximate (about +/-5 FRE)."""
import json, re, sys, html, pathlib

def text_of(dom: str) -> list[str]:
    body = dom.split("<main", 1)[1].split(">", 1)[1].split("</main>", 1)[0]
    body = re.sub(r"<(script|style|svg)[\s\S]*?</\1>", " ", body)
    # each element's text becomes its own line, so buttons and labels count as separate "sentences"
    body = re.sub(r"<(p|h1|h2|button|li|span|div)[^>]*>", "\n", body)
    lines = [html.unescape(re.sub(r"<[^>]+>", "", l)).strip() for l in body.split("\n")]
    out = []
    for l in lines:
        if not l or re.fullmatch(r"[\d:.,£+%\s/-]*", l): continue          # status bar, bare numbers
        if "screens ·" in l or l in ("Femi Jimoh",): continue             # lab chrome
        out.append(l)
    return out

def syl(w: str) -> int:
    w = re.sub(r"[^a-z]", "", w.lower())
    if not w: return 0
    n = len(re.findall(r"[aeiouy]+", w))
    if w.endswith("e") and not w.endswith(("le", "ee")) and n > 1: n -= 1
    return max(1, n)

def score(lines):
    sents = []
    for l in lines:
        sents += [s for s in re.split(r"(?<=[.!?])\s+", l) if re.search(r"[A-Za-z]", s)]
    words = [w for s in sents for w in re.findall(r"[A-Za-z’'£\d,.]+", s) if re.search(r"[A-Za-z\d]", w)]
    W, S = len(words), max(1, len(sents))
    sy = sum(syl(w) for w in words)
    fre = 206.835 - 1.015 * W / S - 84.6 * sy / max(1, W)
    fk = 0.39 * W / S + 11.8 * sy / max(1, W) - 15.59
    longest = max(sents, key=lambda s: len(s.split())) if sents else ""
    return {"words": W, "sentences": S, "wps": round(W / S, 1), "fre": round(fre, 1), "grade": round(fk, 1), "longest": longest, "longestWords": len(longest.split())}

if __name__ == "__main__":
    folder = pathlib.Path(sys.argv[1])
    res = {}
    for f in sorted(folder.glob("lt-*.html")):
        lines = text_of(f.read_text(errors="ignore"))
        r = score(lines)
        # UI labels ("Amount", "Next 3 Jan") count as tiny sentences and flatter the score,
        # so also score only the prose: lines of six words or more.
        prose = score([l for l in lines if len(l.split()) >= 6])
        r["proseFre"], r["proseGrade"], r["proseWps"] = prose["fre"], prose["grade"], prose["wps"]
        res[f.stem] = r
    allw = sum(r["words"] for r in res.values())
    print(json.dumps(res, indent=1, ensure_ascii=False))
    print("TOTAL words", allw, "median FRE", sorted(r["fre"] for r in res.values())[len(res)//2], "median prose FRE", sorted(r["proseFre"] for r in res.values())[len(res)//2], file=sys.stderr)
