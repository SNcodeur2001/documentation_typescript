//number 

//c'est quoi?: c'est un type utiliser pour representer toutes les valeurss numeriques 

//pourquoi l'utiliser?: Pour définir des variables numériques avec sécurité Pour éviter les erreurs comme additionner une chaîne et un nombre par accident

//comment?: const nom:number = 23

//exemple:

let age: number = 25;
let pi: number = 3.14159;


function addition(a: number, b: number): number {
  return a + b;
}

console.log(addition(2, 3)); // 5

type Produit = {
  nom: string;
  prix: number;
};

const stylo: Produit = {
  nom: "Stylo bleu",
  prix: 2.5
};


//NaN est de type number aussi 
const x: number = NaN;
console.log(typeof x); 