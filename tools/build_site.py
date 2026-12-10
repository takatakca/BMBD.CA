#!/usr/bin/env python3
"""Génère le site statique bmbd.ca dans site/ à partir de data/site.json + data/menu.json.
Aucune dépendance, aucun CMS, aucune base de données. Usage: python3 tools/build_site.py"""
import html, json, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
S = json.loads((R/"data/site.json").read_text(encoding="utf-8"))
M = json.loads((R/"data/menu.json").read_text(encoding="utf-8"))
FRAUD = (R/"site-src/partials/alerte-fraude.html").read_text(encoding="utf-8")
OUT = R/"site"; OUT.mkdir(exist_ok=True)
e = html.escape
HIDE = set(S["rules"]["hide_prices_categories"])
locs = [l for l in S["locations"] if l["active"]]

CSS = """:root{--y:#ffd21f;--k:#1b1b1f;--p:#5a2d82}*{box-sizing:border-box}body{margin:0;font:16px/1.5 system-ui,Segoe UI,Roboto,sans-serif;color:var(--k);background:#fff}
header{background:var(--y);padding:14px 20px;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between}
header a{color:var(--k);text-decoration:none;font-weight:700}nav{display:flex;gap:16px;flex-wrap:wrap}main{max-width:980px;margin:0 auto;padding:24px 20px}
h1{font-size:2rem;margin:.2em 0}h2{margin-top:1.6em}.btn{display:inline-block;background:var(--p);color:#fff;padding:12px 22px;border-radius:999px;text-decoration:none;font-weight:700}
.btn[aria-disabled=true]{background:#aaa}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px}
.card{border:1px solid #e3e3e8;border-radius:14px;padding:14px}.card img{width:100%;height:160px;object-fit:cover;border-radius:10px}
.price{font-weight:800}.muted{color:#666;font-size:.9rem}footer{background:var(--k);color:#ddd;padding:24px 20px;font-size:.9rem}footer a{color:#fff}
.toc a{margin-right:12px;white-space:nowrap}"""

def page(name, title, body, sensitive=False, desc=""):
    nav = "".join(f'<a href="{h}">{t}</a>' for h, t in [("index.html","Accueil"),("menu.html","Menu"),("commander.html","Commander"),("mentions-legales.html","Mentions légales")])
    out = f"""<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(title)} — {e(S['short'])}</title><meta name="description" content="{e(desc or S['brand'])}"><style>{CSS}</style></head><body>
<header><a href="index.html">{e(S['brand'])}</a><nav>{nav}</nav></header><main>{body}</main>
<footer><p>{e(S['public_name'])} · <a href="{S['phone_href']}">{e(S['phone'])}</a> · <a href="mailto:{e(S['email'])}">{e(S['email'])}</a></p>
<p>{' · '.join(e(l['name']+' : '+l['address']) for l in locs)}</p></footer>{FRAUD if sensitive else ''}</body></html>"""
    (OUT/name).write_text(out, encoding="utf-8")

def price(i):
    if i["category"] in HIDE: return "Voir l'offre en ligne"
    return f"{i['price_store']:.2f} $".replace(".", ",") if i["price_store"] is not None else "Prix en succursale à confirmer"

# Accueil
loc_html = "".join(f"<div class='card'><h3>{e(l['name'])}</h3><p>{e(l['address'])}</p><p>{e(l['hours'])}</p></div>" for l in locs)
page("index.html", "Accueil", f"""<h1>{e(S['brand'])}</h1><p>Crèmerie, poulet frit, burgers, pizzas et desserts à Montréal. Menu complet en succursale et en livraison.</p>
<p><a class="btn" href="menu.html">Voir le menu</a> <a class="btn" href="commander.html">Commander</a></p><h2>Nos adresses</h2><div class="grid">{loc_html}</div>
<p>Téléphone : <a href="{S['phone_href']}">{e(S['phone'])}</a></p>""", desc="Menu, adresses et commande — Bin Molle & Bin Dure, Montréal.")

# Menu
cats = {}
for i in M["items"]: cats.setdefault(i["category"], []).append(i)
toc = "".join(f'<a href="#c{n}">{e(c)}</a>' for n, c in enumerate(cats))
sec = ""
for n, (c, its) in enumerate(cats.items()):
    cards = "".join(f"<div class='card'>{'<img loading=lazy src=\"'+e(i['image'])+'\" alt=\"'+e(i['title'])+'\">' if i['image'] else ''}<h3>{e(i['title'])}</h3><p class='muted'>{e(i['description'])}</p><p class='price'>{e(price(i))}</p></div>" for i in its)
    sec += f"<h2 id='c{n}'>{e(c)}</h2><div class='grid'>{cards}</div>"
page("menu.html", "Menu", f"<h1>Menu</h1><p class='muted'>Prix en succursale. La livraison via plateforme est affichée à un prix différent (+20 %).</p><p class='toc'>{toc}</p>{sec}", desc="Menu complet BMBD.")

# Commander (page sensible)
ol = S["order_links"]
def btn(label, url): return f'<a class="btn" href="{e(url)}" rel="noopener">{label}</a>' if url else f'<a class="btn" aria-disabled="true">{label} (bientôt)</a>'
page("commander.html", "Commander", f"""<h1>Commander</h1><p>Appelez-nous au <a href="{S['phone_href']}">{e(S['phone'])}</a> ou commandez en ligne (ramassage ou livraison).</p>
<p>{btn('Uber Eats', ol['uber_eats'])} {btn('DoorDash', ol['doordash'])}</p>
<p class="muted">Aucun paiement n'est demandé par téléphone, courriel ou message. {e(S['public_name'])} ne vous demandera jamais un mot de passe, un NIP ou un code de sécurité.</p>""", sensitive=True)

# Mentions légales
page("mentions-legales.html", "Mentions légales", f"<h1>Mentions légales</h1><p>Site exploité sous le nom public {e(S['public_name'])}. Entité légale : {e(S['legal'])}.</p><p>Contact : {e(S['email'])} · {e(S['phone'])}</p>")
print("pages:", sorted(p.name for p in OUT.glob('*.html')), "produits:", M["count"])
