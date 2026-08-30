import React, { useState } from 'react';
import { QuizQuestion } from '../../types';

interface AddQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddQuiz: (quiz: QuizQuestion) => void;
  onShowToast: (msg: string) => void;
}

export const AddQuizModal: React.FC<AddQuizModalProps> = ({
  isOpen,
  onClose,
  onAddQuiz,
  onShowToast,
}) => {
  const [level, setLevel] = useState('ថ្នាក់ទី១២ (បាក់ឌុប)');
  const [topic, setTopic] = useState('');
  const [question, setQuestion] = useState('');
  const [explanation, setExplanation] = useState('');
  const [options, setOptions] = useState([
    { text: 'A. ', correct: true },
    { text: 'B. ', correct: false },
    { text: 'C. ', correct: false },
    { text: 'D. ', correct: false },
  ]);

  if (!isOpen) return null;

  const handleOptionTextChange = (index: number, val: string) => {
    setOptions((prev) => {
      const next = [...prev];
      next[index].text = val;
      return next;
    });
  };

  const handleSetCorrectOption = (index: number) => {
    setOptions((prev) =>
      prev.map((opt, i) => ({
        ...opt,
        correct: i === index,
      }))
    );
  };

  const addOptionRow = () => {
    const letters = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
    const letter = letters[options.length] || `Option ${options.length + 1}`;
    setOptions((prev) => [...prev, { text: `${letter}. `, correct: false }]);
  };

  const removeOptionRow = (index: number) => {
    if (options.length <= 2) {
      onShowToast('⚠️ ត្រូវមានយ៉ាងហោចណាស់ ២ ជម្រើសចម្លើយ!');
      return;
    }
    setOptions((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || !topic.trim() || !explanation.trim()) {
      onShowToast('⚠️ សូមបំពេញព័ត៌មានសំណួរឱ្យបានគ្រប់ជ្រុងជ្រោយ!');
      return;
    }

    const validOptions = options.map((opt) => ({
      text: opt.text.trim(),
      correct: opt.correct,
    }));

    if (validOptions.some((o) => !o.text)) {
      onShowToast('⚠️ សូមកុំទុកជម្រើសចម្លើយទទេ!');
      return;
    }

    const newQuiz: QuizQuestion = {
      id: `quiz-${Date.now()}`,
      level,
      topic: topic.trim(),
      question: question.trim(),
      options: validOptions,
      explanation: explanation.trim(),
    };

    onAddQuiz(newQuiz);
    onShowToast('🎉 បានបញ្ចូលសំណួរ Quiz ថ្មីជោគជ័យ!');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-neutral-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white dark:bg-neutral-900 w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-[2.5rem] border border-neutral-200 dark:border-neutral-800 shadow-2xl p-8 relative custom-scrollbar animate-in fade-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 cursor-pointer font-bold"
        >
          ✕
        </button>

        <div className="flex items-center gap-3.5 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-neutral-950 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-white flex items-center justify-center text-xl shadow-xs">
            🎯
          </div>
          <div>
            <h3 className="font-bold text-lg text-neutral-900 dark:text-neutral-100">
              បញ្ចូល Quiz / លំហាត់អនុវត្តន៍ថ្មី
            </h3>
            <p className="text-xs text-neutral-500">
              បង្កើតសំណួរពហុជ្រើសរើសជាមួយ KaTeX និងជម្រើសចម្លើយមិនកំណត់
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold mb-1.5 text-neutral-700 dark:text-neutral-300">
                កម្រិតថ្នាក់ *
              </label>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                className="w-full px-4 py-2.5 bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-200 dark:border-neutral-800 rounded-full focus:ring-2 focus:ring-emerald-500 focus:outline-none text-neutral-900 dark:text-neutral-100"
              >
                <option value="ថ្នាក់ទី១២ (បាក់ឌុប)">ថ្នាក់ទី១២ (បាក់ឌុប)</option>
                <option value="ថ្នាក់ទី១១">ថ្នាក់ទី១១</option>
                <option value="ថ្នាក់ទី១០">ថ្នាក់ទី១០</option>
                <option value="ថ្នាក់ទី៩">ថ្នាក់ទី៩</option>
                <option value="ថ្នាក់ទី៨">ថ្នាក់ទី៨</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold mb-1.5 text-neutral-700 dark:text-neutral-300">
                ប្រធានបទ *
              </label>
              <input
                type="text"
                required
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="ឧ. អាំងតេក្រាល"
                className="w-full px-4 py-2.5 bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-200 dark:border-neutral-800 rounded-full focus:ring-2 focus:ring-emerald-500 focus:outline-none text-neutral-900 dark:text-neutral-100"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold mb-1.5 text-neutral-700 dark:text-neutral-300">
              សំណួរ (KaTeX / LaTeX Code) *
            </label>
            <textarea
              rows={2}
              required
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="ឧ. គណនាអាំងតេក្រាល \int (3x^2) dx"
              className="w-full font-mono px-4 py-3 bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-200 dark:border-neutral-800 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:outline-none text-neutral-900 dark:text-neutral-100"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="font-semibold text-neutral-700 dark:text-neutral-300">
                ជម្រើសចម្លើយទាំងឡាយ (ជ្រើសរើសចម្លើយដែលត្រឹមត្រូវ) *
              </label>
              <button
                type="button"
                onClick={addOptionRow}
                className="px-3 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 rounded-full text-[11px] font-bold cursor-pointer"
              >
                ➕ បន្ថែមជម្រើសចម្លើយទៀត
              </button>
            </div>
            <div className="space-y-2">
              {options.map((opt, idx) => (
                <div key={idx} className="flex items-center gap-2.5">
                  <input
                    type="radio"
                    name="quiz-correct-opt"
                    checked={opt.correct}
                    onChange={() => handleSetCorrectOption(idx)}
                    title="ជ្រើសរើសចម្លើយត្រឹមត្រូវ"
                    className="accent-emerald-500 w-4 h-4 cursor-pointer"
                  />
                  <input
                    type="text"
                    required
                    value={opt.text}
                    onChange={(e) => handleOptionTextChange(idx, e.target.value)}
                    placeholder={`ជម្រើស ${idx + 1}`}
                    className="flex-1 px-4 py-2 bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-200 dark:border-neutral-800 rounded-full font-mono text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none text-neutral-900 dark:text-neutral-100"
                  />
                  <button
                    type="button"
                    onClick={() => removeOptionRow(idx)}
                    className="text-neutral-400 hover:text-rose-500 text-xs px-2 cursor-pointer font-bold"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div>
            <label className="block font-semibold mb-1.5 text-neutral-700 dark:text-neutral-300">
              ការពន្យល់ដំណោះស្រាយលម្អិត *
            </label>
            <textarea
              rows={2}
              required
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
              placeholder="ការពន្យល់ KaTeX មួយជំហានៗ..."
              className="w-full px-4 py-3 bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-200 dark:border-neutral-800 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:outline-none text-neutral-900 dark:text-neutral-100"
            />
          </div>

          <div className="flex justify-end gap-2.5 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 rounded-full cursor-pointer font-semibold"
            >
              បោះបង់
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-neutral-900 dark:bg-neutral-100 hover:bg-neutral-800 dark:hover:bg-neutral-200 text-white dark:text-neutral-950 rounded-full font-semibold shadow-xs cursor-pointer transition"
            >
              ✅ រក្សាទុក Quiz
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
