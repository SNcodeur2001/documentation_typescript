//extends function generiques 

//fonction generique c'est quoi ?: c'est une fonction qui peut prendre des types variables càd s'il prend un parametre de n'importe quel type il retourne ce meme type en gardant la securité du typage
// Le mot-clé extends sert à restreindre le type générique à un certain ensemble de types.

//pourquoi?:rendre le code plus propre


// Comment?
//exemple 

//le type que la fonction prendra comme parametre sera le type de retour 
function identite<T>(val: T): T {
  return val;
}

console.log(identite(1));

function traiter<T extends { nom: string }>(objet: T): string {
  return objet.nom;
}//ici prend n'importe quel objet mais qui contient la cle "nom";

console.log(traiter({nom:"hello"}));
