//LastIndexOf
//c'est quoi ? : c'est une methode qui permet de trouver la position de la dernière occurrence d'un élément dans un tableau

//pourquoi ? : pour trouver la position de la dernière occurrence d'un élément dans un tableau, de manière plus simple permet de trouver la positon ou une valeur est venu pour la dernière fois dans le tableau,utilse pour gerer des doublons des données non uniques, en analyse de texte traitement de tableaux

//comment ?: on ecrit le tableau "." la cle lastIndexOf suivi de l'element a chercher

// exemple
//tableau
const refenrentiels:string[] = ["dev web", "dev data", "ref dig", "dev web", "dev data"];

const lastIndexWeb = refenrentiels.lastIndexOf("dev web");
console.log(lastIndexWeb); // Affiche 3, car 'dev web' est à l'index 3 (dernière occurrence)

const texte:string= "Bonjour, comment ça va ? Bonjour, tout va bien !";
const lastIndexBonjour = texte.lastIndexOf("Bonjour");
console.log(lastIndexBonjour); // Affiche 27, car 'Bonjour' apparaît pour la dernière fois à l'index 27 