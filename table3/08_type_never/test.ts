//type never 

//c'est quoi? : fonction qui permet de dire que la fonction ne retourna jamais de valeur

//pourquoi ? : proteger le code des cas impossibles, dire qu'une fonction ne retourne jamais rien forcer a gerer tous les cas 

// comment?:

function erreur(message: string): never {
  throw new Error(message);
}

try {
  erreur("khamo touss si typescipt!!!");
} catch (e:any) {
  console.error("Erreur attrapée :", e.message);
}


// type Statut = "ok" | "ko";

// function traiterStatut(s: Statut) {
//   switch (s) {
//     case "ok":
//       console.log("Tout va bien");
//       break;
//     case "ko":
//       console.log("Erreur détectée");
//       break;
//     default:
//       const impossible: never = s // ❌ TypeScript te dira si un cas est oublié
//   }
// }

// traiterStatut("ok");