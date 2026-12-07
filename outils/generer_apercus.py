#!/usr/bin/env python3
"""Génère apercu/revue.html et apercu/cahier.html à partir des fichiers xlsx de documents/.
Usage (depuis la racine du site) :  python3 outils/generer_apercus.py
Prérequis : pip install openpyxl
"""
import html, re, datetime, pathlib
import openpyxl

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "apercu"; OUT.mkdir(exist_ok=True)

DOCS = {
    "revue": dict(
        fichier="documents/revue-dexigence-p11.xlsx", titre="Revue d'exigences",
        intro="Questions posées au Product Owner pour lever les ambiguïtés des user stories, puis liste des exigences à tester avec leur criticité.",
        zip=None),
    "cahier": dict(
        fichier="documents/cahier-de-recette-p11.xlsx", titre="Cahier de recette",
        intro="Exigences, cas de test détaillés (étapes et résultats attendus) et scénarios regroupés par sprint.",
        zip=None),
}
CRIT = re.compile(r"^(critique|majeure|mineure)$", re.I)

def fmt(v):
    if v is None: return ""
    if isinstance(v, (datetime.datetime, datetime.date)): return v.strftime("%d/%m/%Y")
    if isinstance(v, float) and v.is_integer(): v = int(v)
    return str(v).strip()

def cell_html(txt):
    t = html.escape(txt).replace("\n", "<br>")
    return t

def sheet_table(ws):
    # grille de valeurs + fusions
    merged = {}   # (r,c) -> (rowspan,colspan) pour la cellule d'origine
    hidden = set()
    for rg in ws.merged_cells.ranges:
        merged[(rg.min_row, rg.min_col)] = (rg.max_row - rg.min_row + 1, rg.max_col - rg.min_col + 1)
        for r in range(rg.min_row, rg.max_row + 1):
            for c in range(rg.min_col, rg.max_col + 1):
                if (r, c) != (rg.min_row, rg.min_col): hidden.add((r, c))
    maxr, maxc = ws.max_row, ws.max_column
    def val(r, c): return fmt(ws.cell(r, c).value)
    rows = [r for r in range(1, maxr + 1) if any(val(r, c) for c in range(1, maxc + 1))]
    cols = [c for c in range(1, maxc + 1) if any(val(r, c) for r in range(1, maxr + 1))]
    # retire l'exemple du modèle
    rows = [r for r in rows if not any(val(r, c).startswith("EX-1") for c in cols)]
    if len(rows) < 2: return ""
    head, body = rows[0], rows[1:]
    out = ['<div class="table-wrap"><table class="data"><thead><tr>']
    for c in cols: out.append(f"<th scope='col'>{cell_html(val(head, c))}</th>")
    out.append("</tr></thead><tbody>")
    rowset = set(body)
    for r in body:
        starts = any((r, c) in merged and merged[(r, c)][0] > 1 for c in cols)
        out.append('<tr class="start">' if starts else "<tr>")
        for c in cols:
            if (r, c) in hidden: continue
            rs, cs = merged.get((r, c), (1, 1))
            # n'étire que sur des lignes/colonnes conservées
            rs = sum(1 for x in range(r, r + rs) if x in rowset)
            cs = sum(1 for x in range(c, c + cs) if x in cols)
            v = val(r, c)
            cls = []
            if CRIT.match(v): cls = ["crit", "crit-" + v.lower()]
            if rs > 1: cls.append("grp")
            attrs = (f' rowspan="{rs}"' if rs > 1 else "") + (f' colspan="{cs}"' if cs > 1 else "") + (f' class="{" ".join(cls)}"' if cls else "")
            out.append(f"<td{attrs}>{cell_html(v)}</td>")
        out.append("</tr>")
    out.append("</tbody></table></div>")
    return "".join(out)

def page(key, meta, sheets):
    nav = "".join(f'<a href="#s{i}">{html.escape(n)}</a>' for i, (n, _) in enumerate(sheets))
    secs = "".join(f'<section class="sheet" id="s{i}"><h2>{html.escape(n)}</h2>{t}</section>' for i, (n, t) in enumerate(sheets))
    return f"""<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(meta['titre'])} · TOMSEN</title><meta name="color-scheme" content="light dark">
<link rel="stylesheet" href="../style.css"></head>
<body>
<div class="preview-wide">
<header class="preview-head">
<a class="back" href="../index.html#livrables">← Retour au projet</a>
<h1>{html.escape(meta['titre'])}</h1>
<p>{html.escape(meta['intro'])}</p>
<div class="cta"><a class="btn" href="../{meta['fichier']}" download>Télécharger le fichier xlsx</a></div>
<nav class="sheetnav" aria-label="Feuilles">{nav}</nav>
</header>
{secs}
<p class="preview-foot">Aperçu en lecture seule généré à partir du fichier xlsx ; le fichier à télécharger reste la version de référence.</p>
</div>
<script src="../config.js"></script><script src="../main.js"></script>
</body></html>"""

for key, meta in DOCS.items():
    wb = openpyxl.load_workbook(ROOT / meta["fichier"], data_only=True)
    sheets = [(ws.title, sheet_table(ws)) for ws in wb.worksheets]
    sheets = [(n, t) for n, t in sheets if t]
    (OUT / f"{key}.html").write_text(page(key, meta, sheets), encoding="utf-8")
    print(key, [n for n, _ in sheets])
