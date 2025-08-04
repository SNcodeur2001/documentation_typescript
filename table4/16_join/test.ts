//join

//c'est quoi remplace un tableau en chaine de caractère avec le separateur qu'on choisi 

//pourquoi ? :pour afficher le tableau sous forme de texte en evitant d'utiliser un boucle et de la concatenation 

//comment?: array.join(separateur);

//exemple

const phrase:string[]=["Bonjour","les","devs"];

const resultat:string = phrase.join(" ");
console.log(resultat);
