//tableau en lecture seule 

//c'est quoi?: Un tableau en lecture seule est un tableau que tu peux lire, mais pas modifier. Tu peux accéder aux éléments, mais tu ne peux pas ajouter, supprimer ou changer quoi que ce soit.

//pourquoi?: Pour protéger des données sensibles ou constantes Pour éviter les erreurs involontaires (ex : push, pop, etc.)

//comment ? : tableau:readonly type[]

//exemple :

const jours: readonly string[] = ["lundi", "mardi", "mercredi"];

//avec readonlyarray 

const nombres: ReadonlyArray<number> = [1, 2, 3];


//dans une fonction 

function afficher(jours: readonly string[]) {
  jours.forEach(j => console.log(j));
  // jours.push("dimanche"); ❌ Erreur
}
