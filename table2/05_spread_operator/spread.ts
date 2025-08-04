//le spread operator permet de deverser les elements d'un tableau dans un autre tableau

const array1:number[]= [1, 2, 3];
const array2:number[] = [4, 5, 6];
const array3:number[] = [...array1, ...array2];

console.log(array3); // [1, 2, 3, 4, 5, 6]
// le spread operator permet aussi de copier un tableau dans un autre tableau
const array4:number[] = [...array1];
console.log(array4); // [1, 2, 3]

// le spread operator peut aussi etre utilise pour copier un objet dans un autre objet
const obj1: { a: number; b: number } = { a: 1, b: 2 };
const obj2: { a: number; b: number; c: number } = { ...obj1, c: 3 };
console.log(obj2); // { a: 1, b: 2, c: 3 }
// le spread operator peut aussi etre utilise pour copier un objet dans un autre objet
const obj3: { a: number; b: number; c: number; d: number } = { ...obj2, d: 4 };
console.log(obj3); // { a: 1, b: 2, c: 3, d: 4 }


