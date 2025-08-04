//constructeur privée 

//c'est quoi?:Un constructeur privé est un constructeur qui ne peut pas être appelé depuis l’extérieur de la classe. Cela signifie que tu ne peux pas faire new MaClasse()

//pourquoi ? :  Pour empêcher la création directe d’objets Pour implémenter des modèles de conception comme le singleton  Pour forcer l’utilisation d’une méthode statique de création

//comment ?: on met private devant le constructeur 

//exemple: 

class Configuration {
  private static instance: Configuration;
  private constructor(public theme: string) {}

  static getInstance(): Configuration {
    if (!Configuration.instance) {
      Configuration.instance = new Configuration("clair");
    }
    return Configuration.instance;
  }
}

// Utilisation
const config1 = Configuration.getInstance();
const config2 = Configuration.getInstance();

//exemple 

// const MaClasse = new Configuration; //erreur 

console.log(config1 === config2); // ✅ true — même instance

