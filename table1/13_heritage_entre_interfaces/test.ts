//c'est quoi? : C’est quand une interface étend une autre interface avec le mot-clé extends. Cela signifie qu’elle hérite de toutes les propriétés de l’interface parente.

//pourquoi: pour réutiliser des définitions communes,  Pour éviter la duplication de code,  Pour modulariser les types complexes

//exemple
interface Adresse {
  ville: string;
  pays: string;
}

interface Personne {
  nom: string;
  age: number;
}

interface Client extends Personne, Adresse {//client herite des  attibuts des autres interfaces 
  numeroClient: string;
}

class Eleve implements Client {//la classe doit implementer tout ce qui est dans client 
  ville: string;
  pays: string;
  nom: string;
  age: number;
  numeroClient: string;

  public constructor(
    ville: string,
    pays: string,
    nom: string,
    age: number,
    numeroClient: string
  ) {
    this.ville = ville;
    this.pays = pays;
    this.nom = nom;
    this.age = age;
    this.numeroClient = numeroClient;
  }
}
