//c'est quoi? :  Interface

// Une interface définit la forme d’un objet ou d’une classe : les propriétés et les méthodes qu’elle doit avoir, sans implémentation.

// Classe abstraite  Une classe abstraite est une classe qui peut contenir, des méthodes abstraites (sans corps), des méthodes concrètes (avec implémentation), des propriétés

// pourquoi?: 

//interface
// Pour la flexibilité : une classe peut implémenter plusieurs interfaces Pour la séparation des responsabilités our la documentation du comportement attendu.

//classe abstraite: 

// Pour factoriser du code commun

// Pour imposer une structure tout en fournissant une base

// Pour éviter la duplication dans les classes dérivées

//interface
interface Animal {
  nom: string;
  parler(): void;
}


//classe abstraite 

abstract class Animal1 {
  constructor(public nom: string) {}

  abstract parler(): void;

  dormir(): void {
    console.log(`${this.nom} dort...`);
  }
}


//interface +classe 

interface Volant {
  voler(): void;
}

class Oiseau implements Volant {
  voler(): void {
    console.log("L'oiseau vole 🐦");
  }
}

//classe abstaite + classe contrete

abstract class Animal2 {
  constructor(public nom: string) {}

  abstract parler(): void;

  manger(): void {
    console.log(`${this.nom} mange 🍽️`);
  }
}

class Chien extends Animal2 {
  parler(): void {
    console.log(`${this.nom} aboie 🐶`);
  }
}



