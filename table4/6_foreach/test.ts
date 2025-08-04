//foreach 
// c'est quoi ? : c'est une methode qui permet de parcourir un tableau et d'executer une fonction pour chaque element de ce tableau
//pourquoi ? : pour appliquer une operation sur chaque element d'un tableau sans avoir a utiliser une boucle for classique, utilisation pour afffichage, modification, ou traitement des elements d'un tableau
//comment ?: on ecrit la cle foreach suivi de la fonction a executer pour chaque element du tableau et le tableau a parcourir 

// exemple
const tab:number[]= [1, 2, 3, 4, 5, 6];
tab.forEach((element) => {
    console.log(element*2); // Affiche chaque élément multiplié par 2
});

