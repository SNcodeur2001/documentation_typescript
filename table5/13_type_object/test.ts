//type object 

//c'est quoi? : Le type object représente tout ce qui n’est pas un type primitif.

//pourquoi?: Pour accepter n’importe quelle structure non primitivePour éviter les types primitifs quand tu veux manipuler des objets

//exemple:

function afficher(obj: object): void {
  console.log(obj);
}

afficher({ nom: "Ali" });     // ✅
afficher([1, 2, 3]);          // ✅
// afficher("texte");            // ❌ Erreur


let data: object;

data = { id: 1 };             // ✅
data = [1, 2, 3];             // ✅
// data = "bonjour";             // ❌ Erreur

//on peut pas accede au propietes directement :

function afficherNom(obj: object) {
  // console.log(obj.nom); ❌ Erreur : TypeScript ne sait pas si `nom` existe
}


