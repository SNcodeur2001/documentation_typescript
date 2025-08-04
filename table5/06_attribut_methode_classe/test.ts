// attribut et methode de classe 

//c'est quoi?: Les attributs sont les données ou propriétés que chaque objet créé à partir de la classe va contenir.Les attributs sont les données ou propriétés que chaque objet créé à partir de la classe va contenir.Les méthodes sont des fonctions définies dans la classe qui peuvent agir sur les attributs ou effectuer des actions.

//exemple 

//attribut
class Personne {
  nom: string;//attribut
  age: number;

  constructor(nom: string, age: number) {
    this.nom = nom;
    this.age = age;
  }
}


//methode
class Personne1 {
  nom: string;
  age: number;

  constructor(nom: string, age: number) {
    this.nom = nom;
    this.age = age;
  }

  saluer(): void {
    console.log(`Bonjour, je m'appelle ${this.nom} et j'ai ${this.age} ans.`);
  }
}
