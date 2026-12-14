// =====================================================================
//  Vérificateur du J2 — ne pas modifier.   node verifier.js
// =====================================================================
import { produits } from "./donnees/produits.js";
import * as f from "./exercices.js";

const copie = (v) => JSON.parse(JSON.stringify(v));
const egal = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const p = (id) => produits.find((x) => x.id === id);
let reussis = 0, total = 0;
const niveaux = { 1: [0, 0], 2: [0, 0], 3: [0, 0] };

function test(niveau, nom, calcul, attendu, verifSupp) {
  total++; niveaux[niveau][1]++;
  let obtenu, ok = false, remarque = "";
  try {
    obtenu = calcul();
    ok = egal(obtenu, attendu);
    if (ok && verifSupp) { remarque = verifSupp(); ok = !remarque; }
  } catch (e) { obtenu = `ERREUR : ${e.message}`; }
  if (ok) { reussis++; niveaux[niveau][0]++; console.log(`  ✅ ${nom}`); }
  else {
    console.log(`  ❌ ${nom}`);
    console.log(`      attendu : ${JSON.stringify(attendu)}`);
    console.log(`      obtenu  : ${obtenu === undefined ? "undefined (oubli du return ?)" : JSON.stringify(obtenu)}`);
    if (remarque) console.log(`      ${remarque}`);
  }
}
const sansMethodes = (fn) => () => (/\.(filter|map|find|reduce|forEach)\(/.test(fn.toString()) ? "Niveau 1 : écrire cette fonction avec une boucle for…of, sans méthode de tableau." : "");

console.log("\nNiveau 1 — les bases du langage");
test(1, "formaterPrix(2500)", () => f.formaterPrix(2500), "2500 FC");
test(1, "estDisponible(Mangues)", () => f.estDisponible(p(1)), true);
test(1, "estDisponible(Ananas, stock 0)", () => f.estDisponible(p(4)), false);
test(1, "prixTotal(2500, 4)", () => f.prixTotal(2500, 4), 10000);
test(1, "prixTotal(2500, 0)", () => f.prixTotal(2500, 0), 0);
test(1, "prixTotal(2500, -3)", () => f.prixTotal(2500, -3), 0);
test(1, "appliquerRemise(25000)", () => f.appliquerRemise(25000), 22500);
test(1, "appliquerRemise(12000)", () => f.appliquerRemise(12000), 11400);
test(1, "appliquerRemise(8000)", () => f.appliquerRemise(8000), 8000);
test(1, "compterDisponibles(produits)", () => f.compterDisponibles(produits), 10, sansMethodes(f.compterDisponibles));
test(1, "trouverProduit(produits, 9).nom", () => f.trouverProduit(produits, 9)?.nom, "Chinchards", sansMethodes(f.trouverProduit));
test(1, "trouverProduit(produits, 99)", () => f.trouverProduit(produits, 99), null);
test(1, "creerProduit(…)", () => f.creerProduit("Gombo", "Légumes", 1000, "le tas", "Maman Nsona"),
  { nom: "Gombo", categorie: "Légumes", prix: 1000, unite: "le tas", vendeur: "Maman Nsona", stock: 0 });

console.log("\nNiveau 2 — les méthodes de tableau");
test(2, "filtrerParCategorie(produits, \"Poissons\")", () => f.filtrerParCategorie(produits, "Poissons")?.map((x) => x.nom), ["Chinchards", "Poisson salé"]);
test(2, "rechercher(produits, \"  MAN\")", () => f.rechercher(produits, "  MAN")?.map((x) => x.nom), ["Mangues", "Feuilles de manioc", "Farine de manioc"]);
test(2, "nomsDesProduits(produits).length", () => f.nomsDesProduits(produits)?.length, 12);
test(2, "ajouterAuPanier : 2 Mangues, 1 Chinchards, 1 Mangues, 5 Ananas", () => {
  let panier = [];
  const vide = panier;
  panier = f.ajouterAuPanier(panier, p(1), 2);
  if (vide.length !== 0) throw new Error("le panier reçu a été modifié (push ?) : il faut renvoyer un nouveau tableau");
  const avant = copie(panier);
  const apres = f.ajouterAuPanier(panier, p(9), 1);
  if (!egal(panier, avant)) throw new Error("le panier reçu a été modifié : il faut renvoyer un nouveau tableau");
  panier = f.ajouterAuPanier(apres, p(1), 1);
  panier = f.ajouterAuPanier(panier, p(4), 5);
  return panier;
}, [{ id: 1, nom: "Mangues", prix: 2500, quantite: 3 }, { id: 9, nom: "Chinchards", prix: 8000, quantite: 1 }]);

console.log("\nNiveau 3 — calculer et organiser");
const panierTest = [{ id: 1, nom: "Mangues", prix: 2500, quantite: 3 }, { id: 9, nom: "Chinchards", prix: 8000, quantite: 1 }];
test(3, "totalPanier(panier de l'étape 11)", () => f.totalPanier(panierTest), 15500);
test(3, "appliquerRemise(totalPanier(…))", () => f.appliquerRemise(f.totalPanier(panierTest)), 14725);
test(3, "resumeParCategorie(produits)", () => f.resumeParCategorie(produits), { Fruits: 4, Légumes: 4, Poissons: 2, Céréales: 2 });
test(3, "trierParPrix(produits) : les 3 premiers", () => {
  const avant = produits.map((x) => x.id);
  const tri = f.trierParPrix(produits);
  if (!egal(produits.map((x) => x.id), avant)) throw new Error("le tableau d'origine a été modifié : trier une copie");
  return tri.slice(0, 3).map((x) => x.nom);
}, ["Piment", "Feuilles de manioc", "Avocats"]);
test(3, "trierParPrix(produits, \"decroissant\")[0]", () => f.trierParPrix(produits, "decroissant")[0]?.nom, "Chinchards");

console.log(`\nRésultat : ${reussis} / ${total} vérifications réussies`);
for (const n of [1, 2, 3]) console.log(`  Niveau ${n} : ${niveaux[n][0]} / ${niveaux[n][1]}`);
console.log("");
