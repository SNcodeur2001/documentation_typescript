//type personnalisé alias 

//c'est quoi?: le type personnalisé est un type special qui nous permet des types personalisé ou des alias de types deja existant
//pourquoi utiliser ? : pour la réutilisabilité on peut rendre un type complex comme un objet en type personnalisé et pouvoir le reutiliser partout 

// comment? : on fait le mot clé type NomDuType = définition_du_type;;

//exemple
//alias ici d'un type primitif
type Age = number;

function Age(a:Age):void{
    console.log(`vous avez ${a} ans`); 
}

//pour un type d'objet

type Eleve = {
    nom:string,
    prenom:string
};

const eleve:Eleve= {
    nom:"mapathe",
    prenom:"Ndiaye"
}
console.log(eleve);

// pour union type aussi 

type Statut = "En cours" | "En attente" | "Terminé";

function afficherStatut(statut:Statut):void{
    console.log(statut);
    
}

afficherStatut("En cours");

//utilisables pour les tableaux aussi

type listeDeNom = string[];

const etudiants:listeDeNom =["Alassane","Bamba","Mapathé Ndiaye"]; 


console.log(etudiants);




