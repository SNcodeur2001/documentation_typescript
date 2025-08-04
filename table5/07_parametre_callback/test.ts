//parametres callback 

//c'est quoi ?  :Un callback est une fonction passée en paramètre à une autre fonction. Elle est appelée (exécutée) à un moment donné dans cette fonction, souvent après une opération ou en réponse à un événement

//pourquoi?: Pour personnaliser le comportement d’une fonction Pour réagir à des événements (clic, chargement, etc.)

//comment on passe la fonction en parametre pour pouvoir l'utiliser 

//exemple: 

function saluer(nom: string, callback: (message: string) => void): void {
  const message = `Bonjour, ${nom} !`;
  callback(message); // Appel de la fonction passée en paramètre
}

// Utilisation
saluer("Aminata", (msg) => {
  console.log(msg); // Bonjour, Aminata !
});

function traiterDonnees(data: number[], callback: (val: number) => number): number[] {
  return data.map(callback);
}

// Utilisation
const resultats = traiterDonnees([1, 2, 3], (x) => x * 2);
console.log(resultats); // [2, 4, 6]
