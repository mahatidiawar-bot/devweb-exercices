// b03/catalogue.mjs — le catalogue de la boutique Sugu Fanga
//Creer catalogue.mjs avec 6 PRODUITS
export const produits = [
    { id: 1, nom: 'Riz brisé 25 kg', prix: 17500, stock: 12, categorie: 'Céréales' },
    { id: 2, nom: 'Mil 1 kg', prix: 500, stock: 80, categorie: 'Céréales' },
    { id: 3, nom: "Huile d'arachide 5 L", prix: 6500, stock: 0, categorie: 'Épicerie' },
    { id: 4, nom: 'Sucre 1 kg', prix: 900, stock: 45, categorie: 'Épicerie' }, 
    { id: 5, nom: 'Thé vert 250 g', prix: 1250, stock: 30, categorie: 'Épicerie' }, 
    { id: 6, nom: 'Savon Koulikoro', prix: 250, stock: 0, categorie: 'Hygiène' }, 
];

//1-Affichage de la liste des produits
export const nomsProduits = (liste) => liste.map((p) => p.nom);

//2.Afficher des produit en rupture de stock
export const produitsEnRupture = (liste) => liste.filter((p) => p.stock === 0);

//3-Trouver les produits avec les mots-clés
export const trouverProduit = (liste, motCle) =>
  liste.find((p) => p.nom.toLowerCase().includes(motCle.toLowerCase()));

//4-Calculer la valeur totale des produits en stock
export const valeurStock = (liste) =>
  liste.reduce((total, p) => total + p.prix * p.stock, 0);

//5-Afficher les produits par catégorie
export const produitsParCategorie = (liste, categorie) =>
  liste.filter((p) => p.categorie === categorie);