//every 
//c'est quoi ? : c'est une méthode qui permet de vérifier si tous les éléments d'un tableau respectent une condition donnée.retourne un booléen

//pourquoi ? verification tester que tous les element de mon tableau respectent une condition, utile pour valider des données, filtrer des tableaux, ou vérifier des critères spécifiques

//comment ?: on ecrit le tableau "." la cle every suivi de la fonction qui verifie la condition a respecter pour chaque element du tableau
// exemple

const nombres: number[] = [2, 4, 6, 8, 10];
const tousPairs = nombres.every((nombre) => nombre % 2 === 0);
console.log(tousPairs); 