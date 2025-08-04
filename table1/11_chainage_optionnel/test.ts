//c'est quoi ? :Le chaînage optionnel utilise l’opérateur ?. pour accéder à une propriété seulement si l’objet précédent n’est pas null ou undefined

//pourquoi ? : Évite les erreurs du type Cannot read property 'x' of undefined Rend le code plus propre et lisible  Utile quand les données sont dynamiques ou incertaines (ex: API, DOM, formulaires) Permet de tester l’existence d’une méthode ou propriété sans crash

//comment ? : obj?.prop,arr?.[index], obj?.fonction(), obj?.[clé]

//exemple : 

const utilisateur = {
  profil: {
    adresse: {
      ville: "Dakar"
    }
  }
};

console.log(utilisateur.profil?.adresse?.ville); // "Dakar"

const utilisateur1 = {
  direBonjour: () => console.log("Salut !")
};

utilisateur1.direBonjour?.(); //  "Salut !"
// utilisateur1.saluer?.();      // erreur
