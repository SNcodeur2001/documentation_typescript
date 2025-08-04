//instanceof permet de verifier si un objet est une instance un descendant un heritier d'une classe ou d'une fonction constructeur.
//il retourne true si l'objet est une instance de la classe ou de la fonction constructeur,
//sinon false
//il est souvent utilisé pour vérifier le type d'un objet à l'exécution
//exemple
//il marche avec les classes et les fonctions constructeurs mais pas avec les intefaces
class EtreVivant{

    communiquer(){
        console.log("Je communique");
    }
}

class Chat extends EtreVivant {
   miauler(){
        console.log("Je miaule car je suis un chat");
    }
}

class Personne extends EtreVivant {
    parler(){
        console.log("Je parle car je suis une personne");
    }
}

function faireCommuniquer(vivant:EtreVivant){
    if(vivant instanceof Chat){
        vivant.miauler();
    }else if(vivant instanceof Personne){
        vivant.parler();
    }else{
        vivant.communiquer();
    }
}

const bamba = new Personne();
faireCommuniquer(bamba);

const nekoMamushi = new Chat();
faireCommuniquer(nekoMamushi);
