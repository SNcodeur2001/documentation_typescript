// type objet imbriqué 
//c'est quoi?: c'est un type d'objet ou des cles peuvent avoir comme valeur un objet 
//pourquoi ? : pour modeliser des données réelles 
//comment ? : represente l'objet et a la plade des valeurs mettre le type 

//exemple :

type utilisateur ={
    nom:string,
    adresse:{
        ville:string,
        quartier:string
    }
}

const u:utilisateur = {
    nom:"Ndiaye",
    adresse:{
        ville:"dakar",
        quartier:"gueule tapee"
    }
}

console.log(u);
