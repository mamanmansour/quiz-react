const questions = [
  {
    id: 1,
    question: "Un e-mail prétend venir de ta banque et te demande ton mot de passe via un lien. Comment s'appelle cette attaque ?",
    choix: ["Ransomware", "Déni de service", "Phishing", "Keylogger"],
    reponse: "Phishing",
  },
  {
    id: 2,
    question: "Quel outil sert à scanner les ports ouverts d'une machine ?",
    choix: ["Wireshark", "Nmap", "Hashcat", "Snort"],
    reponse: "Nmap",
  },
  {
    id: 3,
    question: "Quelle clé utilise-t-on pour vérifier une signature numérique ?",
    choix: [
      "La clé privée du destinataire",
      "Le mot de passe du signataire",
      "La clé secrète partagée",
      "La clé publique du signataire",
    ],
    reponse: "La clé publique du signataire",
  },
  {
    id: 4,
    question: "Quelle est la meilleure défense contre une injection SQL ?",
    choix: [
      "Les requêtes préparées",
      "Un écran de veille",
      "Le chiffrement du Wi-Fi",
      "Un mot de passe admin plus long",
    ],
    reponse: "Les requêtes préparées",
  },
  {
    id: 5,
    question: "En React, qu'est-ce qui provoque un nouvel affichage du composant ?",
    choix: [
      "Un console.log",
      "La modification d'une variable locale",
      "Un appel au setter de useState",
      "Un commentaire dans le code",
    ],
    reponse: "Un appel au setter de useState",
  },
];

export default questions;