//  Types primitifs (de base)

let nom: string = "Fatou";           // texte
let age: number = 28;                // nombre
let actif: boolean = true;           // vrai ou faux
let rien: null = null;               // valeur vide
let inconnu: undefined = undefined;  // variable non définie

//  Type personnalisé avec 'type' (alias)
type Email = string;
let contact: Email = "exemple@domaine.com";

//  Type personnalisé avec 'interface'
interface Utilisateur {
  nom: string;
  age: number;
  email?: Email; // le ? rend la propriété optionnelle
}

let user: Utilisateur = {
  nom: "Fatou",
  age: 28
};


//  Type personnalisé avec 'Record'
type Produit = Record<string, number>;
//Record permet de creer un type d'objet ou on peut definir les types des clés et des valeurs
let panier: Produit = {
  pomme: 3,
  banane: 5,
  mangue: 2
};

// Type personnalisé avec union de types
type Status = "actif" | "inactif" | "suspendu";

let compteStatus: Status = "actif";

//  Exemple avec Record + union
type RolesParPersonne = Record<string, "admin" | "editor" | "viewer">;

let roles: RolesParPersonne = {
  Ali: "admin",
  Fatou: "editor",
  Samba: "viewer"
};

console.log(roles.Ali); // Affiche "admin"

