# ZLT Radar

Monitor de comercializadores de proyectos ZLT. Detecta quién publica cada proyecto, en qué portal, a qué precio.

🌎 **Live**: https://zltdev.github.io/zlt-radar/

## Estructura

```
proyectos.json         Config de los 7 proyectos (specs, queries, fingerprints)
data/raw/listings.json Dataset crudo del último scrape
data/raw/brochures-text/  Texto extraído de los PDF brochures (referencia)
listings.js            Build consumible por el visor (PROYECTOS, LISTINGS, METADATA)
index.html             Visor estático (Leaflet + tabs por proyecto)
consolidar.js          Genera listings.js a partir de raw + proyectos.json
extract_pdfs.js        Extrae texto de los brochures PDF (pdf-parse)
```

## Workflow

```bash
# 1. Cuando hay nueva data scrapeada
node consolidar.js
cp data/listings.js listings.js

# 2. Push
git add -A && git commit -m "Update scrape YYYY-MM-DD" && git push
```

GitHub Pages se actualiza solo en ~1 min.

## Proyectos monitoreados

| Proyecto | Ubicación | Tipo | Sitio |
|---|---|---|---|
| Lumina | Funes | Condominio | luminafunes.com |
| Condo Funes | Funes | Vivienda | condofunes.ar |
| Álamos | Añelo / Vaca Muerta | Residencial | alamosdeañelo.com |
| Parque Industrial Vaca Muerta | Añelo / Vaca Muerta | Industrial | vacamuertaindustria.com |
| Parque Logístico Nodo | Córdoba | Logístico | nodocordoba.com |
| Ónix | Rosario | Corporativo | qaladesarrollos.com.ar |
| French | Arroyito / Rosario | Vivienda | — |
