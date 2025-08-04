//decorateur de propriété
//   Un décorateur est une fonction spéciale que tu ajoutes avec un @ devant une classe, une méthode, une propriété, ou un paramètre.
        // C’est comme poser une étiquette ou un filtre magique ✨ sur quelque chose pour lui ajouter du comportement ou le modifier automatiquement.

function ProprieteLogger(target: any, propertyKey: string) {
  console.log("Propriété trouvée :", propertyKey);
}

class Chien {
  @ProprieteLogger
  race: string;
  constructor(race: string) {
    this.race = race;
  }
}