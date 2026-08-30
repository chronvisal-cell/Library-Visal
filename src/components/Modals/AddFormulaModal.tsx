import React, { useState } from 'react';
import { Lesson } from '../../types';
import { MathView } from '../MathView';

interface AddFormulaModalProps {
  isOpen: boolean;
  lessons: Lesson[];
  onClose: () => void;
  onAddFormula: (targetLessonId: string, formula: string) => void;
  onShowToast: (msg: string) => void;
}

export const AddFormulaModal: React.FC<AddFormulaModalProps> = ({
  isOpen,
  lessons,
  onClose,
  onAddFormula,
  onShowToast,
}) => {
  const [selectedLessonId, setSelectedLessonId] = useState(lessons[0]?.id || '');
  const [formulaInput, setFormulaInput] = useState('');

  if (!isOpen) return null;

  const insertShortcut = (code: string) => {
    setFormulaInput((prev) => prev + code);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formulaInput.trim()) {
      onShowToast('⚠️ សូមបញ្ចូលកូដរូបមន្ត KaTeX!');
      return;
    }
    const target = selectedLessonId || lessons[0]?.id;
    if (!target) {
      onShowToast('⚠️ មិនមានមេរៀនត្រូវបានជ្រើសរើស!');
      return;
    }
    onAddFormula(target, formulaInput.trim());
    setFormulaInput('');
    onShowToast('✅ បានបន្ថែមរូបមន្តទៅក្នុងមេរៀនជោគជ័យ!');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-neutral-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white dark:bg-neutral-900 w-full max-w-lg rounded-[2.5rem] border border-neutral-200 dark:border-neutral-800 shadow-2xl p-8 relative animate-in fade-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 cursor-pointer font-bold"
        >
          ✕
        </button>

        <div className="flex items-center gap-3.5 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-neutral-950 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-white flex items-center justify-center text-xl shadow-xs">
            📐
          </div>
          <div>
            <h3 className="font-bold text-lg text-neutral-900 dark:text-neutral-100">
              បន្ថែមរូបមន្តគណិតវិទ្យាថ្មី (Add Formula)
            </h3>
            <p className="text-xs text-neutral-500">បន្ថែមរូបមន្ត KaTeX ទៅកាន់មេរៀនដែលបានជ្រើសរើស</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
              ជ្រើសរើសមេរៀន *
            </label>
            <select
              value={selectedLessonId}
              onChange={(e) => setSelectedLessonId(e.target.value)}
              className="w-full px-4 py-2.5 text-xs sm:text-sm bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-200 dark:border-neutral-800 rounded-full focus:ring-2 focus:ring-emerald-500 focus:outline-none text-neutral-900 dark:text-neutral-100"
            >
              {lessons.map((les) => (
                <option key={les.id} value={les.id}>
                  {les.title} ({les.levelName})
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                កូដរូបមន្ត KaTeX / LaTeX *
              </label>
              <div className="flex gap-1 text-[10px]">
                <button
                  type="button"
                  onClick={() => insertShortcut('\\frac{a}{b}')}
                  className="px-2 py-0.5 bg-neutral-100 dark:bg-neutral-800 rounded-full hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300 cursor-pointer"
                >
                  ប្រភាគ \frac
                </button>
                <button
                  type="button"
                  onClick={() => insertShortcut('\\sqrt{x}')}
                  className="px-2 py-0.5 bg-neutral-100 dark:bg-neutral-800 rounded-full hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300 cursor-pointer"
                >
                  ឫស \sqrt
                </button>
                <button
                  type="button"
                  onClick={() => insertShortcut('\\int_{a}^{b}')}
                  className="px-2 py-0.5 bg-neutral-100 dark:bg-neutral-800 rounded-full hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300 cursor-pointer"
                >
                  អាំងតេក្រាល \int
                </button>
              </div>
            </div>
            <textarea
              rows={3}
              required
              value={formulaInput}
              onChange={(e) => setFormulaInput(e.target.value)}
              placeholder="ឧ. \lim_{x \to 0} \frac{\sin x}{x} = 1"
              className="w-full font-mono px-4 py-3 text-xs sm:text-sm bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-200 dark:border-neutral-800 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:outline-none text-neutral-900 dark:text-neutral-100"
            />
          </div>

          {/* Formula Live Preview */}
          <div className="p-4 bg-neutral-50 dark:bg-neutral-950/60 rounded-[1.5rem] border border-neutral-200 dark:border-neutral-800">
            <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold block mb-1">
              Live Preview (រូបមន្តជាក់ស្តែង):
            </span>
            <div className="text-center py-2 text-base font-mono overflow-x-auto">
              <MathView content={`$$${formulaInput || '\\dots'}$$`} />
            </div>
          </div>

          <div className="flex justify-end gap-2.5 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 rounded-full text-xs font-semibold cursor-pointer"
            >
              បោះបង់
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-neutral-900 dark:bg-neutral-100 hover:bg-neutral-800 dark:hover:bg-neutral-200 text-white dark:text-neutral-950 rounded-full text-xs font-semibold shadow-xs cursor-pointer transition"
            >
              ✅ បន្ថែមរូបមន្ត
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
