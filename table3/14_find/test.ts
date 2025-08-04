//find

//c'est quoi ?: permet de trouveer un element dans un tableau typescript en respectant un une condition il renvoie le premier element qui respecte cette conditon.

//pourquoi? : eviter les boucles manuel ,simplifier le code chercher un element 

//comment?: array.find(callback);

//exemple:


//tableau
const nombres = [1, 3, 5, 8, 10];
const pair = nombres.find(n => n % 2 === 0);
console.log(pair);//retourne 8 

const noms = ["Ali", "Fatou", "Ibrahima"];
const resultat = noms.find(nom => nom.startsWith("F"));
console.log(resultat); // "Fatou"


//objet

const utilisateurs = [
  { id: 1, nom: "Ali" },
  { id: 2, nom: "Fatou" },
  { id: 3, nom: "Ibrahima" }
];

const user = utilisateurs.find(u => u.id === 2);
console.log(user); // { id: 2, nom: "Fatou" }

