//interface et type 

//c'est quoi ?: interface Permet de décrire la structure d’un objet : ses propriétés, leurs types, et leurs méthodes.
// type

// Permet de créer un alias de type : objet, union, tableau, fonction, etc.

//Pourquoi ?: Pour typer des objets et sécuriser ton code Pour réutiliser des types dans plusieurs endroits Pour documenter la structure des données

//interface

interface Personne {
  nom: string;
  age: number;
}

type Personne1 = {
  nom: string;
  age: number;
};
