//reduce

//c'est quoi?: reduce() est une méthode JavaScript/TypeScript qui réduit un tableau à une seule valeur, en appliquant une fonction sur chaque élément, en partant de gauche à droite. Elle est idéale pour calculer une somme, fusionner des objets, ou créer une structure à partir de données éparpillées.

//pourquoi ? : Pour faire des calculs (somme, moyenne…) Pour combiner des éléments (ex : objets, chaînes) Pour créer un nouvel objet ou structure à partir d’un tableau  Pour éviter une boucle for trop verbeux

//comment :const resultat = tableau.reduce((accumulateur, element, index, array) => {
//   return nouvelleValeurAccumulateur;
// }, valeurInitiale);

//tableau
const tab: number[] = [1, 2, 3];

const produit: number = tab.reduce((acc, valeur) => acc * valeur, 1);

console.log(produit);

//texte
const message: string[] = ["Bonjour", "les", "amis"];

const text: string = message.reduce((acc, mot) => acc + " " + mot);

console.log(text);

//tableaux d'objets
type Eleve = { nom: string; age: number };

const eleves: Eleve[] = [
  { nom: "kassongo", age: 25 },
  { nom: "Ndiaye", age: 22 },
  { nom: "Diallo", age: 24 }
];

const total = eleves.reduce((acc, objet) => acc + objet.age, 0);

console.log(total); // 71


