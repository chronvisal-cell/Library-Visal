import React, { useState } from 'react';
import { GradeLevel, MathTopic, Lesson } from '../types';
import { MathView } from './MathView';

interface LessonLibraryViewProps {
  lessons: Lesson[];
  savedLessonIds: string[];
  searchQuery: string;
  onOpenUpload: () => void;
  onSelectDocTab: () => void;
  onOpenLessonDetail: (lesson: Lesson) => void;
  onToggleSaveLesson: (lessonId: string) => void;
}

export const LessonLibraryView: React.FC<LessonLibraryViewProps> = ({
  lessons,
  savedLessonIds,
  searchQuery,
  onOpenUpload,
  onSelectDocTab,
  onOpenLessonDetail,
  onToggleSaveLesson,
}) => {
  const [levelFilter, setLevelFilter] = useState<GradeLevel>('all');
  const [topicFilter, setTopicFilter] = useState<MathTopic>('all');

  const filteredLessons = lessons.filter((les) => {
    // Level filter
    if (levelFilter !== 'all' && les.level !== levelFilter) return false;
    // Topic filter
    if (topicFilter !== 'all' && les.topic !== topicFilter) return false;
    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const matchTitle = les.title.toLowerCase().includes(q);
      const matchDesc = les.desc.toLowerCase().includes(q);
      const matchLevel = les.levelName.toLowerCase().includes(q);
      const matchTopic = les.topicName.toLowerCase().includes(q);
      const matchAuthor = les.author.toLowerCase().includes(q);
      return matchTitle || matchDesc || matchLevel || matchTopic || matchAuthor;
    }
    return true;
  });

  return (
    <section className="space-y-6">
      {/* Hero Bento Banner */}
      <div className="relative overflow-hidden rounded-[2.5rem] bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 p-8 sm:p-10 shadow-sm">
        <div className="relative z-10 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <div className="inline-flex items-center gap-1.5 bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 px-3.5 py-1 rounded-full text-xs font-medium text-neutral-700 dark:text-neutral-300">
              <span>🇰🇭 MoEYS Standard Curriculum</span>
            </div>
            <div className="inline-flex items-center gap-1.5 bg-amber-400 text-neutral-950 px-3.5 py-1 rounded-full text-xs font-bold shadow-xs">
              <span>👨‍🏫 លោកគ្រូ ជ្រុន វិសាល (Lead Math Specialist)</span>
            </div>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight mb-3 text-neutral-900 dark:text-neutral-100">
            បណ្ណាល័យគណិតវិទ្យាឌីជីថលកម្ពុជា
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400 text-xs sm:text-sm leading-relaxed max-w-2xl">
            រៀបរៀង និងគ្រប់គ្រងដោយ <b>លោកគ្រូ ជ្រុន វិសាល</b> ដើម្បីជួយសិស្សានុសិស្សកម្ពុជារៀនរូបមន្ត
            គន្លឹះដោះស្រាយលំហាត់ និងត្រៀមប្រឡងឌីប្លូម & បាក់ឌុប ដោយឥតគិតថ្លៃ។
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <button
              onClick={onOpenUpload}
              className="bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold px-4 py-2.5 rounded-full text-xs sm:text-sm transition shadow-xs flex items-center gap-1.5 cursor-pointer"
            >
              <span>📤 បញ្ចូលឯកសារ</span>
            </button>
            <button
              onClick={onSelectDocTab}
              className="bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 border border-neutral-200 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200 font-semibold px-4 py-2.5 rounded-full text-xs sm:text-sm transition cursor-pointer"
            >
              📑 បណ្ណាល័យសៀវភៅ & PDF
            </button>
            <button
              onClick={() => setLevelFilter('bacii')}
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-4 py-2.5 rounded-full text-xs sm:text-sm transition cursor-pointer"
            >
              🎯 វិញ្ញាសាបាក់ឌុប
            </button>
          </div>
        </div>
        <div className="absolute -right-16 -bottom-16 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Filters Toolbar */}
      <div className="bg-white dark:bg-neutral-900 p-4 sm:p-5 rounded-[2rem] border border-neutral-200 dark:border-neutral-800 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        {/* Level Filters */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {[
            { id: 'all' as GradeLevel, label: 'ទាំងអស់' },
            { id: 'primary' as GradeLevel, label: 'បឋមសិក្សា (១-៦)' },
            { id: 'junior' as GradeLevel, label: 'អនុវិទ្យាល័យ (៧-៩)' },
            { id: 'high' as GradeLevel, label: 'វិទ្យាល័យ (១០-១២)' },
            { id: 'bacii' as GradeLevel, label: 'ត្រៀមបាក់ឌុប ⭐' },
          ].map((lvl) => (
            <button
              key={lvl.id}
              onClick={() => setLevelFilter(lvl.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                levelFilter === lvl.id
                  ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-950 shadow-xs'
                  : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700'
              }`}
            >
              {lvl.label}
            </button>
          ))}
        </div>

        {/* Topic Selector */}
        <div className="flex items-center gap-2 w-full md:w-auto">
          <label htmlFor="topic-filter-select" className="text-xs text-neutral-500 uppercase tracking-widest whitespace-nowrap">
            Topic:
          </label>
          <select
            id="topic-filter-select"
            value={topicFilter}
            onChange={(e) => setTopicFilter(e.target.value as MathTopic)}
            className="w-full md:w-auto px-3.5 py-1.5 text-xs bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-full focus:ring-2 focus:ring-indigo-500 focus:outline-none text-neutral-800 dark:text-neutral-200"
          >
            <option value="all">ប្រធានបទទាំងអស់</option>
            <option value="algebra">ពិជគណិត (Algebra)</option>
            <option value="geometry">ធរណីមាត្រ (Geometry)</option>
            <option value="trigonometry">ត្រីកោណមាត្រ (Trigonometry)</option>
            <option value="calculus">គណិតវិភាគ (Calculus)</option>
            <option value="statistics">ស្ថិតិ & ប្រូបាប (Probability)</option>
          </select>
        </div>
      </div>

      {/* Lessons Grid */}
      {filteredLessons.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-neutral-900 rounded-[2rem] border border-neutral-200 dark:border-neutral-800">
          <span className="text-4xl">🔍</span>
          <h3 className="text-base font-bold text-neutral-800 dark:text-neutral-200 mt-3">
            រកមិនឃើញមេរៀនដែលត្រូវនឹងលក្ខខណ្ឌស្វែងរក
          </h3>
          <p className="text-xs text-neutral-500 mt-1">សូមសាកល្បងជ្រើសរើសប្រធានបទ ឬកម្រិតថ្នាក់ផ្សេង</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredLessons.map((les) => {
            const isSaved = savedLessonIds.includes(les.id);
            const mainFormula = les.formulas[0] || '\\dots';
            return (
              <div
                key={les.id}
                className="bg-white dark:bg-neutral-900 rounded-[2rem] border border-neutral-200 dark:border-neutral-800 p-6 hover:border-indigo-500/50 hover:shadow-md transition flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-semibold px-3 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800/60">
                      {les.levelName}
                    </span>
                    <span className="text-[11px] text-amber-500 font-semibold">
                      👨‍🏫 {les.author}
                    </span>
                  </div>

                  <h3
                    onClick={() => onOpenLessonDetail(les)}
                    className="font-bold text-base text-neutral-900 dark:text-neutral-100 group-hover:text-indigo-500 transition cursor-pointer"
                  >
                    {les.title}
                  </h3>

                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-2 line-clamp-2 leading-relaxed">
                    {les.desc}
                  </p>

                  <div
                    onClick={() => onOpenLessonDetail(les)}
                    className="mt-4 p-3.5 rounded-2xl bg-neutral-50 dark:bg-neutral-950/60 font-mono text-xs overflow-x-auto text-center border border-neutral-100 dark:border-neutral-800 cursor-pointer"
                  >
                    <MathView content={`$$${mainFormula}$$`} />
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between text-xs">
                  <button
                    onClick={() => onOpenLessonDetail(les)}
                    className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <span>📖 អានមេរៀន & លំហាត់គំរូ</span>
                    <span>→</span>
                  </button>

                  <button
                    onClick={() => onToggleSaveLesson(les.id)}
                    title={isSaved ? 'ដកចេញពី Offline' : 'រក្សាទុក Offline'}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition cursor-pointer ${
                      isSaved
                        ? 'text-amber-500 bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800'
                        : 'text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200 bg-neutral-100 dark:bg-neutral-800'
                    }`}
                  >
                    {isSaved ? '★ រក្សាទុក' : '☆ រក្សាទុក'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
