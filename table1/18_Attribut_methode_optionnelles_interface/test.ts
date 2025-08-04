//c'est quoi ? En TypeScript, tu peux marquer une propriété ou une méthode comme optionnelle dans une interface en ajoutant un point d’interrogation ? après son nom.

//pourquoi? : flexible:Permet de décrire des objets partiels ou évolutifs, TypeScript vérifie si l’attribut est présent avant usage, Une même interface peut s’adapter à plusieurs cas

//exemple 

interface Utilisateur {
  nom: string;
  age?: number; // attribut optionnel
  saluer?: () => void; // méthode optionnelle
}


const user1: Utilisateur = {
  nom: "Aminata"
};

const user2: Utilisateur = {
  nom: "Fatou",
  age: 28,
  saluer: () => console.log("Bonjour !")
};


function afficherSalutation(user: Utilisateur) {
  if (user.saluer) {
    user.saluer(); //  Appel sécurisé
  } else {
    console.log("Pas de salutation disponible.");
  }
}
