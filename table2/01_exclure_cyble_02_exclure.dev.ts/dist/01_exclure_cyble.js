"use strict";
// Exclure des fichiers de transpilation en TypeScript signifie empêcher certains fichiers .ts d’être compilés en .js lorsque tu exécutes le compilateur TypeScript (tsc) 
// le mot clé exclude dans le fichier tsconfig.json est utilisé pour spécifier les fichiers ou répertoires à exclure de la compilation.
// lors de l'utilisation de tsc -p tsconfig.json, les fichiers spécifiés dans la section "exclude" ne seront pas pris en compte pour la compilation.
// mais si on les lances manuellement avec tsc 01_exclure_cyble/01_exclure_cyble.ts, ils seront compilés.
