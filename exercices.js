// =====================================================================
//  Kin Marché — la logique du marché, en JavaScript pur (sans page web)
//  Lancer les vérifications :  node verifier.js   (ou  npm run verifier)
//  Règles : const par défaut, let si la valeur change, jamais var, toujours ===.
// =====================================================================

// ---------------------------------------------------------------------
//  NIVEAU 1 — les bases du langage
//  Conditions et boucles for…of seulement : pas de filter, map, find ni reduce.
// ---------------------------------------------------------------------

// ÉTAPE 1 — Renvoyer le prix sous forme de texte.  formaterPrix(2500) → "2500 FC"
// Indice : un gabarit littéral `${…}`.
export const formaterPrix = (prix) => {};

// ÉTAPE 2 — Renvoyer true si le produit a du stock, false sinon.
export const estDisponible = (produit) => {};

// ÉTAPE 3 — Renvoyer prix × quantité, ou 0 si la quantité est nulle ou négative.
export const prixTotal = (prix, quantite) => {};

// ÉTAPE 4 — Remise : 10 % à partir de 20 000 FC, 5 % à partir de 10 000 FC, sinon rien.
// Renvoyer le total APRÈS remise.  appliquerRemise(25000) → 22500
export const appliquerRemise = (total) => {};

// ÉTAPE 5 — Compter les produits disponibles avec une boucle for…of.
export const compterDisponibles = (produits) => {};

// ÉTAPE 6 — Renvoyer le produit dont l'id correspond, ou null s'il n'existe pas (boucle).
export const trouverProduit = (produits, id) => {};

// ÉTAPE 7 — Renvoyer un nouvel objet produit avec ces propriétés et stock: 0.
export const creerProduit = (nom, categorie, prix, unite, vendeur) => {};

// ---------------------------------------------------------------------
//  NIVEAU 2 — les méthodes de tableau
// ---------------------------------------------------------------------

// ÉTAPE 8 — Les produits d'une catégorie, avec filter.
export const filtrerParCategorie = (produits, categorie) => {};

// ÉTAPE 9 — Les produits dont le nom contient le texte, sans tenir compte
// des majuscules ni des espaces autour.  Indices : trim(), toLowerCase(), includes().
export const rechercher = (produits, texte) => {};

// ÉTAPE 10 — Le tableau des noms, avec map.
export const nomsDesProduits = (produits) => {};

// ÉTAPE 11 — Renvoyer un NOUVEAU panier (ne jamais modifier celui reçu).
// Une ligne = { id, nom, prix, quantite }.
// - produit indisponible ou quantité <= 0 : renvoyer le panier tel quel ;
// - produit déjà dans le panier : augmenter sa quantité ;
// - sinon : ajouter une ligne.
export const ajouterAuPanier = (panier, produit, quantite) => {};

// ---------------------------------------------------------------------
//  NIVEAU 3 — calculer et organiser
// ---------------------------------------------------------------------

// ÉTAPE 12 — La somme de prix × quantite de toutes les lignes, avec reduce.
export const totalPanier = (panier) => {};

// ÉTAPE 13 — Un objet { categorie: nombre de produits }.
// Résultat attendu : { Fruits: 4, Légumes: 4, Poissons: 2, Céréales: 2 }
export const resumeParCategorie = (produits) => {};

// ÉTAPE 14 — Une COPIE triée par prix, "croissant" (par défaut) ou "decroissant".
export const trierParPrix = (produits, ordre = "croissant") => {};
