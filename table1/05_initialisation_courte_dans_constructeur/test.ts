//c'est quoi : 

// L’initialisation courte dans le constructeur est une syntaxe TypeScript qui permet de déclarer et initialiser des propriétés directement dans la signature du constructeur, sans avoir à les définir séparément dans la classe.

//pourquoi?: Libilité : le code est plus concis et plus clair Moins de répétition : pas besoin de déclarer les propriétés séparément Performance : évite une double affectation comme en JavaScript classique

//exemple 

//ts classique 
class Produit {
  public nom: string;
  public prix: number;

  constructor(nom: string, prix: number) {
    this.nom = nom;
    this.prix = prix;
  }
}


//initialisation courte 

class Produits {
  constructor(
    public nom: string,
    public prix: number
  ) {}
}


