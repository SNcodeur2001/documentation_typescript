// constructor methode this

//c'est quoi ? 
//constructor : Le constructor est une méthode spéciale dans une classe qui est automatiquement appelée quand tu crées une nouvelle instance.

//Une méthode est une fonction définie dans une classe. Elle peut agir sur les propriétés de l’objet ou effectuer des actions.

//this est une référence à l’objet courant (l’instance de la classe). Il permet d’accéder aux attributs et méthodes de l’objet à l’intérieur de la classe.


//exemple 

//constructor :
class Personne {
  nom: string;
  age: number;

  constructor(nom: string, age: number) {
    this.nom = nom;
    this.age = age;
  }
}

//Une méthode:
class Personne1 {
  nom: string;

  constructor(nom: string) {
    this.nom = nom;
  }

  saluer(): void {//methode
    console.log(`Bonjour, je m'appelle ${this.nom}`);
  }
}

//this 
class Compte {
  solde: number;

  constructor(solde: number) {
    this.solde = solde;//this pour acceeder a un attribut
  }

  deposer(montant: number): void {
    this.solde += montant;
  }
}


