const quizQuestions = [
  {
    id: 1,
    question: "Quel est l'objectif principal d'une attaque de phishing ?",
    options: [
      "Surcharger un serveur avec du trafic réseau",
      " Tromper l'utilisateur pour voler des identifiants ou données",
      "Chiffrer automatiquement le disque dur local",
      "Mettre à jour le noyau du système d'exploitation"
    ],
    correctIndex: 1,
    explanation: "Le phishing repose sur l'ingénierie sociale pour inciter à divulguer des mots de passe ou informations sensibles."
  },
  {
    id: 2,
    question: "Quelle pratique renforce le plus l'authentification d'un compte ?",
    options: [
      "Réutiliser le même mot de passe sur tous les sites",
      "Désactiver le verrouillage de session",
      "Activer l'authentification multifacteur (MFA)",
      "Noter son mot de passe dans un fichier texte public"
    ],
    correctIndex: 2,
    explanation: "La MFA ajoute une seconde vérification (code OTP, clé matérielle) même si le mot de passe fuite."
  },
  {
    id: 3,
    question: "Quel protocole chiffre les échanges web entre navigateur et serveur ?",
    options: [
      "HTTP",
      "FTP",
      "HTTPS (TLS)",
      "TELNET"
    ],
    correctIndex: 2,
    explanation: "HTTPS chiffre le transit via TLS pour protéger contre l'interception et la modification des données."
  },
  {
    id: 4,
    question: "À quoi sert principalement le hachage (ex. bcrypt) pour les mots de passe ?",
    options: [
      "À compresser l'image du profil utilisateur",
      "À stocker une empreinte non réversible plutôt que le mot de passe en clair",
      "À accélérer le téléchargement d'une page HTML",
      "À remplacer le pare-feu réseau"
    ],
    correctIndex: 1,
    explanation: "Un algorithme de hachage lent avec sel (comme bcrypt) limite le craquage en cas de fuite de base de données."
  },
  {
    id: 5,
    question: "Quel fichier est généralement placé à la racine d'un site statique GitHub Pages ?",
    options: [
      "main.py",
      "index.html",
      "schema.sql",
      "requirements.txt"
    ],
    correctIndex: 1,
    explanation: "GitHub Pages sert par défaut index.html comme point d'entrée du dépôt."
  },
  {
    id: 6,
    question: "Qu'est-ce que le principe du moindre privilège ?",
    options: [
      "Donner un accès administrateur à tous les comptes par défaut",
      "Limiter chaque utilisateur ou processus aux seuls droits nécessaires",
      "Bloquer tout trafic sortant vers Internet",
      "Supprimer les journaux (logs) système chaque heure"
    ],
    correctIndex: 1,
    explanation: "Réduire les permissions limite l'impact d'un compte compromis ou d'un bug."
  }
];

const quizState = {
  currentIndex: 0,
  score: 0,
  selectedIndex: null,
  answered: false
};
