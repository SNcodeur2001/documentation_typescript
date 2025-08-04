//  Propriétés d'index (signature) permettent de définir des types pour les clés et les valeurs d'un objet.
type produit = { [cle: string]: number };

let panier: produit = {
  pomme: 3,
  banane: 5,
  mangue: 2
};

console.log(panier.pomme); // Affiche 3

// Une index signature te permet de dire :
// "Je ne sais pas exactement quelles seront les clés de mon objet, mais elles auront tel type, et leurs valeurs auront tel autre type."
