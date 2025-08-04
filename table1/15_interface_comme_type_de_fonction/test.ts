//c'est quoi?: Une interface fonctionnelle décrit le type d’une fonction : ses paramètres et son type de retour. Elle ne contient pas d’implémentation, juste la forme que la fonction doit respecter.

//pourquoi ? : Tu donnes un nom clair à une signature de fonction Tu peux réutiliser le type dans plusieurs endroits Tu peux combiner avec d’autres interfaces ou types TypeScript vérifie que la fonction respecte bien la signature

//exemple 

interface Addition {
  (a: number, b: number): number;
}

const addition:Addition  = (x,y)=>x+y;
console.log(addition(1,2));


interface Operation {
  (x: number, y: number): number;
}

const soustraction: Operation = (a:number, b:number):number => a - b;
const multiplication: Operation =(a:number, b:number):number=> a * b;

function calculer(op: Operation, a: number, b: number): number {
  return op(a, b);
}

console.log(calculer(soustraction, 5, 3)); //2
console.log(calculer(multiplication, 4, 2)); // 8

