# Récupération J2 — La logique de Kin Marché en JavaScript

Aujourd'hui, pas de page web : vous écrivez le « cerveau » de Kin Marché (prix, disponibilité, remises, recherche, panier) en JavaScript pur.
Demain, ces fonctions seront branchées sur la page avec le DOM.

## Démarrer

```bash
git clone <adresse de votre dépôt>
cd <nom du dossier>
node verifier.js        # ou : npm run verifier
```

Node 18 ou plus suffit : il n'y a rien à installer.

## Les fichiers

| Fichier | Rôle |
|---|---|
| `donnees/produits.js` | les 12 produits du marché (ne pas modifier) |
| `exercices.js` | **les 14 fonctions à écrire**, avec un commentaire `ÉTAPE` au-dessus de chacune |
| `verifier.js` | affiche ✅ ou ❌ pour chaque fonction (ne pas modifier) |
| `EXPLICATIONS.md` | une fiche par fonction, avec vos mots |

Le brief complet (objectifs, niveaux, vérifications) est sur Canvas.

## Commits attendus

Un commit par niveau au minimum, par exemple :
`git commit -am "niveau 1 : bases du langage"`, puis `git push`.
