#!/usr/bin/env python3
"""Importe le flux Merchant Center BMBD (catalogue maître v3, prix plateforme)
vers data/menu.json. Prix en succursale = prix plateforme / 1,20 (règle v3).
Usage: import_flux.py <fichier-export-drive.json|.csv> data/menu.json"""
import csv, io, json, re, sys

def load(path):
    raw = open(path, encoding="utf-8").read()
    if path.endswith(".json"):
        d = json.loads(raw)
        if isinstance(d, list):
            d = json.loads(d[0]["text"])
        raw = d["fileContent"]
    raw = raw.lstrip("﻿")
    # Retire les échappements markdown de l'export Drive
    raw = re.sub(r"\\([_#&\\!<>\-])", r"\1", raw)
    # Les lignes se terminent par deux espaces + saut de ligne
    raw = re.sub(r"  \n", "\n", raw)
    return raw

def main(src, dst):
    rows = list(csv.DictReader(io.StringIO(load(src)), delimiter=";"))
    items, bad = [], []
    for r in rows:
        plat = round(float(r["price"].split()[0]), 2)
        store = round(plat / 1.20, 2)
        if round(store * 1.20, 2) != plat:
            bad.append((r["id"], plat, store))
            store = None  # jamais inventer un prix : à confirmer au catalogue v3
        img = r["image_link"].strip()
        items.append({
            "id": r["id"], "title": r["title"], "description": r["description"],
            "category": r["product_type"],
            "price_store": store, "price_delivery": plat,
            "image": img if img.startswith("http") else None,
        })
    json.dump({"source": "flux-google-merchant-bmbd (catalogue maître v3)",
               "rule": "store = delivery/1.20", "count": len(items), "items": items},
              open(dst, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(len(items), "produits;", sum(1 for i in items if not i["image"]), "sans image;",
          len(bad), "prix non réversibles", bad[:5])

main(*sys.argv[1:3])
