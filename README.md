# Tech JobScope

Récit de données interactif sur l’emploi et les salaires dans l’informatique en France : offres d’emploi, métiers, régions, expérience et loyers.

## Lancer le projet

Les données sont lues dans des fichiers CSV : la page doit être servie par un serveur local.

1. Ouvrir le dossier dans VS Code.
2. Installer l’extension **Live Server**.
3. Clic droit sur `index.html` → **Open with Live Server**.

## Organisation

```
index.html
css/style.css
js/
  main.js          démarrage, navigation, barre de progression
  data.js          lecture des CSV et du GeoJSON
  sources.js       légendes et liste des sources générées depuis sources.csv
  theme.js         couleurs (lues dans le CSS) et réglages des graphiques
  map.js           carte des régions
  metrics.js       indicateurs régionaux de la carte
  format.js        formats de nombres
  sections/        une partie du récit par fichier
data/
fonts/             Bricolage Grotesque (fonctionne hors ligne)
vendor/echarts.min.js
```

## Données

Tous les chiffres affichés sont lus dans `data/` ou calculés à partir de ces fichiers.

| Fichier | Contenu |
|---|---|
| `sources.csv` | une ligne par source : producteur, période, description, lien |
| `dictionnaire.csv` | description, unité et source de chaque colonne de chaque fichier |
| `regions.csv` | offres, demandeurs, salaires médians, loyer médian, par région |
| `france.csv` | les mêmes indicateurs pour la France entière |
| `experience.csv` | expérience demandée dans les offres et expérience des demandeurs |
| `metiers.csv` | salaire médian et fourchette P25–P75 de 12 métiers, avec leur source et le statut de la fourchette |
| `contexte.csv` | chiffres de contexte national, avec leur libellé, leur source et leur statut |
| `regions.geojson` | contours des régions |

## Calculs faits dans la page

- Offres d’il y a un an : offres actuelles ÷ (1 + évolution).
- Part d’une région : offres de la région ÷ offres de la France.
- Écart de salaire entre régions : (salaire le plus haut − le plus bas) ÷ le plus bas.
- Rapport entre métiers : médiane la plus haute ÷ médiane la plus basse.
- Parts d’expérience : effectif du niveau ÷ total, arrondi pour que la somme fasse 100 %.
- Salaire annuel indicatif : salaire mensuel × 12.

## Limites

Les sources n’ont pas toutes la même période (voir `sources.csv`). Les effectifs par niveau d’expérience sont faibles. Les fourchettes Apec et Expectra sont estimées à ±15 % de la médiane.
