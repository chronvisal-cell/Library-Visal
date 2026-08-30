import React from 'react';
import { Lesson } from '../../types';
import { MathView } from '../MathView';

interface LessonDetailModalProps {
  lesson: Lesson | null;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (lessonId: string) => void;
  onShowToast: (msg: string) => void;
}

export const LessonDetailModal: React.FC<LessonDetailModalProps> = ({
  lesson,
  isSaved,
  onClose,
  onToggleSave,
  onShowToast,
}) => {
  if (!lesson) return null;

  return (
    <div className="fixed inset-0 z-50 bg-neutral-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white dark:bg-neutral-900 w-full max-w-3xl max-h-[90vh] rounded-[2.5rem] border border-neutral-200 dark:border-neutral-800 shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-6 border-b border-neutral-100 dark:border-neutral-800 flex items-center justify-between bg-neutral-50/50 dark:bg-neutral-950/40">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-neutral-950 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-white flex items-center justify-center text-xl shadow-xs">
              📚
            </div>
            <div>
              <span className="text-xs font-semibold px-3 py-0.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700">
                {lesson.levelName} • {lesson.topicName}
              </span>
              <h3 className="font-bold text-lg sm:text-xl text-neutral-900 dark:text-neutral-100 mt-1">
                {lesson.title}
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 cursor-pointer font-bold"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 custom-scrollbar text-xs sm:text-sm">
          {/* Author & Overview */}
          <div className="p-5 rounded-[2rem] bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-200 dark:border-neutral-800">
            <div className="flex items-center justify-between text-xs text-neutral-500 mb-2">
              <span>
                អ្នករៀបរៀង៖ <b className="text-neutral-900 dark:text-neutral-100">{lesson.author}</b>
              </span>
              <span className="bg-emerald-50 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60 px-3 py-0.5 rounded-full text-[10px] font-bold">
                MoEYS Standard
              </span>
            </div>
            <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed text-sm">{lesson.desc}</p>
          </div>

          {/* Key Formulas Section */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
              <span>📐</span> រូបមន្តគន្លឹះសំខាន់ៗ (Key Formulas)
            </h4>
            <div className="grid grid-cols-1 gap-3">
              {lesson.formulas.map((formula, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-neutral-50 dark:bg-neutral-950/60 rounded-[1.5rem] border border-neutral-200 dark:border-neutral-800 text-center font-mono overflow-x-auto shadow-xs"
                >
                  <MathView content={`$$${formula}$$`} />
                </div>
              ))}
            </div>
          </div>

          {/* Example and Detailed Solution */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
              <span>💡</span> គំរូលំហាត់ និងដំណោះស្រាយលម្អិត
            </h4>
            <div className="p-5 rounded-[2rem] bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-200 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200 leading-relaxed">
              <MathView content={lesson.example} />
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t border-neutral-100 dark:border-neutral-800 bg-white dark:bg-neutral-900 flex items-center justify-between">
          <button
            onClick={() => {
              onToggleSave(lesson.id);
              onShowToast(
                isSaved
                  ? '🗑️ បានដកចេញពីឯកសារ Offline'
                  : '💾 បានរក្សាទុកសម្រាប់អាន Offline ជោគជ័យ!'
              );
            }}
            className={`px-5 py-2.5 rounded-full text-xs font-semibold transition flex items-center gap-2 cursor-pointer ${
              isSaved
                ? 'bg-amber-400 text-neutral-950 hover:bg-amber-300 font-bold'
                : 'bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-200'
            }`}
          >
            <span>{isSaved ? '★ រក្សាទុករួច (Saved)' : '☆ រក្សាទុក Offline'}</span>
          </button>

          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-neutral-900 dark:bg-neutral-100 hover:bg-neutral-800 dark:hover:bg-neutral-200 text-white dark:text-neutral-950 rounded-full text-xs font-semibold shadow-xs cursor-pointer transition"
          >
            បិទ
          </button>
        </div>
      </div>
    </div>
  );
};
