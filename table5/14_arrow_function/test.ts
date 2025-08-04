//arrow functions 

//c'est quoi ? :Une arrow function est une manière concise d’écrire une fonction en JavaScript ou TypeScript. Elle utilise la syntaxe => au lieu du mot-clé function

//pourquoi?: pour rendre le code plus concis

//exemple



//sans parametres 
const direBonjour = ():void => {
  console.log("Bonjour !");
};


//un seul parametre
// const doubler = x => x * 2;


//plusieurs parametres 

const additionner = (h:number, o:number):number=> h + o;


//avec corps 
const calculer = (u:number, l:number):number => {
  const somme = u + l;
  return somme * 2;
};
