import React, { useState } from 'react';
import { StudentProfile } from '../../types';

interface StudentProfileModalProps {
  profile: StudentProfile;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updated: StudentProfile) => void;
  onShowToast: (msg: string) => void;
}

export const StudentProfileModal: React.FC<StudentProfileModalProps> = ({
  profile,
  isOpen,
  onClose,
  onSave,
  onShowToast,
}) => {
  const [name, setName] = useState(profile.name);
  const [grade, setGrade] = useState(profile.grade);
  const [school, setSchool] = useState(profile.school);
  const [avatar, setAvatar] = useState(profile.avatar);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !school.trim()) {
      onShowToast('⚠️ សូមបំពេញឈ្មោះ និងសាលារៀន!');
      return;
    }
    onSave({
      ...profile,
      name: name.trim(),
      grade,
      school: school.trim(),
      avatar,
    });
    onShowToast('✅ បានកែប្រែព័ត៌មាន Profile ជោគជ័យ!');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-neutral-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white dark:bg-neutral-900 w-full max-w-md rounded-[2.5rem] border border-neutral-200 dark:border-neutral-800 shadow-2xl p-8 relative animate-in fade-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 cursor-pointer font-bold"
        >
          ✕
        </button>

        <div className="flex items-center gap-3.5 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-neutral-950 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-white flex items-center justify-center text-xl shadow-xs">
            👨‍🎓
          </div>
          <div>
            <h3 className="font-bold text-lg text-neutral-900 dark:text-neutral-100">
              កែប្រែព័ត៌មានសិស្ស (Student Profile)
            </h3>
            <p className="text-xs text-neutral-500">កំណត់ឈ្មោះរបស់អ្នកដើម្បីបង្ហាញក្នុងតារាងកិត្តិយស</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
              ឈ្មោះសិស្ស *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="ឧ. សុខ ពិសិដ្ឋ"
              className="w-full px-4 py-2.5 text-xs sm:text-sm bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-200 dark:border-neutral-800 rounded-full focus:ring-2 focus:ring-emerald-500 focus:outline-none text-neutral-900 dark:text-neutral-100"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                កម្រិតថ្នាក់ *
              </label>
              <select
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                className="w-full px-4 py-2.5 text-xs sm:text-sm bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-200 dark:border-neutral-800 rounded-full focus:ring-2 focus:ring-emerald-500 focus:outline-none text-neutral-900 dark:text-neutral-100"
              >
                <option value="12">ថ្នាក់ទី១២ (បាក់ឌុប)</option>
                <option value="11">ថ្នាក់ទី១១</option>
                <option value="10">ថ្នាក់ទី១០</option>
                <option value="9">ថ្នាក់ទី៩</option>
                <option value="8">ថ្នាក់ទី៨</option>
                <option value="7">ថ្នាក់ទី៧</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                រូបតំណាង Avatar
              </label>
              <select
                value={avatar}
                onChange={(e) => setAvatar(e.target.value)}
                className="w-full px-4 py-2.5 text-xs sm:text-sm bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-200 dark:border-neutral-800 rounded-full focus:ring-2 focus:ring-emerald-500 focus:outline-none text-neutral-900 dark:text-neutral-100"
              >
                <option value="👨‍🎓">👨‍🎓 សិស្សប្រុស (Boy)</option>
                <option value="👩‍🎓">👩‍🎓 សិស្សស្រី (Girl)</option>
                <option value="🧑‍🔬">🧑‍🔬 អ្នកវិទ្យាសាស្ត្រ (Scientist)</option>
                <option value="⭐">⭐ តារាគណិត (Star)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
              វិទ្យាល័យ / សាលារៀន *
            </label>
            <input
              type="text"
              required
              value={school}
              onChange={(e) => setSchool(e.target.value)}
              placeholder="ឧ. វិទ្យាល័យ ព្រះស៊ីសុវត្ថិ"
              className="w-full px-4 py-2.5 text-xs sm:text-sm bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-200 dark:border-neutral-800 rounded-full focus:ring-2 focus:ring-emerald-500 focus:outline-none text-neutral-900 dark:text-neutral-100"
            />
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
              💾 រក្សាទុកព័ត៌មាន
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
