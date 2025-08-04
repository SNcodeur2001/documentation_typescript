// les cles du tsconfig

//INCLUDE
//include permet d'inclure les fichiers qui seront disponible pour la compilation c'est en general une liste de chemins globaux 
//exemple 
// "include": ["src/**/*"]


//FILE
// Liste précise des fichiers TypeScript à compiler Utilisé si on veux compiler manuellement une sélection de fichiers
// si il est utilisé typescript va ignorer include et exclude
//exemple => "files": ["main.ts", "utils.ts"]

//rootDir
//📍Définit le répertoire racine des fichiers source TypeScript organise la structure des fichiers en respectant ce chemin dire a  typescript que la source esr ce fichier


//exemple => "rootDir": "src"

//removeComments
// il sert si il est a true enlever les commentaire lors de la traduction du ts en js et le rendre plus minifié et leger 
//exemple => "removeComments": true;

// noEmitOnError

// Si true, TypeScript ne génère aucun fichier JS si une erreur est détectée Très utile pour éviter d’avoir du code incomplet ou erroné
// exemple => "noEmitOnError": true;

const z:string = "hello";