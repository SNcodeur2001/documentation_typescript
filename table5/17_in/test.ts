//in est un operateur qui permet de verifier l'existence d'une propriété dans un objet ou un tableau.
//il retourne true si la propriété existe, sinon false
//il est souvent utilisé pour vérifier si une clé existe dans un objet ou un index dans un tableau
//exemple
//Tableau il verifie si un index existe dans le tableau
//il ne verifie pas si la valeur existe mais si l'index existe
const tableau:number[]= [1, 2, 3, 4, 5,6];

if(5 in tableau){
    console.log("5 est dans le tableau");
}else{
    console.log("5 n'est pas dans le tableau");
}

//Objets 

interface eleve{
    nom: string;
    age: number;
    referentiel:string
}

const alassane:eleve={
    nom: "Alassane",
    age: 20,
    referentiel: "Dev web et mobile"
};

console.log("referentiel" in alassane); // Affiche true, car 'referentiel' est une propriété de l'objet alassane
  
