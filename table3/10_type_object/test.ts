//le type object 

// c'est quoi ?: En TypeScript, le type object représente tout ce qui n’est pas un type primitif (string, number, boolean, null, undefined, symbol, bigint).type  tres general probleme pour acceder aux proprietes.
//  Il inclut :

//     Les objets { nom: "Alice" }

//     Les tableaux [1, 2, 3]

//     Les fonctions () => {}

// ❌ Il exclut :

//     "hello" (string)

//     42 (number)

//     true (boolean)

//     null, undefined

// Pourquoi ? :  utiliser object quand tu veux accepter n’importe quelle structure non primitive, mais sans spécifier les propriétés.

// comment?: en ajoutant le type object a la variable

//exemple 

function test(obj:object){
    return obj;
}


console.log(test({nom:"hello"}));
console.log(test([1,2,3]));

// console.log(test(1)); erreur car les types primitifs ne sont pas de type object 




