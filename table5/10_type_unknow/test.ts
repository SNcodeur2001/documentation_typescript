//type unknow 

//c'est quoi ? :unknown est un type spécial qui signifie : “Je ne sais pas encore ce que c’est, mais je veux que TypeScript m’oblige à le vérifier avant de l’utiliser.” C’est plus sûr que any, car TypeScript t’empêche de faire n’importe quoi avec une valeur de type unknown.

//pourquoi ?: Pour recevoir des données dynamiques (ex : API, JSON, utilisateur…) Pour forcer la vérification du type avant utilisation our remplacer any avec plus de sécurité

//comment?:  type:unknow

//exemple:
let valeur: unknown;

valeur = "bonjour";
valeur = 42;
valeur = { nom: "Aminata" };

