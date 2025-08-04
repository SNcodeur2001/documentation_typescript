//l'union type

//c'est quoi? : c'est un typage spéciale qui permet d'avoir une variable qui peut avoir plusieurs types 

//pourquoi? : simplifié le code, donner les types possibles sans utiliser any 

//comment ?: const variable : type | type 1 etc...

//exemple 

let valeur: string | number;
let identifiant: string | number;

identifiant = "abc123";
identifiant = 456;      


function afficher(val: string | number) {
    console.log("Valeur :", val);
}


function traiter(val: string | number) {
    if (typeof val === "string") {
        console.log("Texte en majuscules :", val.toUpperCase());
    } else {
        console.log("Nombre multiplié :", val * 2);
    }
}


type Statut = "livré" | "non livré" | "en attente";

function afficherStatut(s: Statut) {
    console.log(`Statut de la commande : ${s}`);
}
