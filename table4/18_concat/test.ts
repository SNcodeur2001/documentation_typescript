//Concat

//c'est quoi? : la fonction concat permet de regrouper en un deux tableaux ou deux chaines de caractères

//Pourquoi? :Pour fusionner des données provenant de sources différentes Pour éviter les boucles manuelles de fusion Pour écrire du code plus clair et expressif

//Comment?: tableau.concat(tableau2);

//exemple 

const fruits:string[] = ["pomme", "banane"];
const legumes:string[] = ["carotte", "tomate"];

const panier:string[] = fruits.concat(legumes);
console.log(panier); // ["pomme", "banane", "carotte", "tomate"]



const salutation:string = "Bonjour";
const nom:string = "Alice";

const message = salutation.concat(" ", nom);
console.log(message); // "Bonjour Alice"
