//type retour fonction 

//c'est quoi ?: C’est le type de la valeur que la fonction retourne avec return.

// pourquoi: pour bien typer le code eviter les erreur ? imposer un type de retour bien defini.

//comment fonction():type de retour 

//exemple: 

//number
function doubler(x: number): number {
  return x * 2;
}

//string 
function saluer(nom: string): string {
  return `Bonjour, ${nom}`;
}

// void 

function afficherMessage(msg: string): void {
  console.log(msg);
}






