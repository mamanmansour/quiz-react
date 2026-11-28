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
    question: "Quel mécanisme ajoute une vérification supplémentaire après le mot de passe pour protéger un compte ?",
    choix: [
      "L'authentification multifacteur (MFA)",
      "Le cache DNS",
      "La défragmentation disque",
      "Le protocole FTP",
    ],
    reponse: "L'authentification multifacteur (MFA)",
  },
];

export default questions;