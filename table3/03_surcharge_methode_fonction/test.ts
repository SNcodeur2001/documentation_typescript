//surcharge methode et fonction 

//c'est quoi?: La surcharge consiste à déclarer plusieurs versions d’une fonction avec des signatures différentes, mais une seule implémentation. TypeScript utilise ces signatures pour vérifier les types à la compilation, mais n’exécute qu’une seule version de la fonction. utile si le fonction peut s'xecuter de plusieurs manière 

//Pourquoi?: Pour accepter différents types d’arguments (ex : string ou number) Pour gérer des cas d’usage variés avec une seule fonction Pour améliorer l’autocomplétion et la documentation dans l’éditeur Pour éviter la duplication de code

// Comment?: on declare les fonctions avec les types de parametres et types de retour autant declarations que de variante de la fonction que l'on veut implementer 

//exemple

function combiner(a:string,b:string):string;
function combiner(a:number,b:number):number;
function combiner(a:any,b:any):any{
    return a + b;
}

console.log(combiner("bam","ba"));
console.log(combiner(2,4));

type Utilisateur = {nom:string};
type Eleve = {nom:string,prenom:string}

function direNom(utilisateur: Utilisateur): string;
function direNom(eleve: Eleve): string;
function direNom(personne: Utilisateur | Eleve): string {
  if ("prenom" in personne) {
    return `Nom: ${personne.nom}, Prénom: ${personne.prenom}`;
  } else {
    return `Nom: ${personne.nom}`;
  }
}

console.log(direNom({nom:"alassane"}));
console.log(direNom({nom:"alassane",prenom:"Diallo"}));






