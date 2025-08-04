//attr lecture seul 

//c'est quoi? : Un attribut en lecture seule est une propriété qui peut être initialisée (dans le constructeur ou directement), mais ne peut pas être modifiée par la suite. En TypeScript, on utilise le mot-clé readonly pour le déclarer.

//pourquoi? : Pour protéger des données sensibles ou constantes pour éviter les modifications accidentelles

// comment readonly var 

//exemple: 

class Utilisateur {
  readonly id: number;// en lecture seule 
  nom: string;

  constructor(id: number, nom: string) {
    this.id = id;
    this.nom = nom;
  }
}

const u = new Utilisateur(1, "Aminata");
u.nom = "Fatou";     // ✅ modifiable
// u.id = 2;   // pas modifiable   