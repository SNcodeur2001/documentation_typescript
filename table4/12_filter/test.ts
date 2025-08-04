//filter

//c'est quoi?: filter() est une méthode de tableau en JavaScript/TypeScript qui permet de conserver uniquement les éléments qui respectent une condition donnée. Elle retourne un nouveau tableau, sans modifier l’original.

// pourquoi?  Sélectionner des éléments selon un critère Nettoyer ou filtrer des données (ex : enlever les null, sélectionner les adultes…) Créer des listes ciblées à partir d’une source plus large

// comment ?: const nouveauTableau = tableau.filter((element, index (optionnel), array(optionnel)) => {
//          return condition;
//         });


const tab:number[]=[1,2,3,4,5,6,7,8,9];

//afficher les nombres paires 

const paires:number[]|number = tab.filter((valeur)=>valeur%2==0);

console.log(paires);

// filtrer par objet 

const utilisateurs = [
  { nom: "Ali", actif: true },
  { nom: "Sara", actif: false },
  { nom: "Moussa", actif: true },
];

const actifs = utilisateurs.filter((u) => u.actif);
console.log(actifs);
