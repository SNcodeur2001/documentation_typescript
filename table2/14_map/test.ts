//La fonction map est un fonction qui permet de transformer chaque élément d'un tableau en appliquant une fonction à chacun d'eux.

// pourquoi l'utiliser ? : Pour transformer les données sans modifier le tableau original Pour créer des tableaux filtrés ou enrichis (ex : extraire des noms, ajouter des propriétés) Pour éviter les boucles for répétitives et rendre ton code plus lisible

const nombres:number[] = [1, 2, 3, 4, 5];

const nombresMultipliés:number[] = nombres.map((nombre:number) => nombre * 2);
console.log(nombresMultipliés); // [2, 4, 6, 8, 10]


const utilisateurs:Array<{nom:string, age:number}> = [
    {nom:"Ndiaye",age:24},
    {nom:"Sarr",age:30},
    {nom:"Diop",age:28}
]

const nomsUtilisateurs = utilisateurs.map((utilisateur)=>utilisateur.age);
console.log(nomsUtilisateurs); // [24, 30, 28]

const produits = ["stylo","cahier"];

const stock:Array<{id:number, nom:string}> = produits.map((valeur:string, index:number) => ({id:index+1, nom:valeur}));

console.log(stock); // [{id: 1, nom: "stylo"}, {id: 2, nom: "cahier"}]