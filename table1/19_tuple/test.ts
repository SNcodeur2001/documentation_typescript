//c'est quoi ? : Un tuple est une structure de données ordonnée qui contient un nombre fixe d’éléments, chacun pouvant avoir un type différent. Contrairement aux tableaux classiques, les tuples ont une longueur et des types connus à l’avance.

//pourquoi?: Chaque position a un type précis Idéal pour regrouper des données liées mais hétérogènes

//exemple 

type Coordonnees = [number, number];
const position: Coordonnees = [45.0, -17.5];
console.log(position[0]); // 45.0
console.log(position[1]); // -17.5

function getUtilisateur(): [string, number] {
  return ["Fatou", 28];
}

const [nom, age] = getUtilisateur();
