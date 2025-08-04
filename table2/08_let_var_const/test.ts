//Portée : bloc ({}), plus sécurisée

//Hoisting : oui, mais non initialisée (zone morte)

//Redéclaration : interdite dans la même portée

let x:number= 10;
x = 20; //  possible
//let x = 20; //  erreur, redéclaration interdite

if (true) {
  let x = 30; //  nouvelle variable locale
  console.log(x); // 30
}
console.log(x); // 20

// console.log(y);
// let y; //  erreur, y n'est pas défini avant son utilisation



//var
//Portée : fonctionnelle, pas de bloc (if, for, etc.)

//Hoisting : remonte en haut de la fonction, mais sans valeur

//Redéclaration : possible ( peu sécurisé)


function demo():void {
  var x:number = 1;
  if (true) {
    var x:number = 2; // Remplace la variable existante !
    console.log(x); // 2
  }
  console.log(x); // 2
}

console.log(z);
var z; // z est undefined, pas d'erreur


//  const
//Portée : bloc ({}), plus sécurisée    
//Hoisting : oui, mais non initialisée (zone morte)
//Redéclaration : interdite dans la même portée

const nom:string = "Fatou";
//nom = "Ali"; //  Erreur : nom est une constante

const fruits:string[] = ["pomme", "banane"];
fruits.push("mangue"); //  possible, car le tableau est mutable
//fruits = ["orange"]; //  Erreur : fruits est une constante
//  Exemple avec objet
const utilisateur = {
    nom: "Fatou",
    age: 28
};
utilisateur.age = 29; //  possible, car l'objet est mutable
//utilisateur = { nom: "Ali" }; //  Erreur : utilisateur est une constante

