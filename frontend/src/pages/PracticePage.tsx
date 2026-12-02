import { useEffect, useState } from 'react';
import { api } from '../api/client';
import { QUIZ_DECKS } from '../data/mockData';
import type { CourseBadgeTone, QuizDeck } from '../types/eduspark';

const BADGE_CLASSES: Record<CourseBadgeTone, string> = {
  sky: 'bg-sky-blue text-light-on-secondary-container',
  lavender: 'bg-soft-lavender text-light-on-primary-container',
  mint: 'bg-mint-green text-light-on-tertiary-container',
  peach: 'bg-soft-peach text-warning',
};

export function PracticePage() {
  const [decks, setDecks] = useState<QuizDeck[]>(QUIZ_DECKS);
  const [activeDeckId, setActiveDeckId] = useState(QUIZ_DECKS[0].id);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    let cancelled = false;
    void api
      .getQuizzes()
      .then((res) => {
        if (!cancelled && res.decks.length > 0) {
          setDecks(res.decks);
        }
      })
      .catch(() => {
        // Keep static decks when offline
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const activeDeck = decks.find((deck) => deck.id === activeDeckId) ?? decks[0];
  const currentQuestion = activeDeck.questions[questionIndex];

  const selectDeck = (deckId: string) => {
    setActiveDeckId(deckId);
    setQuestionIndex(0);
    setSelectedOption(null);
    setAnswers([]);
    setScore(0);
    setFinished(false);
  };

  const handleChooseOption = (idx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    setAnswers((prev) => [...prev, idx]);
    if (idx === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (questionIndex + 1 < activeDeck.questions.length) {
      setQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
      void api.submitQuiz(activeDeck.id, answers).catch(() => {
        // Local score already displayed
      });
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="flex flex-col gap-2">
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-mint-green px-3 py-1 font-label text-label-sm text-light-on-tertiary-container">
          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
            quiz
          </span>
          Practice &amp; Quizzes
        </span>
        <h1 className="font-headline text-headline-lg-mobile text-dark-text lg:text-headline-lg">
          Reinforce Every Concept Without Stress
        </h1>
        <p className="max-w-prose font-body text-body-md text-muted-text">
          Pick a short practice deck below and get immediate, mentor-style explanations after every
          answer.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Deck Selector */}
        <aside className="flex flex-col gap-3 lg:col-span-4">
          {decks.map((deck) => {
            const active = deck.id === activeDeck.id;
            return (
              <button
                key={deck.id}
                type="button"
                onClick={() => selectDeck(deck.id)}
                className={`flex flex-col gap-2 rounded-lg border p-4 text-left transition-colors ${
                  active
                    ? 'border-light-primary bg-soft-lavender/60 shadow-sm'
                    : 'border-border-subtle bg-pure-white hover:bg-light-surface-container-low'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-label text-label-sm ${
                      BADGE_CLASSES[deck.badgeTone]
                    }`}
                  >
                    {deck.category}
                  </span>
                  <span className="font-mono text-mono-sm text-muted-text tabular-nums">
                    {deck.estimatedMinutes} min
                  </span>
                </div>
                <p className="font-title text-title-md text-dark-text">{deck.title}</p>
                <p className="font-body text-body-sm text-muted-text tabular-nums">
                  {deck.difficulty} · {deck.questions.length} Questions
                </p>
              </button>
            );
          })}
        </aside>

        {/* Interactive Quiz Runner */}
        <section className="rounded-xl border border-border-subtle bg-pure-white p-6 shadow-sm lg:col-span-8 lg:p-8">
          {finished ? (
            <div className="flex flex-col items-center py-8 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-mint-green text-light-on-tertiary-container">
                <span className="material-symbols-outlined text-headline-lg" aria-hidden="true">
                  workspace_premium
                </span>
              </span>
              <h2 className="mt-4 font-headline text-headline-md text-dark-text">
                Practice Complete!
              </h2>
              <p className="mt-2 font-body text-body-lg text-muted-text tabular-nums">
                You scored {score} out of {activeDeck.questions.length} on {activeDeck.title}.
              </p>
              <button
                type="button"
                onClick={() => selectDeck(activeDeck.id)}
                className="mt-6 rounded-md bg-light-primary px-6 py-3 font-label text-label-lg text-light-on-primary hover:bg-light-secondary"
              >
                Retry This Deck
              </button>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between border-b border-border-subtle pb-4">
                <p className="font-label text-label-md text-light-primary">{activeDeck.title}</p>
                <span className="font-mono text-mono-sm text-muted-text tabular-nums">
                  Question {questionIndex + 1} of {activeDeck.questions.length}
                </span>
              </div>

              <h2 className="mt-6 font-title text-title-lg text-dark-text">
                {currentQuestion.prompt}
              </h2>

              <div className="mt-6 flex flex-col gap-3">
                {currentQuestion.options.map((option, idx) => {
                  const isAnswered = selectedOption !== null;
                  const isCorrect = idx === currentQuestion.correctIndex;
                  const isChosen = idx === selectedOption;

                  let stateClasses =
                    'border-border-subtle bg-pure-white text-dark-text hover:bg-light-surface-container-low';
                  if (isAnswered && isCorrect) {
                    stateClasses =
                      'border-success bg-mint-green text-light-on-tertiary-container';
                  } else if (isAnswered && isChosen && !isCorrect) {
                    stateClasses = 'border-light-error bg-soft-peach text-light-error';
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleChooseOption(idx)}
                      className={`flex items-center justify-between rounded-lg border px-4 py-3.5 text-left font-body text-body-md transition-colors ${stateClasses}`}
                    >
                      <span>{option}</span>
                      {isAnswered && isCorrect && (
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          check_circle
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedOption !== null && (
                <div className="mt-6 rounded-lg border border-border-subtle bg-light-surface-container-low p-4">
                  <p className="font-label text-label-md text-dark-text">Explanation</p>
                  <p className="mt-1 font-body text-body-sm text-muted-text">
                    {currentQuestion.explanation}
                  </p>
                  <div className="mt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={handleNext}
                      className="rounded-md bg-light-primary px-5 py-2.5 font-label text-label-md text-light-on-primary hover:bg-light-secondary"
                    >
                      {questionIndex + 1 < activeDeck.questions.length
                        ? 'Next Question'
                        : 'View Results'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
