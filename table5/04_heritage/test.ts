//herirage 

// c'est quoi?: L’héritage permet à une classe ou une interface de reprendre les propriétés et méthodes d’une autre.
//pourquoi ?: Pour réutiliser du code (éviter la duplication)  Pour organiser les objets en hiérarchie pour étendre des fonctionnalités existantes

// Comment?: utiliser extends   

//exemple :

class Animal {
  nom: string;

  constructor(nom: string) {
    this.nom = nom;
  }

  parler() {
    console.log(`${this.nom} fait un bruit.`);
  }
}

class Chien extends Animal {
  aboyer() {
    console.log(`${this.nom} aboie.`);
  }
}

const rex = new Chien("Rex");
rex.parler(); // Rex fait un bruit.
rex.aboyer(); // Rex aboie.


//in terface 
interface Personne {
  nom: string;
}

interface Employe extends Personne {
  poste: string;
}

const e: Employe = {
  nom: "Aminata",
  poste: "Développeuse"
};


//par type (intersection)
type Identite = {
  nom: string;
};

type Profil = Identite & {
  age: number;
};

const p: Profil = {
  nom: "Ali",
  age: 30
};
