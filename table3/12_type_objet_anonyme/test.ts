//type objet anonyme

//  C’est quoi un type objet anonyme ? ,Un objet anonyme est un type défini directement dans une déclaration, sans lui donner de nom.

//pourquoi utiliser? Pratique pour des objets simples ou temporaires Évite la surcharge de créer un alias ou une interface si ce n’est pas nécessaire

// comment ?: variable : {structure de l'objet}

// exemple


//on peut le faire sur les variables 
const etudiant:{nom:string,age:number}={
    nom:"ndiaye",
    age:24
};

console.log(etudiant);


// sur les fonctions 

function retournerEtudiant(etudiant:{nom:string,age:number}):string{
    return `nom:${etudiant.nom} 
prenom:${etudiant.age}`
}

console.log(retournerEtudiant(etudiant));


//sur un tableau d'objets 

const animes:{titre:string,auteur:string,dateSortie:number}[]=[
    {titre:"Naruto",auteur:"Masashi Kishimoto",dateSortie:2002},
    {titre:"One Piece",auteur:"Eichiro Oda",dateSortie:1997}

];

// ne pas utiliser le type objet anonyme si il y a repetion du type si on a le meme type plusieurs fois preferer la creation de type personalisé ou interface 


