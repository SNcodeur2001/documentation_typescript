//les enums

//c'est quoi ? : Un enum est un type personnalisé qui regroupe des valeurs constantes sous un même nom. Chaque valeur a un nom symbolique et une valeur associée (automatique ou définie manuellement).

//pourquoi utiliser ? : centraliser les valeurs fixes dans le codes (chaines de caractere) faciliter le changement en changeant uniquement dans l'enum et que cela s'adapte partout dans le code 

//comment ?: enum nom_de_l'enum {valeur,valeur1, ...} ou enum nom_de_l'enum {cle = "valeur",cle1 = "valeur1", ...} 

//exemple 


//Enumeration simple
enum Role{
    Apprenant,
    Coach,
    Admin
}

let monRole:Role = Role.Apprenant;

if (monRole === Role.Apprenant) {
    console.log("tu es un eleve");
}else{
        console.log("tu n'es pas un eleve");



    }

    //enumaration avec valeur 

    enum Statut {
        LIVRE = "livré",
        NON_LIVRE="non livré"
    }

let statut:Statut = Statut.LIVRE;

console.log(statut);





