# Quiz interactif en React

## Présentation
Quiz à choix unique sur le thème de la cybersécurité . Une question s'affiche à la fois avec 4 réponses, et le score s'affiche à la fin. Projet individuel réalisé avec React et Vite.

## Fonctionnalités
- Affichage du numéro de la question, de l'énoncé et des 4 réponses dès le lancement
- 5 questions issues d'un tableau de données, une seule réponse correcte chacune
- Une seule réponse sélectionnable, visible et modifiable
- Boutons « Précédent » (désactivé à la première question) et « Suivant » (bloqué tant qu'aucune réponse n'est choisie)
- La réponse reste sélectionnée quand on quitte une question puis qu'on y revient
- Bouton « Terminer le quiz » à la dernière question, puis écran du score (bonnes réponses sur total)
- Bouton « Recommencer » qui efface les réponses et revient à la première question
- Affichage lisible sur mobile et sur ordinateur

## Lancer le projet
Prérequis : Node.js installé.

    npm install
    npm run dev

Puis ouvrir l'adresse affichée dans le terminal (souvent http://localhost:5173).

## Organisation du code
- `src/donnees/question.js` : le tableau des questions. Chaque question contient un identifiant, l'énoncé, un tableau de 4 choix et la bonne réponse.
- `src/App.jsx` : le composant principal. Il garde trois états avec `useState` : la question affichée (`indexQuestion`), les réponses choisies (`reponses`) et la fin du quiz (`quizTermine`).
- `src/composants/BoutonChoix.jsx` : composant enfant qui affiche une réponse. Il reçoit `texte`, `selectionne` et `auClic` par props.
- Rendu conditionnel : si `quizTermine` vaut `true`, `App` affiche l'écran du score, sinon l'écran de la question.
- Où je conserve les réponses : dans l'état `reponses`, un objet qui range, pour chaque numéro de question, le choix du joueur, par exemple `{ 0: "Phishing", 1: "Nmap" }`. Quand le joueur change d'avis, un nouvel objet est créé avec `...anciennesReponses`, qui remplace la réponse de cette question sans toucher aux autres.
- Comment je calcule le score : à la fin du quiz, je pars d'un score de 0 et je parcours les questions avec une boucle `for`. Si la réponse choisie est égale à la bonne réponse de la question, j'ajoute 1. Le score affiché est ce total sur le nombre de questions.

## Ressources utilisées
- Mon cours « React JS : Les fondamentaux » : pour comprendre `useState`, les props, `map` avec `key` et les conditions dans le JSX.
- Des assistants IA (Claude,ChatGPT,Gemini) : pour m'aider à structurer le projet, corriger des erreurs, comprendre le code et découvrir Git et GitHub.
- La documentation de Vite : pour créer et lancer le projet.

## Difficultés et apprentissages

### Difficulté 1 : écran blanc en séparant BoutonChoix dans son propre fichier
- Ce que j'ai essayé : déplacer BoutonChoix dans `src/composants/BoutonChoix.jsx` et l'importer dans `App.jsx`.
- Ce qui s'est passé : la page est restée blanche, et la console indiquait que le fichier ne fournissait pas d'export par défaut.
- Ce qui a fonctionné : écrire `export default BoutonChoix;` à la fin du fichier, enregistrer, relancer le serveur et recharger la page.
- Ressources consultées : la console du navigateur, mon cours (module 3, composants), un assistant IA.
- Ce que j'en retiens : un composant placé dans un autre fichier a besoin d'un `export default` et d'un import avec le bon chemin. Le message d'erreur de la console permet de trouver la cause.

### Difficulté 2 : comprendre comment les réponses sont conservées
- Ce que j'ai essayé : suivre ce que contient l'état `reponses` après chaque clic, avec des exemples comme `{ 0: "Phishing", 1: "Nmap" }`.
- Ce qui a fonctionné : comprendre que chaque question a sa propre case et qu'un clic crée un nouvel objet au lieu de modifier l'ancien.
- Ressources consultées : mon cours (module 4, objets et tableaux dans le state), un assistant IA.
- Ce que j'en retiens : on ne modifie pas un état directement, on le remplace par une copie avec `setReponses`, pour que React réaffiche l'écran.
### Difficulté 3 : choisir une vraie structure de composants
- Ce que j'ai essayé : au début, je voulais créer un composant `Question` qui afficherait toute la question avec ses réponses, mais je ne savais pas comment répartir le travail entre ce composant et `App`, ni où placer les états.
- Ce qui a fonctionné : garder les états et la logique (question affichée, réponses, score) dans `App.jsx`, mettre les données dans `donnees/question.js`, et isoler seulement l'affichage d'une réponse dans un petit composant `BoutonChoix`, qui reçoit ses informations par props.
- Ressources consultées : mon cours (module 3, composants et props), un assistant IA.
- Ce que j'en retiens : on commence par se demander quelle donnée appartient à quel composant. Les états sont placés dans le parent, et l'enfant reçoit ce dont il a besoin par props. Une structure simple qui fonctionne vaut mieux qu'une structure compliquée que je ne maîtrise pas.