import React, { useState } from 'react';
import { StudentProfile } from '../types';

interface StudentsViewProps {
  students: StudentProfile[];
  currentProfile: StudentProfile;
  onOpenEditProfile: () => void;
}

export const StudentsView: React.FC<StudentsViewProps> = ({
  students,
  currentProfile,
  onOpenEditProfile,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [gradeFilter, setGradeFilter] = useState('all');

  // Combine and sort students by XP
  const allStudents = [
    ...students.filter((s) => s.name !== currentProfile.name),
    currentProfile,
  ].sort((a, b) => b.xp - a.xp);

  const filtered = allStudents.filter((st) => {
    if (gradeFilter === 'bacii' && st.grade !== '12') return false;
    if (gradeFilter === 'high' && !['10', '11'].includes(st.grade)) return false;
    if (gradeFilter === 'junior' && !['7', '8', '9'].includes(st.grade)) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      return st.name.toLowerCase().includes(q) || st.school.toLowerCase().includes(q);
    }
    return true;
  });

  const top3 = allStudents.slice(0, 3);

  return (
    <section className="space-y-6">
      {/* Leaderboard Bento Header Banner */}
      <div className="bg-white dark:bg-neutral-900 rounded-[2.5rem] border border-neutral-200 dark:border-neutral-800 p-8 sm:p-10 text-neutral-900 dark:text-neutral-100 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="z-10">
          <div className="inline-flex items-center gap-1.5 bg-amber-400 text-neutral-950 px-3.5 py-1 rounded-full text-xs font-bold mb-3 shadow-xs">
            <span>🏆 តារាងកិត្តិយសសិស្សឆ្នើមគណិតវិទ្យា (Math Hall of Fame)</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">បញ្ជីឈ្មោះសិស្សានុសិស្ស & ចំណាត់ថ្នាក់ពិន្ទុ XP</h2>
          <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 mt-2 max-w-2xl leading-relaxed">
            សិស្សានុសិស្សមកពីបណ្តាវិទ្យាល័យ និងអនុវិទ្យាល័យទូទាំងប្រទេសកម្ពុជា ដែលបានចូលរួមអនុវត្តលំហាត់ និង Quiz
            ក្នុងប្រព័ន្ធ។
          </p>
        </div>
        <button
          onClick={onOpenEditProfile}
          className="bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 hover:bg-neutral-800 dark:hover:bg-neutral-200 font-semibold px-5 py-2.5 rounded-full text-xs sm:text-sm shadow-xs transition flex items-center gap-2 cursor-pointer z-10"
        >
          <span>📝 កែប្រែ Profile របស់ខ្ញុំ</span>
        </button>
        <div className="absolute -right-16 -top-16 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Podium Top 3 Bento Grid */}
      {top3.length >= 3 && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {top3.map((st, i) => (
            <div
              key={st.name}
              className={`bg-white dark:bg-neutral-900 rounded-[2.5rem] border p-8 text-center shadow-sm relative overflow-hidden flex flex-col justify-between ${
                i === 0
                  ? 'border-amber-500/50 bg-gradient-to-b from-amber-500/5 to-transparent ring-1 ring-amber-500/30'
                  : 'border-neutral-200 dark:border-neutral-800'
              }`}
            >
              <div>
                <span className="text-3xl inline-block mb-1">{i === 0 ? '🥇' : i === 1 ? '🥈' : '🥉'}</span>
                <div className="text-4xl my-3">{st.avatar}</div>
                <h4 className="font-bold text-base text-neutral-900 dark:text-neutral-100">{st.name}</h4>
                <p className="text-xs text-neutral-500 mt-0.5">{st.school}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800">
                <span className="inline-block font-black text-amber-500 text-sm">
                  {st.xp} XP
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Search & Grade Filter */}
      <div className="bg-white dark:bg-neutral-900 p-4 sm:p-5 rounded-[2rem] border border-neutral-200 dark:border-neutral-800 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ស្វែងរកឈ្មោះសិស្ស ឬសាលារៀន..."
            className="w-full sm:w-72 px-4 py-2 text-xs bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-200 dark:border-neutral-800 rounded-full focus:ring-2 focus:ring-emerald-500 focus:outline-none text-neutral-900 dark:text-neutral-100"
          />
        </div>

        <div className="flex flex-wrap gap-2 w-full sm:w-auto">
          {[
            { id: 'all', label: 'ថ្នាក់ទាំងអស់' },
            { id: 'bacii', label: 'ថ្នាក់ទី១២ (បាក់ឌុប)' },
            { id: 'high', label: 'ថ្នាក់ទី១០-១១' },
            { id: 'junior', label: 'អនុវិទ្យាល័យ' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setGradeFilter(item.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                gradeFilter === item.id
                  ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-950 font-semibold shadow-xs'
                  : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Students Roster Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((st, i) => (
          <div
            key={st.name}
            className={`bg-white dark:bg-neutral-900 rounded-2xl border p-4.5 flex items-center justify-between transition hover:border-neutral-300 dark:hover:border-neutral-700 ${
              st.name === currentProfile.name
                ? 'border-emerald-500/60 bg-emerald-50/40 dark:bg-emerald-950/20'
                : 'border-neutral-200 dark:border-neutral-800'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="font-bold text-xs text-neutral-400 font-mono">#{i + 1}</span>
              <div className="text-2xl">{st.avatar}</div>
              <div>
                <h5 className="font-bold text-xs text-neutral-900 dark:text-neutral-100 flex items-center gap-1.5">
                  {st.name}
                  {st.name === currentProfile.name && (
                    <span className="text-[10px] bg-emerald-100 dark:bg-emerald-900/80 text-emerald-700 dark:text-emerald-300 px-2 py-0.5 rounded-full font-semibold">
                      អ្នក
                    </span>
                  )}
                </h5>
                <p className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-0.5">
                  {st.school} • ថ្នាក់ទី{st.grade}
                </p>
              </div>
            </div>
            <span className="font-bold text-xs text-emerald-600 dark:text-emerald-400 font-mono">
              {st.xp} XP
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};
