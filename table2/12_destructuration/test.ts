// la destructutration permet d'extraire des valeurs d'un objet ou d'un tableau et de les assigner à des variables distinctes.
// C'est une manière concise et lisible de travailler avec des données structurées.

const utilisateur = {
  nom: "Fatou",
  age: 25,
  ville: "Dakar",
};


// const { nom, age, ville } = utilisateur;

// console.log(nom);  // Affiche "Fatou"
// console.log(age);  // Affiche 25
// console.log(ville);  // Affiche "Dakar"

function afficherNom({ nom, age, ville }: typeof utilisateur): void {
  console.log("Nom :", nom);
  console.log("age :", age);
  console.log("ville :", ville);
}

afficherNom(utilisateur); // Affiche "age : 25"

const reponse = {
  data: {
    utilisateur: {
      nom: "Sow",
      prenom: {
        premier: "Aliou",
        second: "Ardo",
      },
    },
  },
};
function afficherUtilisateur({
  data: {
    utilisateur: {
      nom,
      prenom: { premier, second },
    },
  },
}: typeof reponse): void {
  console.log("Nom :", nom);
  console.log("Prénom 1 :", premier);
  console.log("Prénom 2 :", second);
}
const {
  data: {
    utilisateur: {
      nom,
      prenom: { premier, second },
    },
  },
} = reponse;
console.log(nom);
console.log(premier);
console.log(second);

const tableau = [1, 2, 3, 4, 5];
const [un, deux] = tableau;
console.log(un); // Affiche 1
console.log(deux); // Affiche 2

const tableau2 = [[1, 2], [3, 4]];
const [[a, b], [c, d]] = tableau2;
console.log(a); // Affiche 1
console.log(b); // Affiche 2
console.log(c); // Affiche 3
console.log(d); // Affiche 4


// console.log(reponse.data.utilisateur.nom); // Affiche "Samba"
