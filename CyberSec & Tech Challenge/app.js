const quizQuestions = [
  {
    id: 1,
    question: "Quel est l'objectif principal d'une attaque de phishing ?",
    options: [
      "Surcharger un serveur avec du trafic réseau",
      "Tromper l'utilisateur pour voler des identifiants ou données",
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
  answered: false,
  responses: []
};

const progressText = document.getElementById("progress-text");
const scoreText = document.getElementById("score-text");
const progressBar = document.getElementById("progress-bar");
const quizCard = document.getElementById("quiz-card");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const feedbackBox = document.getElementById("feedback-box");
const nextBtn = document.getElementById("next-btn");
const quizActions = document.querySelector(".quiz-actions");
const resultCard = document.getElementById("result-card");
const finalScore = document.getElementById("final-score");
const finalMessage = document.getElementById("final-message");
const restartBtn = document.getElementById("restart-btn");

function updateHeader() {
  const total = quizQuestions.length;
  const currentNum = Math.min(quizState.currentIndex + 1, total);
  progressText.textContent = `Question ${currentNum} / ${total}`;
  scoreText.textContent = `Score : ${quizState.score}`;
  progressBar.style.width = `${(currentNum / total) * 100}%`;
}

function handleOptionClick(selectedIndex, buttons) {
  if (quizState.answered) return;

  const currentQuestion = quizQuestions[quizState.currentIndex];
  const isCorrect = selectedIndex === currentQuestion.correctIndex;

  quizState.selectedIndex = selectedIndex;
  quizState.answered = true;
  if (isCorrect) {
    quizState.score += 1;
  }

  quizState.responses.push({
    questionId: currentQuestion.id,
    selectedIndex,
    correctIndex: currentQuestion.correctIndex,
    isCorrect
  });

  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === currentQuestion.correctIndex) {
      btn.classList.add("correct");
    } else if (idx === selectedIndex) {
      btn.classList.add("incorrect");
    }
  });

  scoreText.textContent = `Score : ${quizState.score}`;
  feedbackBox.textContent = isCorrect
    ? `Bonne réponse ! ${currentQuestion.explanation}`
    : `Mauvaise réponse. ${currentQuestion.explanation}`;
  feedbackBox.classList.remove("hidden");

  nextBtn.disabled = false;
  nextBtn.textContent =
    quizState.currentIndex === quizQuestions.length - 1
      ? "Voir le résultat"
      : "Question suivante";
}

function renderQuestion() {
  const currentQuestion = quizQuestions[quizState.currentIndex];
  quizState.selectedIndex = null;
  quizState.answered = false;

  updateHeader();
  questionText.textContent = currentQuestion.question;
  optionsContainer.innerHTML = "";
  feedbackBox.textContent = "";
  feedbackBox.classList.add("hidden");

  nextBtn.disabled = true;
  nextBtn.textContent = "Question suivante";

  const buttons = currentQuestion.options.map((optionText, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.textContent = optionText;
    btn.addEventListener("click", () => handleOptionClick(index, buttons));
    optionsContainer.appendChild(btn);
    return btn;
  });
}

function showResults() {
  quizCard.classList.add("hidden");
  quizActions.classList.add("hidden");
  resultCard.classList.remove("hidden");

  const total = quizQuestions.length;
  progressText.textContent = `Terminé (${total} / ${total})`;
  progressBar.style.width = "100%";

  finalScore.textContent = `${quizState.score} / ${total}`;
  if (quizState.score === total) {
    finalMessage.textContent = "Sans faute ! Réflexes d'analyste SOC confirmés.";
  } else if (quizState.score >= Math.ceil(total * 0.6)) {
    finalMessage.textContent = "Très bon niveau. Encore quelques détails à affiner.";
  } else {
    finalMessage.textContent = "Bon début ! Relis les explications et réessaie.";
  }
}

function restartQuiz() {
  quizState.currentIndex = 0;
  quizState.score = 0;
  quizState.selectedIndex = null;
  quizState.answered = false;
  quizState.responses = [];

  resultCard.classList.add("hidden");
  quizCard.classList.remove("hidden");
  quizActions.classList.remove("hidden");

  renderQuestion();
}

nextBtn.addEventListener("click", () => {
  if (!quizState.answered) return;

  if (quizState.currentIndex < quizQuestions.length - 1) {
    quizState.currentIndex += 1;
    renderQuestion();
  } else {
    showResults();
  }
});

restartBtn.addEventListener("click", restartQuiz);

renderQuestion();
