import {
  produits,
  nomsProduits,
  produitsEnRupture,
  trouverProduit,
  valeurStock,
  produitsParCategorie,
} from "./catalogue.mjs";

// 1. Les noms de tous les produits
console.log("Noms :", nomsProduits(produits));

// 2. Les noms des produits en rupture
console.log("En rupture :", nomsProduits(produitsEnRupture(produits)));

// 3. Le produit trouvé avec le mot-clé 'savon'
console.log("Produit trouvé :", trouverProduit(produits, "savon"));

// 4. Le résultat de la recherche du mot-clé 'lait'
console.log("Recherche inconnue :", trouverProduit(produits, "lait"));

// 5. La valeur du stock, suivie de FCFA
console.log("Valeur du stock :", valeurStock(produits), "FCFA");

// 6. (bonus) Les noms des produits de la catégorie 'Épicerie'
console.log("Épicerie :", nomsProduits(produitsParCategorie(produits, "Épicerie")));