

let original = { 
    nom: "Fatou", 
    age: 30,
    cni:{
        numero: "123456789",
        dateExpiration: "2025-12-31",
        datenassaince: "1993-01-01"
    }
};
let copie = { ...original };

copie.nom = "Ali";

console.log(original.nom); // "Fatou" — reste inchangé
//Ici, les propriétés simples (chaînes, nombres, etc.) sont bien copiées. Tu peux modifier la copie sans impacter l'original.

// Cependant, si tu modifies une propriété imbriquée, comme cni, cela affectera l'original car c'est un objet imbriqué.
copie.cni.numero = "987654321";



//copie profonde

let originalProfond = { 
    nom: "Fatou", 
    age: 30,
    cni:{
        numero: "123456789",
        dateExpiration: "2025-12-31",
        datenassaince: "1993-01-01"
    }
};
// let copieProfonde = JSON.parse(JSON.stringify(originalProfond));
let copieProfonde = structuredClone(originalProfond);

copieProfonde.nom = "Ali";
console.log(originalProfond.nom); // "Fatou" — reste inchangé
//Ici, la copie profonde crée une nouvelle instance de l'objet, donc les modifications n'affectent pas l'original.
copieProfonde.cni.numero = "987654321";
console.log(originalProfond.cni.numero); // "123456789" — reste inchangé