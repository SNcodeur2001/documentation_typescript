//deux manière d'utiliser typeof en runtime(execution ) et en compile time(typescript)

//En execution il se comporte comme javascript en retournant le type d'une variable
//exemple 

typeof "Bonjour";     // "string"
typeof 42;            // "number"
typeof true;          // "boolean"
typeof undefined;     // "undefined"
typeof {};            // "object"
typeof [];            // "object" (oui, même les tableaux !)
typeof function() {}; // "function"
typeof null;          // "object" (c'est un bug historique de JavaScript) meme null est un objet


//En compilation on peut l'utiliser pou reutilier un type d'une variable
//exemple

const user = {
  name: "Samba",
  age: 30,
};

type UserType = typeof user;
// équivaut à:
// type UserType = { name: string; age: number; }

// ici on a utilisé le typeof de user qui va voir que user est un objet avec les propriétés name string  et age number, et il va créer un type UserType qui a les mêmes propriétés et types que user.
//maintenant on peut utiliser UserType pour typer d'autres variables ou fonctions

function personne(nom:string, age:number):UserType{
    return{
        name:nom,
        age:age
    }
}

const bamba:UserType =personne("bamba", 25); 

console.log(bamba);


 