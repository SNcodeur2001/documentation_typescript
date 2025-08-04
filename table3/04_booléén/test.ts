//booleen 

//c'est quoi ? : type qui peut prendre deux valeurs 

//pourquoi? : pour representer les valeurs qui prennent deux etats seulement 

// comment ? : const variable:bool 

const variable:boolean = true;

//peut est le type de retour d'une fonction 

type statut = "bloque" | "acticf";
type Etudiant = {
    nom:string,
    statut:statut
}


function estBloque(etudiant:Etudiant):boolean{
    if (etudiant.statut==="bloque") {
        return true;
    }
    return false
}

console.log(estBloque({nom:"alassane",statut:"bloque"}));

