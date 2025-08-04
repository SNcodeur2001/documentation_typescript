//intersection de type 

//c'est quoi ? : faire une combinaison de deux types 

//pourquoi? : pour eviter la repetition et utiliser les types deja present 

//comment type= type1 & type2

//exemple :

type Identite = {
  nom: string;
  prenom: string;
};

type Coordonnees = {
  email: string;
  telephone: string;
};

type Utilisateur = Identite & Coordonnees;

const user: Utilisateur = {
  nom: "Diallo",
  prenom: "Aminata",
  email: "aminata@example.com",
  telephone: "77 123 4567"
};
