//Splice

//C'est quoi?:a méthode .splice() permet de : Retirer des éléments d’un tableau , Ajouter des éléments à n’importe quelle position  Faire les deux en même temps !Elle modifie le tableau original et retourne les éléments supprimés.

//Pourquoi?:Supprimer un ou plusieurs éléments à un index donné Insérer des éléments à une position précise Remplacer certains éléments Manipuler des tableaux dynamiquement (ex: liste de tâches, paniers…)

//Comment ?:tableau.splice(indexDépart, nbÀSupprimer, élément1, élément2, ...);

//Suppression 

const tab:number[]=[1,2,3];

tab.splice(1,1);

console.log(tab);

// ajout 

const tab1:number[]=[4,5,6];

tab1.splice(1,0,7,8,9);

console.log(tab1);

//remplacer

const tab2:number[]=[4,5,6];

tab2.splice(1,1,9);

console.log(tab2);


