//indexof  est une fonction qui permet de trouver la position d'un élément dans un tableau ou une chaîne de caractères. recupere la position l'element et puvoir l'utiliser ailleurs 
//elle est sensible à la casse et retourne le premier index de l'élément trouvé
//elle ne fonctionne pas directememnt sur les objets, mais on peut l'utiliser sur les tableaux et les chaînes de caractères
// exemple 

const fruits = ['pomme', 'banane', 'cerise', 'orange'];
const position = fruits.indexOf('cerise');
console.log(position); // Affiche 2, car 'cerise' est à l' index 2
 
// Si l'élément n'est pas trouvé, indexOf retourne -1

//on peut aussi l'utiliser sur des chaînes de caractères
const phrase = "Bonjour, comment ça va ?";
const position2 = phrase.indexOf("comment");
console.log(position2); // Affiche 9, car 'comment' commence à l' index 9