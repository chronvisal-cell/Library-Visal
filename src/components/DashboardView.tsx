import React from 'react';
import { StudentProfile, Lesson, DocumentItem } from '../types';

interface DashboardViewProps {
  studentProfile: StudentProfile;
  userPoints: number;
  savedLessonsCount: number;
  unlockedDocsCount: number;
  uploadedDocsCount: number;
  lessons: Lesson[];
  documents: DocumentItem[];
  onOpenLessonDetail: (lesson: Lesson) => void;
  onOpenDocViewer: (doc: DocumentItem) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  studentProfile,
  userPoints,
  savedLessonsCount,
  unlockedDocsCount,
  uploadedDocsCount,
  lessons,
  documents,
  onOpenLessonDetail,
  onOpenDocViewer,
}) => {
  const completionRate = Math.min(100, Math.round(((savedLessonsCount + unlockedDocsCount) / Math.max(1, lessons.length + documents.length)) * 100));

  return (
    <section className="space-y-6">
      {/* Bento Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        {/* Main Focus Bento Tile */}
        <div className="md:col-span-7 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-[2.5rem] p-8 md:p-10 flex flex-col justify-between relative overflow-hidden shadow-sm">
          <div className="z-10">
            <div className="flex items-center gap-2">
              <span className="px-3.5 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 text-xs font-medium rounded-full border border-neutral-200 dark:border-neutral-700">
                Student Portal • ថ្នាក់ទី{studentProfile.grade}
              </span>
              <span className="px-3 py-1 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 text-xs font-semibold rounded-full border border-indigo-200 dark:border-indigo-800/60">
                MoEYS Verified
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-5 tracking-tight text-neutral-900 dark:text-neutral-100 leading-tight">
              {studentProfile.name}
            </h1>
            <p className="text-neutral-600 dark:text-neutral-400 mt-3 max-w-md text-sm leading-relaxed">
              {studentProfile.school} — តាមដានវឌ្ឍនភាពសិក្សា ក្រាបរូបមន្តគណិតវិទ្យា និងឯកសារត្រៀមប្រឡងជាតិ។
            </p>
          </div>

          <div className="z-10 mt-8 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-neutral-100 dark:border-neutral-800">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 dark:bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-2xl">
                {studentProfile.avatar}
              </div>
              <div>
                <p className="text-xs text-neutral-500 uppercase tracking-widest">Active Profile</p>
                <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">Grade {studentProfile.grade} Scholar</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-neutral-500">ស្ថានភាព៖</span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Active Learning
              </span>
            </div>
          </div>

          {/* Ambient Glow */}
          <div className="absolute -right-20 -bottom-20 w-72 h-72 bg-indigo-500/10 blur-[90px] rounded-full pointer-events-none" />
        </div>

        {/* Accent Bento Card - XP & Level */}
        <div className="md:col-span-5 bg-indigo-600 rounded-[2.5rem] p-8 text-white flex flex-col justify-between shadow-md relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center text-xl">
              ⚡
            </div>
            <span className="text-xs font-bold uppercase tracking-widest bg-white/20 px-3 py-1 rounded-full">
              Level {Math.floor(userPoints / 100) + 1}
            </span>
          </div>

          <div className="my-6">
            <p className="text-xs uppercase tracking-widest text-indigo-200">Total Experience Points</p>
            <h2 className="text-5xl font-black tracking-tight mt-1">{userPoints} <span className="text-2xl font-bold opacity-80">XP</span></h2>
            <p className="text-xs text-indigo-100 mt-2 opacity-90">
              {100 - (userPoints % 100)} XP ទៀតដើម្បីឡើង Level {Math.floor(userPoints / 100) + 2}
            </p>
          </div>

          <div className="w-full bg-indigo-950/40 h-3 rounded-full overflow-hidden p-0.5 border border-indigo-400/30">
            <div
              className="bg-white h-full rounded-full transition-all duration-500"
              style={{ width: `${userPoints % 100}%` }}
            />
          </div>
        </div>

        {/* Bento Stat Tile 1 - Offline Storage */}
        <div className="md:col-span-4 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-[2rem] p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs text-neutral-500 uppercase tracking-widest">Offline Cache</span>
            <span className="text-base">💾</span>
          </div>
          <div className="my-4">
            <p className="text-4xl font-bold text-indigo-600 dark:text-indigo-400 tracking-tight">{savedLessonsCount}</p>
            <p className="text-xs text-neutral-500 mt-1">មេរៀនបានរក្សាទុក Offline</p>
          </div>
          <div className="flex items-center gap-2 text-xs text-neutral-400">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
            <span>ដំណើរការដោយគ្មានអ៊ីនធឺណិត</span>
          </div>
        </div>

        {/* Bento Stat Tile 2 - Capacity / Learning Bar Graph */}
        <div className="md:col-span-4 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-[2rem] p-6 relative overflow-hidden flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-neutral-500 uppercase tracking-widest">Weekly Focus</span>
              <span className="text-xs text-emerald-500 font-bold">92% Target</span>
            </div>
            {/* Bento Bar Graph */}
            <div className="flex items-end gap-1.5 h-14 mt-4">
              <div className="flex-1 bg-neutral-200 dark:bg-neutral-800 h-[40%] rounded-t-sm" />
              <div className="flex-1 bg-neutral-200 dark:bg-neutral-800 h-[60%] rounded-t-sm" />
              <div className="flex-1 bg-indigo-500 h-[90%] rounded-t-sm" />
              <div className="flex-1 bg-neutral-200 dark:bg-neutral-800 h-[30%] rounded-t-sm" />
              <div className="flex-1 bg-neutral-200 dark:bg-neutral-800 h-[50%] rounded-t-sm" />
              <div className="flex-1 bg-indigo-500 h-[80%] rounded-t-sm" />
              <div className="flex-1 bg-neutral-200 dark:bg-neutral-800 h-[65%] rounded-t-sm" />
            </div>
          </div>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-3 font-medium">
            សកម្មភាពអនុវត្តខ្ពស់បំផុតនៅម៉ោង 08:30 AM
          </p>
        </div>

        {/* Bento Stat Tile 3 - System Uptime & Status */}
        <div className="md:col-span-4 bg-emerald-500 rounded-[2rem] p-6 flex flex-col justify-between text-emerald-950 shadow-sm">
          <div className="flex justify-between items-start">
            <span className="text-xs font-bold uppercase tracking-widest opacity-80">Library Database</span>
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-950 animate-pulse" />
          </div>
          <div className="my-2">
            <span className="text-4xl font-black tracking-tight">{unlockedDocsCount}</span>
            <span className="text-xs font-bold uppercase tracking-wider block opacity-85 mt-1">
              សៀវភៅ & វិញ្ញាសាដោះសោរួច
            </span>
          </div>
          <div className="flex items-center justify-between text-xs font-semibold pt-2 border-t border-emerald-600/30">
            <span>Uploaded: {uploadedDocsCount} Files</span>
            <span>100% Secure</span>
          </div>
        </div>
      </div>

      {/* Suggested Lessons Bento Tile */}
      <div className="bg-white dark:bg-neutral-900 rounded-[2rem] border border-neutral-200 dark:border-neutral-800 p-6 md:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-neutral-100 dark:border-neutral-800 gap-2 mb-6">
          <div>
            <span className="text-xs text-neutral-500 uppercase tracking-widest block">Curated Material</span>
            <h3 className="font-bold text-lg text-neutral-900 dark:text-neutral-100 mt-0.5 flex items-center gap-2">
              <span>🌟</span> មេរៀនណែនាំសម្រាប់ត្រៀមប្រឡង (MoEYS Recommended)
            </h3>
          </div>
          <span className="text-xs px-3 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 font-medium">
            {lessons.length} មេរៀនសរុប
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {lessons.slice(0, 4).map((les) => (
            <div
              key={les.id}
              onClick={() => onOpenLessonDetail(les)}
              className="p-5 rounded-2xl border border-neutral-200 dark:border-neutral-800 hover:border-indigo-500/60 bg-neutral-50 dark:bg-neutral-950/50 cursor-pointer transition flex items-center justify-between group"
            >
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/70 px-2 py-0.5 rounded-md">
                    {les.levelName}
                  </span>
                  <span className="text-[11px] text-neutral-500">
                    {les.topicName}
                  </span>
                </div>
                <h4 className="font-bold text-sm text-neutral-800 dark:text-neutral-100 group-hover:text-indigo-500 transition">
                  {les.title}
                </h4>
                <p className="text-xs text-neutral-500 mt-1 line-clamp-1">
                  {les.desc}
                </p>
              </div>
              <span className="text-neutral-400 group-hover:text-indigo-500 transition text-sm ml-3 font-semibold">
                អាន →
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
