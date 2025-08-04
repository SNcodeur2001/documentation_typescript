// le type function 

//c'est quoi c'est un type de typescript qui permet de typer une fonction 

// pourquoi ? : Pour garantir que les fonctions reçoivent les bons types d’arguments  Pour éviter les erreurs de logique ou de typage  Pour documenter ton code et faciliter la lecture  Pour passer

//exemple 

//typage general 
let fonction:Function;

fonction=function(name:string){
    console.log(name);
    
}

fonction("alassane");

//typage specifique 

let x:(a:number,b:number)=>number;

x=function(x,y){
    return x+y;
};

console.log(x(2,3));

function executeFunction(func: Function) {
  func();
}

executeFunction(() => {
  console.log("Fonction exécutée");
});