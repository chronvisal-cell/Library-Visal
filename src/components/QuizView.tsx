import React, { useState } from 'react';
import { QuizQuestion } from '../types';
import { MathView } from './MathView';
import confetti from 'canvas-confetti';

interface QuizViewProps {
  quizzes: QuizQuestion[];
  onAddXP: (amount: number) => void;
  onOpenAddQuiz: () => void;
  onFinishQuiz: () => void;
  onShowToast: (msg: string) => void;
}

export const QuizView: React.FC<QuizViewProps> = ({
  quizzes,
  onAddXP,
  onOpenAddQuiz,
  onFinishQuiz,
  onShowToast,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);

  if (quizzes.length === 0) {
    return (
      <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 max-w-xl mx-auto p-6">
        <span className="text-4xl">🎯</span>
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mt-2">
          មិនទាន់មានសំណួរ Quiz នៅឡើយទេ
        </h3>
        <p className="text-xs text-slate-400 mt-1">
          លោកគ្រូ ជ្រុន វិសាល ឬ Admin អាចបន្ថែមសំណួរ Quiz ថ្មីបាន
        </p>
        <button
          onClick={onOpenAddQuiz}
          className="mt-4 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-semibold shadow cursor-pointer"
        >
          ➕ បញ្ចូល Quiz ថ្មី
        </button>
      </div>
    );
  }

  const currentQ = quizzes[currentIndex] || quizzes[0];
  const progressPercent = ((currentIndex + 1) / quizzes.length) * 100;

  const handleSelectOption = (idx: number) => {
    if (isAnswered) return;

    setSelectedOption(idx);
    setIsAnswered(true);

    const isCorrect = currentQ.options[idx]?.correct;
    if (isCorrect) {
      setScore((s) => s + 1);
      onAddXP(20);
      onShowToast('🎉 ត្រឹមត្រូវ! +20 XP');
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.7 },
        });
      } catch {}
    } else {
      onShowToast('❌ មិនទាន់ត្រឹមត្រូវទេ! សូមពិនិត្យការពន្យល់ខាងក្រោម');
    }
  };

  const handleNext = () => {
    if (currentIndex < quizzes.length - 1) {
      setCurrentIndex((i) => i + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      onShowToast(`🏆 អ្នកបានបញ្ចប់ Quiz! ឆ្លើយត្រូវ ${score + (currentQ.options[selectedOption || 0]?.correct ? 1 : 0)} នៃ ${quizzes.length}`);
      onFinishQuiz();
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    onShowToast('🔄 បានចាប់ផ្តើម Quiz ឡើងវិញ');
  };

  return (
    <section className="space-y-6 max-w-3xl mx-auto">
      {/* Quiz Bento Header Banner */}
      <div className="bg-white dark:bg-neutral-900 rounded-[2.5rem] border border-neutral-200 dark:border-neutral-800 p-8 sm:p-10 text-neutral-900 dark:text-neutral-100 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative overflow-hidden">
        <div className="z-10">
          <span className="text-xs uppercase tracking-widest bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-700 px-3.5 py-1 rounded-full font-semibold">
            Interactive Assessment
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mt-3">
            លំហាត់អនុវត្តន៍ និង Quiz គណិតវិទ្យា
          </h2>
          <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 mt-1 max-w-md">
            ឆ្លើយសំណួរដើម្បីសន្សំពិន្ទុ XP និងពិនិត្យមើលដំណោះស្រាយលម្អិតមួយជំហានៗ
          </p>
        </div>
        <div className="flex items-center gap-2 z-10">
          <button
            onClick={onOpenAddQuiz}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-full text-xs transition shadow-xs cursor-pointer"
          >
            ➕ បញ្ចូល Quiz
          </button>
          <button
            onClick={handleRestart}
            className="px-4 py-2 rounded-full bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 border border-neutral-200 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200 transition text-xs font-semibold flex items-center gap-1 cursor-pointer"
          >
            <span>🔄 ចាប់ផ្តើមឡើងវិញ</span>
          </button>
        </div>
        <div className="absolute -right-16 -top-16 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Quiz Interactive Bento Card */}
      <div className="bg-white dark:bg-neutral-900 rounded-[2.5rem] border border-neutral-200 dark:border-neutral-800 p-8 shadow-sm space-y-6">
        {/* Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-neutral-500 font-semibold">
            <span>
              សំណួរទី <span className="text-indigo-600 dark:text-indigo-400 font-bold">{currentIndex + 1}</span> នៃ{' '}
              <span>{quizzes.length}</span>
            </span>
            <div className="space-x-1.5">
              <span className="bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-200 dark:border-indigo-800/60 text-indigo-600 dark:text-indigo-400 px-2.5 py-0.5 rounded-full">
                {currentQ.level}
              </span>
              <span className="bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400 px-2.5 py-0.5 rounded-full">
                {currentQ.topic}
              </span>
            </div>
          </div>
          <div className="w-full bg-neutral-100 dark:bg-neutral-800 h-2.5 rounded-full overflow-hidden">
            <div
              className="bg-indigo-500 h-full rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Question Text */}
        <div className="py-2">
          <h3 className="text-base sm:text-xl font-bold text-neutral-900 dark:text-neutral-100 leading-relaxed">
            <MathView content={currentQ.question} />
          </h3>
        </div>

        {/* Dynamic Options */}
        <div className="space-y-3">
          {currentQ.options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            let btnStyle =
              'border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950/50 hover:border-indigo-500/60 text-neutral-800 dark:text-neutral-200';

            if (isAnswered) {
              if (opt.correct) {
                btnStyle =
                  'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold';
              } else if (isSelected) {
                btnStyle =
                  'border-rose-500 bg-rose-50 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300 line-through';
              } else {
                btnStyle = 'opacity-50 border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950/20';
              }
            }

            return (
              <button
                key={idx}
                onClick={() => handleSelectOption(idx)}
                disabled={isAnswered}
                className={`w-full text-left p-4.5 rounded-2xl border font-medium text-xs sm:text-sm transition flex items-center justify-between cursor-pointer ${btnStyle}`}
              >
                <div className="flex-1 mr-2">
                  <MathView content={opt.text} />
                </div>
                <span
                  className={`w-6 h-6 rounded-full border flex items-center justify-center text-xs shrink-0 font-bold ${
                    isAnswered && opt.correct
                      ? 'border-emerald-500 text-emerald-600 bg-emerald-100 dark:bg-emerald-900'
                      : isAnswered && isSelected
                      ? 'border-rose-500 text-rose-600 bg-rose-100 dark:bg-rose-900'
                      : 'border-neutral-300 dark:border-neutral-700 text-transparent'
                  }`}
                >
                  {isAnswered && opt.correct ? '✓' : isAnswered && isSelected ? '✕' : ''}
                </span>
              </button>
            );
          })}
        </div>

        {/* Explanation Box */}
        {isAnswered && (
          <div className="p-5 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900/60 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 space-y-2 animate-in fade-in duration-200">
            <div className="font-bold flex items-center gap-1.5 text-indigo-600 dark:text-indigo-400">
              <span>{currentQ.options[selectedOption || 0]?.correct ? '✅' : '💡'}</span>
              <span>
                {currentQ.options[selectedOption || 0]?.correct
                  ? 'ចម្លើយត្រឹមត្រូវ! (Correct)'
                  : 'ដំណោះស្រាយ និងការពន្យល់លម្អិត៖'}
              </span>
            </div>
            <div className="leading-relaxed">
              <MathView content={currentQ.explanation} />
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 flex justify-between items-center">
          <span className="text-xs text-neutral-500">💡 ឆ្លើយត្រូវមួយសំណួរទទួលបាន +20 XP</span>
          <button
            onClick={handleNext}
            disabled={!isAnswered}
            className="px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 disabled:bg-neutral-200 dark:disabled:bg-neutral-800 disabled:text-neutral-400 text-white transition shadow-xs cursor-pointer disabled:cursor-not-allowed"
          >
            {currentIndex < quizzes.length - 1 ? 'សំណួរបន្ទាប់ (Next) →' : 'បញ្ចប់ Quiz 🏆'}
          </button>
        </div>
      </div>
    </section>
  );
};
