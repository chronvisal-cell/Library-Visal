import React from 'react';
import { Lesson } from '../types';
import { MathView } from './MathView';

interface OfflineViewProps {
  savedLessons: Lesson[];
  onOpenLessonDetail: (lesson: Lesson) => void;
  onRemoveSavedLesson: (lessonId: string) => void;
  onGoToLibrary: () => void;
}

export const OfflineView: React.FC<OfflineViewProps> = ({
  savedLessons,
  onOpenLessonDetail,
  onRemoveSavedLesson,
  onGoToLibrary,
}) => {
  return (
    <section className="space-y-6">
      <div className="bg-white dark:bg-neutral-900 rounded-[2.5rem] border border-neutral-200 dark:border-neutral-800 p-8 sm:p-10 shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b border-neutral-100 dark:border-neutral-800 mb-6 gap-4">
          <div>
            <span className="text-xs uppercase tracking-widest bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-700 px-3.5 py-1 rounded-full font-semibold">
              Local Storage
            </span>
            <h3 className="font-bold text-2xl text-neutral-900 dark:text-neutral-100 flex items-center gap-2 mt-2">
              <span>💾</span> មេរៀនដែលបានរក្សាទុក (Offline Ready)
            </h3>
            <p className="text-xs sm:text-sm text-neutral-500 mt-1">
              អ្នកអាចអានមេរៀនទាំងនេះបានគ្រប់ពេលវេលា ទោះបីគ្មានអ៊ីនធឺណិតក៏ដោយ
            </p>
          </div>
          <span className="text-xs font-semibold px-4 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60">
            {savedLessons.length} មេរៀន
          </span>
        </div>

        {savedLessons.length === 0 ? (
          <div className="text-center py-16 bg-neutral-50 dark:bg-neutral-950/40 rounded-[2rem] border border-neutral-200 dark:border-neutral-800/80">
            <span className="text-4xl">📂</span>
            <p className="text-sm text-neutral-500 mt-3">
              អ្នកមិនទាន់បានរក្សាទុកមេរៀនណាមួយសម្រាប់ Offline នៅឡើយទេ។
            </p>
            <button
              onClick={onGoToLibrary}
              className="mt-4 px-5 py-2 bg-neutral-900 dark:bg-neutral-100 hover:bg-neutral-800 dark:hover:bg-neutral-200 text-white dark:text-neutral-950 rounded-full text-xs font-semibold shadow-xs cursor-pointer transition"
            >
              📚 ចូលទៅកាន់បណ្ណាល័យមេរៀន
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {savedLessons.map((les) => {
              const mainFormula = les.formulas[0] || '\\dots';
              return (
                <div
                  key={les.id}
                  className="p-6 rounded-[2rem] border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 flex flex-col justify-between hover:border-emerald-500/50 hover:shadow-md transition group"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs mb-3">
                      <span className="bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 px-3 py-0.5 rounded-full font-semibold border border-neutral-200 dark:border-neutral-700">
                        {les.levelName}
                      </span>
                      <button
                        onClick={() => onRemoveSavedLesson(les.id)}
                        className="text-rose-500 hover:text-rose-600 text-xs font-semibold cursor-pointer"
                      >
                        លុបចេញ 🗑️
                      </button>
                    </div>
                    <h4
                      onClick={() => onOpenLessonDetail(les)}
                      className="font-bold text-base text-neutral-900 dark:text-neutral-100 group-hover:text-emerald-500 transition cursor-pointer"
                    >
                      {les.title}
                    </h4>
                    <p className="text-xs text-neutral-500 mt-1 line-clamp-2 leading-relaxed">{les.desc}</p>
                    <div className="my-3 p-3 bg-neutral-50 dark:bg-neutral-950/60 rounded-xl text-center font-mono text-xs border border-neutral-100 dark:border-neutral-800">
                      <MathView content={`$$${mainFormula}$$`} />
                    </div>
                  </div>
                  <button
                    onClick={() => onOpenLessonDetail(les)}
                    className="w-full mt-3 py-2 bg-neutral-900 dark:bg-neutral-100 hover:bg-neutral-800 dark:hover:bg-neutral-200 text-white dark:text-neutral-950 rounded-full text-xs font-semibold transition cursor-pointer"
                  >
                    អានមេរៀន Offline →
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
