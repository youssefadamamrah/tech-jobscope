# Tech JobScope
### Explorer l'emploi et les rémunérations dans le secteur informatique en France

## 1. Présentation du projet

**Tech JobScope** est une application web interactive de datavisualisation consacrée au marché de l'emploi informatique en France.

Elle s'adresse principalement aux étudiants en fin de formation, aux jeunes diplômés et aux personnes souhaitant s'orienter vers les métiers de l'informatique.

À travers un récit de données interactif (*data storytelling*), l'application permet d'explorer le marché de l'emploi selon plusieurs dimensions : les opportunités professionnelles, les territoires, les métiers, les rémunérations et l'expérience demandée.

L'objectif est de rendre ces informations plus accessibles et de faciliter leur comparaison afin d'aider les utilisateurs à mieux comprendre les réalités du marché de l'emploi informatique.

## 2. Problématique

**Comment aider les étudiants et les jeunes diplômés en informatique à mieux comprendre les opportunités professionnelles en France, en mettant en perspective les offres d'emploi, les rémunérations, les territoires et le coût du logement ?**

## 3. Fonctionnalités

Tech JobScope propose plusieurs axes d'exploration complémentaires :

- **Vue d'ensemble du marché :** découvrir les principaux indicateurs de l'emploi informatique en France.
- **Analyse territoriale :** comparer les régions selon les offres d'emploi, les demandeurs d'emploi, les salaires médians et les loyers médians.
- **Analyse des métiers :** explorer les rémunérations associées à douze métiers de l'informatique, notamment à travers les médianes et les fourchettes salariales disponibles.
- **Analyse de l'expérience :** observer les niveaux d'expérience demandés dans les offres et les comparer à ceux des demandeurs d'emploi.
- **Contexte national :** consulter des données complémentaires permettant de replacer les indicateurs dans leur environnement économique et professionnel.
- **Transparence des données :** accéder aux sources utilisées, aux périodes de référence et au dictionnaire des données.

Les différentes visualisations sont intégrées dans un parcours interactif conçu pour guider progressivement l'utilisateur dans la découverte du marché.

## 4. Données et sources

L'application s'appuie sur des fichiers CSV et GeoJSON stockés localement dans le dossier `data/`.

Les données sont intégrées à l'application et utilisées pour alimenter les visualisations et effectuer certains calculs directement dans le navigateur.

### Organisation des données

| Fichier | Description |
|---|---|
| `sources.csv` | Référencement des sources : producteur, période, description et lien. |
| `dictionnaire.csv` | Définition des colonnes, unités et sources associées aux données. |
| `regions.csv` | Indicateurs du marché de l'emploi et du logement par région. |
| `france.csv` | Indicateurs de référence à l'échelle nationale. |
| `experience.csv` | Répartition de l'expérience demandée dans les offres et de l'expérience des demandeurs d'emploi. |
| `metiers.csv` | Rémunérations médianes et fourchettes salariales de douze métiers informatiques. |
| `contexte.csv` | Indicateurs complémentaires de contexte national. |
| `regions.geojson` | Données géographiques permettant de représenter les régions françaises sur une carte. |

Les sources, leurs périodes de référence et leurs caractéristiques sont documentées dans `sources.csv`.

Le fichier `dictionnaire.csv` permet quant à lui de comprendre la signification des variables utilisées.

## 5. Traitements et indicateurs

Les visualisations présentent des données directement issues des fichiers ou calculées à partir de celles-ci.

Les principaux calculs réalisés dans l'application sont les suivants :

| Indicateur | Méthode de calcul |
|---|---|
| Estimation des offres un an auparavant | Offres actuelles ÷ (1 + taux d'évolution). |
| Part d'une région dans les offres nationales | Offres de la région ÷ offres nationales × 100. |
| Écart relatif entre les salaires régionaux extrêmes | (Salaire maximal − salaire minimal) ÷ salaire minimal × 100. |
| Rapport entre les rémunérations des métiers | Médiane salariale maximale ÷ médiane salariale minimale. |
| Répartition par niveau d'expérience | Effectif d'un niveau ÷ effectif total × 100. |
| Estimation du salaire annuel | Salaire mensuel × 12. |

Les pourcentages de répartition de l'expérience sont arrondis de manière à obtenir un total de 100 %.

Les résultats doivent être interprétés en tenant compte des périodes de référence et des limites propres à chaque source.

## 6. Architecture du projet

Tech JobScope repose sur une architecture web légère, sans backend ni base de données.

L'application utilise HTML pour sa structure, CSS pour sa présentation et JavaScript pour le traitement des données, la navigation et la génération des visualisations.

### Arborescence

```text
tech-jobscope/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── main.js
│   ├── data.js
│   ├── sources.js
│   ├── theme.js
│   ├── map.js
│   ├── metrics.js
│   ├── format.js
│   │
│   └── sections/
│       ├── context.js
│       ├── experience.js
│       ├── jobs.js
│       ├── market.js
│       └── regions.js
│
├── data/
│   ├── contexte.csv
│   ├── dictionnaire.csv
│   ├── experience.csv
│   ├── france.csv
│   ├── metiers.csv
│   ├── regions.csv
│   ├── regions.geojson
│   └── sources.csv
│
├── fonts/
│   ├── bricolage-grotesque-latin-ext-opsz-normal.woff2
│   └── bricolage-grotesque-latin-opsz-normal.woff2
│
├── images/
│   ├── experience.jpg
│   ├── metiers.jpg
│   └── regions.jpg
│
└── vendor/
    └── echarts.min.js
```

### Responsabilités des principaux modules

| Fichier | Responsabilité |
|---|---|
| `index.html` | Point d'entrée et structure générale de l'application. |
| `style.css` | Mise en page, styles, typographie et adaptation visuelle. |
| `main.js` | Initialisation de l'application, navigation et progression du récit. |
| `data.js` | Chargement et mise à disposition des fichiers CSV et GeoJSON. |
| `sources.js` | Présentation des sources et de leurs informations. |
| `theme.js` | Paramètres visuels et configuration des graphiques. |
| `map.js` | Construction de la carte interactive des régions. |
| `metrics.js` | Calcul et préparation des indicateurs régionaux. |
| `format.js` | Formatage des nombres et des valeurs affichées. |
| `sections/` | Modules JavaScript dédiés aux différentes parties du récit. |
| `vendor/` | Bibliothèque de visualisation ECharts. |
| `fonts/` | Polices locales utilisées par l'application. |
| `images/` | Ressources visuelles intégrées au récit. |

Cette organisation sépare les responsabilités et facilite la maintenance ainsi que l'évolution de l'application.

## 7. Technologies utilisées

| Technologie | Utilisation |
|---|---|
| HTML5 | Structure de l'application. |
| CSS3 | Présentation et mise en forme. |
| JavaScript | Logique applicative, traitement des données et interactions. |
| Apache ECharts | Création des graphiques et visualisations interactives. |
| CSV | Stockage des données tabulaires. |
| GeoJSON | Représentation géographique des régions françaises. |
| Live Server | Serveur local de développement et de test. |
| Git / GitHub | Gestion de versions et collaboration. |

La bibliothèque ECharts est intégrée localement dans `vendor/`, tout comme les polices utilisées. Cela limite les dépendances à des ressources externes.

## 8. Installation et lancement

L'application ne nécessite aucune installation de dépendances Python ou Node.js.

Elle doit cependant être exécutée depuis un serveur HTTP local afin de permettre le chargement des fichiers CSV et GeoJSON par le navigateur.

### Prérequis

- Un navigateur web récent.
- Visual Studio Code.
- L'extension Live Server.

### Étapes de lancement

1. Cloner le dépôt GitHub :

```bash
git clone <URL_DU_DEPOT>
```

2. Ouvrir le dossier du projet dans Visual Studio Code.

3. Installer l'extension **Live Server** si elle n'est pas déjà disponible.

4. Ouvrir `index.html`.

5. Effectuer un clic droit sur le fichier et sélectionner **Open with Live Server**.

6. L'application s'ouvre automatiquement dans le navigateur.

**Remarque :** il est déconseillé d'ouvrir directement `index.html` avec le protocole `file://`, car le navigateur peut bloquer le chargement des fichiers de données locaux.

## 9. Limites et précautions d'interprétation

Les résultats présentés doivent être interprétés avec certaines précautions :

- Les sources de données ne couvrent pas nécessairement les mêmes périodes.
- Les effectifs associés aux niveaux d'expérience peuvent être faibles.
- Les fourchettes salariales issues d'Apec et d'Expectra sont estimées à ±15 % de la médiane.
- Les indicateurs régionaux ne suffisent pas à caractériser toutes les réalités locales du marché de l'emploi.
- Les données relatives aux offres et aux demandeurs d'emploi ne permettent pas nécessairement d'établir une correspondance directe entre les postes disponibles et les profils des candidats.

Tech JobScope constitue donc un outil d'exploration et d'aide à la compréhension du marché, et non un outil de prédiction ou de recommandation automatique d'un territoire.

## 10. Équipe projet

**Formation :** ENSIM – 4e année  
**Groupe :** INFO1  
**Module :** Projet SI – Datavisualisation

- QASSI Meryem
- HACHIM Aya
- AMRAH Youssef Adam
- KOUAM Noubissi Séraphin Brice

---

*Tech JobScope – Projet universitaire de datavisualisation consacré au marché de l'emploi informatique en France.*