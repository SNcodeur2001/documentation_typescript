// Pourquoi utiliser des paramètres variables (...args)
// Pour accepter un nombre d’arguments flexible
// Tu ne sais pas combien de valeurs ton utilisateur va te passer ? Grâce à ça, ta fonction s'adapte à tous les cas.

function additionner(...nombres: number[]): number {
  return nombres.reduce((acc: number, val: number) => acc * val, 1);
}

additionner(1, 2);            // 3
additionner(4, 5, 6, 7);      // 22
additionner();                // 0

console.log(additionner(1, 2, 3, 4, 5)); // Affiche 15
