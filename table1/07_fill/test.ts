//c'est quoi ? : La méthode .fill() est une fonction intégrée aux tableaux (Array) en JavaScript et TypeScript. Elle permet de remplir un tableau avec une valeur spécifique, sur tout ou partie de ses éléments.Elle modifie le tableau en place et retourne le tableau modifié.

// pourquoi? : Pour initialiser rapidement un tableau avec des valeurs par défaut Pour éviter les boucles manuelles (for, while) inutiles

// comment?: array.fill(valeur, début?, fin?)

//exemple:
const tableau = new Array(5).fill(0); // [0, 0, 0, 0, 0]


const notes = [1, 2, 3, 4, 5];
notes.fill(0, 2, 4); // [1, 2, 0, 0, 5]
