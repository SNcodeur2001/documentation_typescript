 /*C’est quoi un décorateur de classe ?

 Un décorateur de classe est une fonction spéciale qui s’exécute au moment de la déclaration de la classe. Elle reçoit la classe en paramètre et peut :

     l’étendre,

     la modifier,

      ou l'enrichir avec de nouvelles propriétés ou méthodes.

 C’est une manière de personnaliser le comportement des classes en TypeScript.

 Pour activer les décorateurs, tu dois modifier ton tsconfig.json
        en ajoutant `"experimentalDecorators": true` dans la section `compilerOptions`.

        Un décorateur est une fonction spéciale que tu ajoutes avec un @ devant une classe, une méthode, une propriété, ou un paramètre.
        C’est comme poser une étiquette ou un filtre magique ✨ sur quelque chose pour lui ajouter du comportement ou le modifier automatiquement.



*/
//decorateur de classe

function LogClasse(constructor: { name: string }) {
  console.log("Classe détectée :", constructor.name);
}

@LogClasse
class Utilisateur {
  constructor(public name: string) {}
}




