//c'est quoi ? : Une classe générique est une classe qui utilise des types paramétrés. Cela signifie qu’au lieu de coder pour un type spécifique (comme string ou number), on utilise un type générique (souvent nommé T) qui sera défini lors de l’instanciation.

//pourquoi ? : Réutilisabilité : une seule classe pour plusieurs types Lisibilité et maintenabilité : le code est plus clair et plus robuste

// exemple

class Boite<T> {
  private contenu: T;

  constructor(contenu: T) {
    this.contenu = contenu;
  }

  getContenu(): T {
    return this.contenu;
  }
}
