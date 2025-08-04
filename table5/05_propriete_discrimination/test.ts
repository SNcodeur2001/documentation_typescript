// propriete discrimination 

//c'est quoi ? : Une propriété de discrimination est une clé commune (souvent appelée type, kind, ou status) utilisée pour différencier plusieurs types dans une union.

// pourquoi?: Pour gérer plusieurs variantes d’un objet (ex : formes géométriques, états d’un processus, réponses d’une API…)

//comment ?: creer des types avec proprieté commune  creer un autre type qui fait leur union

//exemple:

type Cercle = {
  type: "cercle";
  rayon: number;
};

type Rectangle = {
  type: "rectangle";
  largeur: number;
  hauteur: number;
};

type Forme = Cercle | Rectangle;


// exploitation du type 

function aire(forme: Forme): number {
  switch (forme.type) {
    case "cercle":
      return Math.PI * forme.rayon ** 2;
    case "rectangle":
      return forme.largeur * forme.hauteur;
  }
}
