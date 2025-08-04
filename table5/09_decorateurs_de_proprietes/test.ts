// decorateur de proprietes 

//c'est quoi ? : Un décorateur de propriété est une fonction spéciale qui est attachée à une propriété d’une classe pour intercepter, modifier ou annoter son comportement.

//pourquoi? :Pour ajouter des métadonnées à une propriété pour automatiser des comportements (validation, transformation, journalisation…) Un décorateur de propriété reçoit :  target : le prototype de la classe propertyKey : le nom de la propriété décorée

//comment? : activer dans le tsconfig: 
// {
//   "experimentalDecorators": true
// }

//exemple: 

function logPropriete(target: any, propertyKey: string) {
  console.log(`Propriété décorée : ${propertyKey}`);
}


class Utilisateur {
  @logPropriete
  nom: string = "Aminata";
}