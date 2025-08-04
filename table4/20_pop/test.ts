// pop 

// c'est quoi?: methode qui permet de supprimer les dernier element d'un tableau 

//pourquoi?: pour supprimer le dernier element d'un tableau 

// comment?: tableau.pop

//exemple 

// const eleve:Array<{nom:string,prenom:string}>=[
//     {nom:"alassane",prenom:"diallo"}
// ]

// type Eleve = [
//     {nom:string,prenom:string}
// ]

// const eleve:Eleve=[
//         {nom:"string",prenom:"string"}

// ]

interface Eleve{
    nom:string,
    prenom:string
}

const eleves:Eleve[]=[
    {nom:"string",
    prenom:"string"},
    {nom:"string",
    prenom:"string"},
]

const resulat = eleves.pop();
console.log(eleves);

