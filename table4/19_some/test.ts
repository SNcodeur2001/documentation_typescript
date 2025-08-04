//some 

//c'est quoi? : methode qui verifie dans un tableau si au moins un element respecte une condition donnée et retourne un booleen

//Pourquoi ?: Pour faire un test rapide sans devoir parcourir tout le tableau Pour améliorer la lisibilité du code (remplace souvent un for avec if) Pour réagir à une situation où la présence d’un seul cas suffit (ex : validation, erreurs…)

// comment?: tableau.some((fonctionde verification))

//exemple 

const tab:number[]=[45,6,9];

const resultat:boolean=tab.some(x=>x<10);

console.log(resultat);
