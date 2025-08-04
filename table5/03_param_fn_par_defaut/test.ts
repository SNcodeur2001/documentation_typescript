//param fn par defaut 

//c'est quoi? : donner des valeurs par defaut des parametres 
//pourquoi?: pour donner une valeur si on ne donne pas de parametre 
//exemple 
function saluer(nom: string = "inconnu") {
  console.log(`Bonjour, ${nom} !`);
}

saluer();           // Bonjour, inconnu !
saluer("Aminata");  

function creerUtilisateur(nom: string = "Anonyme", actif: boolean = true) {
  return { nom, actif };
}

creerUtilisateur(); // { nom: "Anonyme", actif: true }
