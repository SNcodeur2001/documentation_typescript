//reduce_left et reduce_right 

//c'est quoi?: reduce() et reduceRight() sont deux méthodes puissantes pour réduire un tableau en une seule valeur, mais en parcourant dans des directions différentes.Les deux prennent une fonction de rappel avec un accumulateur et un élément courant, et retournent une seule valeur après le passage sur tous les éléments.

//pourquoi?: pour rassembler le resulat apres un calcul de tous les elements du tableau 

// Comment?:tableau.reduceRight((acc,element)=>acc+element,valeurdebutacc)

//reduce 
const tableau:number[] = [1, 2, 3, 4];

const resultat = tableau.reduceRight((acc, element) => acc + element, 0);

console.log(resultat); // 10


//reduceRight 
//lit de la droite vers la gauche et fait l'accumulation
const text:string[] =["devs","les","Hello"];
const normal:string = text.reduceRight((acc,valeur)=>acc+" "+valeur);
console.log(normal);
 