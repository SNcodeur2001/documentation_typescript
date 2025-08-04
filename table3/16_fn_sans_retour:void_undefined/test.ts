//fn sans retour 

//c'est quoi : fonction qui ne retourne rien ou undefined 
//pourquoi ?: pour ne rien afficher (void) ou retourner un undefined 
// comment?: function():type de retourne 
//exemple:

function saluer(nom: string): void {
  console.log(`Bonjour, ${nom}`);
}

function rienFaire(): undefined {
  return undefined;
}