import { useState } from 'react';
import questions from './donnees/question.js';

// Composant enfant : affiche une proposition de réponse
function BoutonChoix({ texte, selectionne, auClic }) {
  return (
    <button
      type="button"
      onClick={auClic}
      style={{
        display: 'block',
        width: '100%',
        textAlign: 'left',
        padding: '10px 14px',
        marginBottom: 8,
        borderRadius: 6,
        border: selectionne ? '2px solid #11634e' : '1px solid #666666',
        backgroundColor: selectionne ? '#d1fae5' : '#f1f5f9',
        color: '#111827',
        fontWeight: selectionne ? 'bold' : 'normal',
        cursor: 'pointer',
      }}
    >
      {texte}
    </button>
  );
}

export default function App() {
  // 1. Les mémoires (states) du quiz
  const [indexQuestion, setIndexQuestion] = useState(0);
  const [reponses, setReponses] = useState({});
  const [quizTermine, setQuizTermine] = useState(false);

  // 2. Valeurs calculées à partir des états actuels
  const questionActuelle = questions[indexQuestion];
  const reponseSelectionnee = reponses[indexQuestion];
  const estDerniereQuestion = indexQuestion === questions.length - 1;
  const precedentDesactive = indexQuestion === 0;
  const suivantDesactive = !reponseSelectionnee;

  // Style commun pour centrer, garder un fond clair lisible et s'adapter à l'écran
  const stylePage = {
    maxWidth: 600,
    margin: '24px auto',
    padding: 20,
    fontFamily: 'sans-serif',
    backgroundColor: '#ffffff',
    color: '#111827',
    borderRadius: 8,
  };

  // 3. Fonctions déclenchées par les clics
  function choisirReponse(option) {
    setReponses((anciennesReponses) => ({
      ...anciennesReponses,
      [indexQuestion]: option,
    }));
  }

  function allerPrecedent() {
    if (indexQuestion > 0) {
      setIndexQuestion((ancienIndex) => ancienIndex - 1);
    }
  }

  function allerSuivant() {
    if (!reponseSelectionnee) return;

    if (estDerniereQuestion) {
      setQuizTermine(true);
    } else {
      setIndexQuestion((ancienIndex) => ancienIndex + 1);
    }
  }

  function recommencerQuiz() {
    setIndexQuestion(0);
    setReponses({});
    setQuizTermine(false);
  }

  // 4. Écran de fin : calcule le score et affiche le résultat + Recommencer
  if (quizTermine) {
    let score = 0;

    for (let i = 0; i < questions.length; i++) {
      if (reponses[i] === questions[i].reponse) {
        score = score + 1;
      }
    }

    return (
      <main style={stylePage}>
        <h1 style={{ color: '#111827' }}>Résultats du quiz</h1>
        <p style={{ fontSize: 20, color: '#111827' }}>
          Votre score : <strong style={{ color: '#111827' }}>{score} / {questions.length}</strong>
        </p>
        <button
          type="button"
          onClick={recommencerQuiz}
          style={{
            padding: '10px 16px',
            backgroundColor: '#e2e8f0',
            color: '#111827',
            border: '1px solid #666666',
            borderRadius: 6,
            cursor: 'pointer',
          }}
        >
          Recommencer
        </button>
      </main>
    );
  }

  // 5. Écran de jeu
  return (
    <main style={stylePage}>
      <p style={{ color: '#111827' }}>
        Question {indexQuestion + 1} sur {questions.length}
      </p>
      <h2 style={{ color: '#111827' }}>{questionActuelle.question}</h2>

      {questionActuelle.choix.map((option) => {
        const estChoisie = reponseSelectionnee === option;

        return (
          <BoutonChoix
            key={option}
            texte={option}
            selectionne={estChoisie}
            auClic={() => choisirReponse(option)}
          />
        );
      })}

      <div style={{ marginTop: 16 }}>
        <button
          type="button"
          onClick={allerPrecedent}
          disabled={precedentDesactive}
          style={{
            padding: '8px 14px',
            marginRight: 8,
            backgroundColor: precedentDesactive ? '#e5e7eb' : '#e2e8f0',
            color: precedentDesactive ? '#9ca3af' : '#111827',
            border: '1px solid #9ca3af',
            borderRadius: 6,
            opacity: precedentDesactive ? 0.65 : 1,
            cursor: precedentDesactive ? 'not-allowed' : 'pointer',
          }}
        >
          Précédent
        </button>

        <button
          type="button"
          onClick={allerSuivant}
          disabled={suivantDesactive}
          style={{
            padding: '8px 14px',
            backgroundColor: suivantDesactive ? '#e5e7eb' : '#e2e8f0',
            color: suivantDesactive ? '#9ca3af' : '#111827',
            border: '1px solid #9ca3af',
            borderRadius: 6,
            opacity: suivantDesactive ? 0.65 : 1,
            cursor: suivantDesactive ? 'not-allowed' : 'pointer',
          }}
        >
          {estDerniereQuestion ? 'Terminer le quiz' : 'Suivant'}
        </button>
      </div>
    </main>
  );
}