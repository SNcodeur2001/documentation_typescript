//string

//c'est quoi ?:type permettant de stocker les chaines de caracters 

//pourquoi?: centaliser le code en mettant les chaine de caractère dans les variables on modifie un vois cela s'adapte partout Pour stocker des noms, messages, phrases, identifiants, etc. Pour faire des affichages, des logs, ou des communications avec l’utilisateur. Pour manipuler du texte : concaténer, extraire, formater…

// comment?: const variable:string = "chaine de caractère";


//exemple

let nom:string = "Hello world";

//concatenation

let message: string = "Bonjour, " + nom;


//Template string (interpolation )
let age: number = 25;
let info: string = `Nom: ${nom}, Âge: ${age}`;


//quelques fonctions 
let phrase: string = "TypeScript est génial";

console.log(phrase.length);         // 22
console.log(phrase.toUpperCase()); // "TYPESCRIPT EST GÉNIAL"
console.log(phrase.includes("genial")); // true



