//c'est quoi?: Un decorator factory est une fonction qui retourne une fonction décoratrice.

//pourquoi ?:  Pour rendre les décorateurs réutilisables et configurables pour injecter des paramètres dans le décorateur (ex: niveau de log, rôle, validation…)  Pour générer dynamiquement des comportements

//exemple :

function Logger(message: string) {
  return function (target: any, propertyKey: string) {
    console.log(`${message} → propriété : ${propertyKey}`);
  };
}
class Produit {
  @Logger("INFO")
  nom: string;
  @Logger("DEBUG")
  prix: number;
  public constructor(nom:string,prix:number){
    this.nom = nom;
        this.prix = prix;

  }
  
}
