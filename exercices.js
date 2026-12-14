// =====================================================================
//  Kin Marché — la logique du marché (SOLUTION)
// =====================================================================

// NIVEAU 1 — les bases du langage
export const formaterPrix = (prix) => `${prix} FC`;

export const estDisponible = (produit) => produit.stock > 0;

export const prixTotal = (prix, quantite) => {
  if (quantite <= 0) {
    return 0;
  }
  return prix * quantite;
};

export const appliquerRemise = (total) => {
  if (total >= 20000) {
    return total - total * 0.1;
  } else if (total >= 10000) {
    return total - total * 0.05;
  }
  return total;
};

export const compterDisponibles = (produits) => {
  let nombre = 0;
  for (const produit of produits) {
    if (estDisponible(produit)) {
      nombre = nombre + 1;
    }
  }
  return nombre;
};

export const trouverProduit = (produits, id) => {
  for (const produit of produits) {
    if (produit.id === id) {
      return produit;
    }
  }
  return null;
};

export const creerProduit = (nom, categorie, prix, unite, vendeur) => ({
  nom,
  categorie,
  prix,
  unite,
  vendeur,
  stock: 0,
});

// NIVEAU 2 — les méthodes de tableau
export const filtrerParCategorie = (produits, categorie) =>
  produits.filter((produit) => produit.categorie === categorie);

export const rechercher = (produits, texte) => {
  const recherche = texte.trim().toLowerCase();
  return produits.filter((produit) => produit.nom.toLowerCase().includes(recherche));
};

export const nomsDesProduits = (produits) => produits.map((produit) => produit.nom);

export const ajouterAuPanier = (panier, produit, quantite) => {
  if (!estDisponible(produit) || quantite <= 0) {
    return panier;
  }
  const ligneExistante = panier.find((ligne) => ligne.id === produit.id);
  if (ligneExistante) {
    return panier.map((ligne) =>
      ligne.id === produit.id ? { ...ligne, quantite: ligne.quantite + quantite } : ligne,
    );
  }
  return [...panier, { id: produit.id, nom: produit.nom, prix: produit.prix, quantite }];
};

// NIVEAU 3 — calculer et organiser
export const totalPanier = (panier) =>
  panier.reduce((somme, ligne) => somme + ligne.prix * ligne.quantite, 0);

export const resumeParCategorie = (produits) => {
  const resume = {};
  for (const produit of produits) {
    resume[produit.categorie] = (resume[produit.categorie] ?? 0) + 1;
  }
  return resume;
};

export const trierParPrix = (produits, ordre = "croissant") =>
  [...produits].sort((a, b) => (ordre === "croissant" ? a.prix - b.prix : b.prix - a.prix));
