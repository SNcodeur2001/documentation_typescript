//interface et classe concrete 

//c'est quoi ? : Une interface définit ce qu’un objet ou une classe doit avoir, mais pas comment. Une classe concrète implémente une interface et fournit le code réel.
//pourquoi? : Séparation des responsabilités : l’interface définit le "quoi", la classe définit le "comment" : plusieurs classes peuvent implémenter la même interface
//exemple 

interface Vehicule {
  marque: string;
  demarrer(): void;
}


class Voiture implements Vehicule {
  marque: string;

  constructor(marque: string) {
    this.marque = marque;
  }

  demarrer(): void {
    console.log(`${this.marque} démarre `);
  }
}
