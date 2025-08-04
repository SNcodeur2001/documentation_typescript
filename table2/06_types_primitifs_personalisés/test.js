"use strict";
//  Types primitifs (de base)
let nom = "Fatou"; // texte
let age = 28; // nombre
let actif = true; // vrai ou faux
let rien = null; // valeur vide
let inconnu = undefined; // variable non définie
let contact = "exemple@domaine.com";
let user = {
    nom: "Fatou",
    age: 28
};
//Record permet de creer un type d'objet ou on peut definir les types des clés et des valeurs
let panier = {
    pomme: 3,
    banane: 5,
    mangue: 2
};
let compteStatus = "actif";
let roles = {
    Ali: "admin",
    Fatou: "editor",
    Samba: "viewer"
};
console.log(roles.Ali);
console.log(roles.Fatou);
