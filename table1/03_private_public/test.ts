//private public 

//c'est quoi? : c'est la gestion de la visibilité des attributds et des metthodes dans une classe 

//pourquoi ?: pour decider qui accède ou pas au attributs et methodes de la classe 

//comment ?: en ajoutant le mot cle private ou public 

//exemple: 

class CompteBancaire {
  public titulaire: string;
  private solde: number;

  constructor(titulaire: string, soldeInitial: number) {
    this.titulaire = titulaire;
    this.solde = soldeInitial;
  }

  public deposer(montant: number): void {
    this.solde += montant;
  }

  public afficherSolde(): void {
    console.log(`Solde de ${this.titulaire} : ${this.solde} FCFA`);
  }
}


const compte = new CompteBancaire("Aminata", 10000);

compte.titulaire = "Fatou";       // ✅ autorisé
compte.deposer(5000);             // ✅ autorisé
compte.afficherSolde();           // ✅ autorisé

// console.log(compte.solde);        //  Erreur : propriété privée
