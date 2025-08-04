//c'est quoi ? : des fonctions spéciaux qui permettent d'acceder et de modifier les attribut d'un classe privés 

// pourquoi :Encapsulation : protège les données internes de la classe Validation : permet de contrôler les valeurs avant modification

class Personne {
  private _nom: string;
  private _age: number;

  constructor(nom: string, age: number) {
    this._nom = nom;
    this._age = age;
  }

  // Getter pour le nom
  get nom(): string {
    return this._nom;
  }

  // Setter pour le nom
  set nom(nouveauNom: string) {
    this._nom = nouveauNom;
  }

  // Getter pour l'âge
  get age(): number {
    return this._age;
  }

  // Setter pour l'âge
  set age(nouvelAge: number) {
    this._age = nouvelAge;
  }
}


const p = new Personne("Ali", 25);

console.log(p.nom); // "Ali"
console.log(p.age); // 25

p.nom = "Moussa";
p.age = 30;

console.log(p.nom); // "Moussa"
console.log(p.age); // 30
