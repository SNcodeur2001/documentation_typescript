// C’est un opérateur logique qui renvoie la valeur de droite uniquement si la valeur de gauche est null ou undefined.

function afficherNom(nom:string,age?:number):string {
    return `Nom: ${nom}, Age: ${age ?? "non spécifié"}`;
}

console.log(afficherNom("Fatou")); // Affiche "Nom: Fatou, Age: non spécifié"