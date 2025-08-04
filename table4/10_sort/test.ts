//sort 

//c'est quoi?:c'est une methode qui permet de trier un tableau par ordre par defaut on peut aussi faire d'autres type de tri elle modifie le tableau d'origine 

//pourquoi? : pour pouvoir avoir plus de lisibilité pour voir les valeurs dans un tableau 

//comment? : array.sort(); ou ajouter la methode a l'interieur des ()

//exemple

const tab:string[]= ["alassane","mapathé","bamba"];
const tri:string[] = tab.sort();

// console.log(tri);

//tri avec compariason


const tab1:number[]= [2,1,3];

const tri_modif:number[]=tab1.sort((a,b)=>a-b);

console.log(tri_modif);


