//c'est quoi ? :Un attribut en lecture seule signifie que tu peux lire sa valeur, mais pas la modifier après l'initialisation.

//pourquoi?: Pour protéger les données sensibles (ex: identifiants, clés, constantes…) Pour éviter les erreurs involontaires de modification

//exemple 

interface Livre {
  readonly isbn: string;
  titre: string;
}

const monLivre: Livre = {
  isbn: "978-1234567890",
  titre: "Le Grand Voyage"
};

monLivre.titre = "Le Petit Voyage"; // OK
// monLivre.isbn = "978-0000000000";   // Erreur : propriété en lecture seule
