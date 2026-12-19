const baseQuestions = [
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

const QUESTION_TIME_SECONDS = 20;
const BEST_SCORE_KEY = "cyberpulse_best_score_v1";

let activeQuestions = [...baseQuestions];
let timerId = null;

const quizState = {
  currentIndex: 0,
  score: 0,
  bestScore: Number(localStorage.getItem(BEST_SCORE_KEY) || "0"),
  timeLeft: QUESTION_TIME_SECONDS,
  selectedIndex: null,
  answered: false,
  responses: []
};

const progressText = document.getElementById("progress-text");
const timerText = document.getElementById("timer-text");
const scoreText = document.getElementById("score-text");
const bestScoreText = document.getElementById("best-score-text");
const progressBar = document.getElementById("progress-bar");
const quizCard = document.getElementById("quiz-card");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const feedbackBox = document.getElementById("feedback-box");
const shuffleBtn = document.getElementById("shuffle-btn");
const nextBtn = document.getElementById("next-btn");
const quizActions = document.querySelector(".quiz-actions");
const resultCard = document.getElementById("result-card");
const finalScore = document.getElementById("final-score");
const finalMessage = document.getElementById("final-message");
const reviewList = document.getElementById("review-list");
const restartBtn = document.getElementById("restart-btn");

function shuffleArray(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function stopTimer() {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }
}

function calculateScore() {
  return quizState.responses.reduce(
    (total, entry) => total + (entry.isCorrect ? 1 : 0),
    0
  );
}

function updateHeader() {
  const total = activeQuestions.length;
  const currentNum = Math.min(quizState.currentIndex + 1, total);
  progressText.textContent = `Question ${currentNum} / ${total}`;
  timerText.textContent = `Temps : ${quizState.timeLeft}s`;
  scoreText.textContent = `Score : ${quizState.score}`;
  bestScoreText.textContent = `Record : ${quizState.bestScore} / ${total}`;
  progressBar.style.width = `${(currentNum / total) * 100}%`;
}

function lockQuestionAndShowFeedback(selectedIndex, buttons, timedOut = false) {
  stopTimer();

  const currentQuestion = activeQuestions[quizState.currentIndex];
  const isCorrect = !timedOut && selectedIndex === currentQuestion.correctIndex;

  quizState.selectedIndex = selectedIndex;
  quizState.answered = true;

  quizState.responses.push({
    questionId: currentQuestion.id,
    selectedIndex,
    correctIndex: currentQuestion.correctIndex,
    isCorrect,
    timedOut
  });

  quizState.score = calculateScore();

  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === currentQuestion.correctIndex) {
      btn.classList.add("correct");
    } else if (idx === selectedIndex) {
      btn.classList.add("incorrect");
    }
  });

  scoreText.textContent = `Score : ${quizState.score}`;

  feedbackBox.classList.remove("hidden", "ok", "err");
  feedbackBox.classList.add(isCorrect ? "ok" : "err");
  if (timedOut) {
    feedbackBox.textContent = `Temps écoulé — ${currentQuestion.explanation}`;
  } else {
    feedbackBox.textContent = isCorrect
      ? `Correct — ${currentQuestion.explanation}`
      : `Incorrect — ${currentQuestion.explanation}`;
  }

  nextBtn.disabled = false;
  nextBtn.textContent =
    quizState.currentIndex === activeQuestions.length - 1
      ? "Voir le résultat"
      : "Question suivante";
}

function startTimer(buttons) {
  stopTimer();
  quizState.timeLeft = QUESTION_TIME_SECONDS;
  timerText.textContent = `Temps : ${quizState.timeLeft}s`;

  timerId = setInterval(() => {
    quizState.timeLeft -= 1;
    timerText.textContent = `Temps : ${quizState.timeLeft}s`;

    if (quizState.timeLeft <= 0) {
      lockQuestionAndShowFeedback(null, buttons, true);
    }
  }, 1000);
}

function renderQuestion() {
  const currentQuestion = activeQuestions[quizState.currentIndex];
  quizState.selectedIndex = null;
  quizState.answered = false;

  updateHeader();
  questionText.textContent = currentQuestion.question;
  optionsContainer.innerHTML = "";
  feedbackBox.textContent = "";
  feedbackBox.classList.add("hidden");
  feedbackBox.classList.remove("ok", "err");

  nextBtn.disabled = true;
  nextBtn.textContent = "Question suivante";

  const buttons = currentQuestion.options.map((optionText, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.textContent = optionText;
    btn.addEventListener("click", () => {
      if (quizState.answered) return;
      lockQuestionAndShowFeedback(index, buttons, false);
    });
    optionsContainer.appendChild(btn);
    return btn;
  });

  startTimer(buttons);
}

function renderReviewList() {
  if (!reviewList) return;
  reviewList.innerHTML = "";

  activeQuestions.forEach((q, idx) => {
    const entry = quizState.responses[idx];
    const timedOut = Boolean(entry && entry.timedOut);
    const userAnswer = timedOut
      ? "Temps écoulé"
      : entry && entry.selectedIndex !== null
        ? q.options[entry.selectedIndex]
        : "Aucune";
    const correctAnswer = q.options[q.correctIndex];
    const isCorrect = Boolean(entry && entry.isCorrect);

    const li = document.createElement("li");
    li.className = `review-item ${isCorrect ? "ok" : "err"}`;

    const status = document.createElement("div");
    status.className = "review-status";
    status.textContent = `Q${idx + 1} — ${isCorrect ? "Correct" : "Incorrect"}`;

    const detail = document.createElement("div");
    detail.textContent = isCorrect
      ? `Ta réponse : ${userAnswer}`
      : `Ta réponse : ${userAnswer} | Bonne réponse : ${correctAnswer}`;

    li.append(status, detail);
    reviewList.appendChild(li);
  });
}

function showResults() {
  stopTimer();
  quizCard.classList.add("hidden");
  quizActions.classList.add("hidden");
  resultCard.classList.remove("hidden");

  const total = activeQuestions.length;
  const score = calculateScore();
  const percentage = Math.round((score / total) * 100);

  quizState.score = score;
  if (score > quizState.bestScore) {
    quizState.bestScore = score;
    localStorage.setItem(BEST_SCORE_KEY, String(score));
  }

  progressText.textContent = `Terminé (${total} / ${total})`;
  bestScoreText.textContent = `Record : ${quizState.bestScore} / ${total}`;
  progressBar.style.width = "100%";

  finalScore.textContent = `${score} / ${total} (${percentage}%)`;
  if (score === total) {
    finalMessage.textContent = "Sans faute ! Réflexes d'analyste SOC confirmés.";
  } else if (score >= Math.ceil(total * 0.6)) {
    finalMessage.textContent = "Très bon niveau. Encore quelques détails à affiner.";
  } else {
    finalMessage.textContent = "Bon début ! Relis les explications et réessaie.";
  }

  renderReviewList();
}

function restartQuiz(shouldShuffle = false) {
  stopTimer();
  activeQuestions = shouldShuffle ? shuffleArray(baseQuestions) : [...baseQuestions];

  quizState.currentIndex = 0;
  quizState.score = 0;
  quizState.timeLeft = QUESTION_TIME_SECONDS;
  quizState.selectedIndex = null;
  quizState.answered = false;
  quizState.responses = [];

  if (reviewList) reviewList.innerHTML = "";
  resultCard.classList.add("hidden");
  quizCard.classList.remove("hidden");
  quizActions.classList.remove("hidden");

  renderQuestion();
}

nextBtn.addEventListener("click", () => {
  if (!quizState.answered) return;

  if (quizState.currentIndex < activeQuestions.length - 1) {
    quizState.currentIndex += 1;
    renderQuestion();
  } else {
    showResults();
  }
});

shuffleBtn.addEventListener("click", () => restartQuiz(true));
restartBtn.addEventListener("click", () => restartQuiz(false));

renderQuestion();
