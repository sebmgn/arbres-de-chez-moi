# Canopée

Un mur de 32 arbres des environs du Perray-en-Yvelines et du Chesnay (forêt de Rambouillet, Marly, Fausses-Reposes, Versailles), pour apprendre à les reconnaître.

Ouvrir : https://sebmgn.github.io/arbres-de-chez-moi/

- **Le mur** : une case par arbre, affichée par la feuille, le tronc, le fruit, l'arbre entier ou le dessin, rangée par lieu, forme de feuille, type d'écorce, fruit, famille ou niveau. On se déplace et on zoome.
- **Apprendre** : noms cachés, chasse, comparateur, séries par tronc ou par feuille et mini-jeux.
- **Où les trouver** : une carte des lieux sourcés, avec les arbres à y voir.
- **Terrain** : une clé pour identifier un arbre devant soi.

## Fichiers

- `index.html` : navigation, jeux, fiches, terrain
- `mur.js`, `mur.css` : le mur
- `lieux.js` : lieux, milieux, répartition et carte (Leaflet dans `lib/`, fond OpenStreetMap)
- `engine.js` : données des arbres et dessins
- `photos/` (500 px) et `vignettes/` (260 px, recadrées au carré depuis `photos/`)

## Crédits

Les 128 photos viennent de Wikimedia Commons, sous licences libres (CC BY, CC BY-SA, CC0 ou domaine public). L'auteur, la licence et le lien vers la page d'origine de chaque photo figurent dans `photos.js` et au bas de chaque fiche.

Les données sur les forêts viennent des documents d'aménagement de l'ONF (liste des sources dans l'onglet « Terrain »).

`versailles.js` contient un point par arbre de rue et de square de Versailles (6 926 arbres, 25 espèces). Données de la Ville de Versailles, Licence Ouverte : [arbres d'alignement](https://www.data.gouv.fr/datasets/arbres-dalignements-ville-de-versailles) (2017) et [arbres dans les parcs](https://data.iledefrance.fr/explore/dataset/arbres-dans-les-parcs-de-la-ville-de-versailles/) (2014). Les variétés à feuillage particulier et les espèces absentes du site sont écartées.
