//Fonction generique 

//c'est quoi ? : Une fonction générique est une fonction qui peut travailler avec plusieurs types différents, tout en gardant la sécurité du typage.

//pourquoi?: Pour réutiliser la même logique avec différents types ,Pour éviter les erreurs de typage, Pour documenter clairement l’intention de la fonction Pour bénéficier de l’autocomplétion et du typage intelligent.

//exemple 


function identite<T>(valeur: T): T {
  return valeur;
}

const a = identite("hello"); // T = string
const b = identite(42);      // T = number

function premierElement<T>(tableau: T[]): T {
  return tableau[0];
}

const nom = premierElement(["Ali", "Fatou"]); // T = string
const nombre = premierElement([1, 2, 3]);      // T = number
