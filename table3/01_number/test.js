//number 
//c'est quoi?: c'est un type utiliser pour representer toutes les valeurss numeriques 
//pourquoi l'utiliser?: Pour définir des variables numériques avec sécurité Pour éviter les erreurs comme additionner une chaîne et un nombre par accident
//comment?: const nom:number = 23
//exemple:
var age = 25;
var pi = 3.14159;
function addition(a, b) {
    return a + b;
}
console.log(addition(2, 3)); // 5
var stylo = {
    nom: "Stylo bleu",
    prix: 2.5
};
//NaN est de type number aussi 
var x = NaN;
console.log(typeof x);
