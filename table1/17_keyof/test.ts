//c'est quoi ? :keyof est un opérateur TypeScript qui retourne les clés d’un type sous forme de type union.

// Une fonction générique utilise des paramètres de type (<T>) pour fonctionner avec n’importe quel type, tout en conservant la sécurité de type.

// Pourquoi?: Empêche d’accéder à des clés inexistantes Fonctionne avec n’importe quel type d’objet TypeScript te guide et t’autocomplète les clés valides

//exemple

function lirePropriete<T, K extends keyof T>(objet: T, cle: K): T[K] {
  return objet[cle];
}

const user = { nom: "Aminata", age: 30 };

console.log(lirePropriete(user, "nom")); // ✅ "Aminata"
console.log(lirePropriete(user, "age")); // ✅ 30
// lirePropriete(user, "email"); ❌ Erreur : "email" n'est pas une clé de `user`
