//c'est quoi :C’est un mot-clé que tu places devant une méthode dans une classe enfant pour indiquer que tu remplaces une méthode existante dans la classe parente.

//pourquoi?: Sécurité : évite les erreurs de frappe ou de signature larté : montre clairement qu’on redéfinit une méthode héritée  Contrôle du compilateur : TypeScript vérifie que la méthode existe dans la classe parente Polymorphisme : permet de personnaliser le comportement dans les sous-classes

// exemple

abstract class Animal {
  public dormir() {
    console.log("L'animal dort.");
  }
}

class Chat extends Animal {
  public override dormir() {
    console.log("Le chat ronronne en dormant.");
  }
}


