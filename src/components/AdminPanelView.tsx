import React, { useState } from 'react';
import { Lesson, PasscodeItem, QuizQuestion, DocumentItem } from '../types';

interface AdminPanelViewProps {
  lessons: Lesson[];
  passcodes: PasscodeItem[];
  quizzes: QuizQuestion[];
  documents: DocumentItem[];
  telegramNumber: string;
  bookPrice: string;
  onLogout: () => void;
  onOpenAddFormula: () => void;
  onOpenAddQuiz: () => void;
  onGeneratePasscode: () => void;
  onAddCustomPasscode: (code: string) => void;
  onCreateLesson: (newLes: Lesson) => void;
  onDeleteQuiz: (quizId: string) => void;
  onDeleteDoc: (docId: string) => void;
  onUpdateTelegram: (num: string) => void;
  onUpdatePrice: (price: string) => void;
  onShowToast: (msg: string) => void;
  onExportBackup: () => void;
}

export const AdminPanelView: React.FC<AdminPanelViewProps> = ({
  lessons,
  passcodes,
  quizzes,
  documents,
  telegramNumber,
  bookPrice,
  onLogout,
  onOpenAddFormula,
  onOpenAddQuiz,
  onGeneratePasscode,
  onAddCustomPasscode,
  onCreateLesson,
  onDeleteQuiz,
  onDeleteDoc,
  onUpdateTelegram,
  onUpdatePrice,
  onShowToast,
  onExportBackup,
}) => {
  const [showLessonForm, setShowLessonForm] = useState(false);
  const [customPasscode, setCustomPasscode] = useState('');

  // Lesson Form state
  const [newTitle, setNewTitle] = useState('');
  const [newLevel, setNewLevel] = useState<'primary' | 'junior' | 'high' | 'bacii'>('high');
  const [newTopic, setNewTopic] = useState<'algebra' | 'geometry' | 'trigonometry' | 'calculus' | 'statistics'>('calculus');
  const [newDesc, setNewDesc] = useState('');
  const [newFormula, setNewFormula] = useState('');
  const [newExample, setNewExample] = useState('');

  const handleCreateLessonSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDesc.trim() || !newFormula.trim()) {
      onShowToast('⚠️ សូមបំពេញព័ត៌មានមេរៀនឱ្យបានគ្រប់គ្រាន់!');
      return;
    }

    const levelMap: Record<string, string> = {
      primary: 'បឋមសិក្សា (១-៦)',
      junior: 'អនុវិទ្យាល័យ (៧-៩)',
      high: 'វិទ្យាល័យ (១០-១២)',
      bacii: 'ត្រៀមបាក់ឌុប',
    };

    const topicMap: Record<string, string> = {
      algebra: 'ពិជគណិត',
      geometry: 'ធរណីមាត្រ',
      trigonometry: 'ត្រីកោណមាត្រ',
      calculus: 'គណិតវិភាគ',
      statistics: 'ស្ថិតិ & ប្រូបាប',
    };

    const created: Lesson = {
      id: `les-admin-${Date.now()}`,
      title: newTitle.trim(),
      level: newLevel,
      levelName: levelMap[newLevel],
      topic: newTopic,
      topicName: topicMap[newTopic],
      author: 'លោកគ្រូ ជ្រុន វិសាល (Admin)',
      desc: newDesc.trim(),
      formulas: [newFormula.trim()],
      example: newExample.trim() || '<b>លំហាត់គំរូ៖</b> ... <br><b>ដំណោះស្រាយ៖</b> ...',
    };

    onCreateLesson(created);
    setNewTitle('');
    setNewDesc('');
    setNewFormula('');
    setNewExample('');
    setShowLessonForm(false);
    onShowToast('🎉 បានបោះពុម្ពផ្សាយមេរៀនថ្មីដោយជោគជ័យ!');
  };

  const handleAddCustomPasscodeSubmit = () => {
    if (!customPasscode.trim()) {
      onShowToast('⚠️ សូមវាយបញ្ចូលលេខកូដ Passcode!');
      return;
    }
    onAddCustomPasscode(customPasscode.trim());
    setCustomPasscode('');
  };

  const copyText = (text: string) => {
    navigator.clipboard.writeText(text);
    onShowToast(`📋 បានចម្លង: ${text}`);
  };

  return (
    <section className="space-y-6">
      {/* Admin Profile Bento Header */}
      <div className="bg-white dark:bg-neutral-900 rounded-[2.5rem] border border-neutral-200 dark:border-neutral-800 p-8 sm:p-10 text-neutral-900 dark:text-neutral-100 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="flex items-center gap-5 z-10">
          <div className="w-16 h-16 rounded-2xl bg-neutral-950 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 flex items-center justify-center text-3xl shadow-sm shrink-0">
            👨‍🏫
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">លោកគ្រូ ជ្រុន វិសាល</h2>
              <span className="bg-amber-400 text-neutral-950 text-xs px-3 py-0.5 rounded-full font-bold uppercase tracking-wider">
                Super Admin
              </span>
              <span className="bg-emerald-50 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 text-xs px-2.5 py-0.5 rounded-full font-mono font-bold">
                VISALCHRUN
              </span>
            </div>
            <p className="text-neutral-600 dark:text-neutral-400 text-xs sm:text-sm mt-1">
              ប្រធានបច្ចេកវិទ្យាអប់រំ និងអ្នកឯកទេសកម្មវិធីសិក្សាគណិតវិទ្យា MoEYS
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-3 text-xs text-neutral-500">
              <span className="flex items-center gap-1">
                📚 មេរៀនសរុប៖ <b className="text-neutral-900 dark:text-neutral-100 font-mono">{lessons.length}</b>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                🔑 កូដសម្ងាត់សកម្ម៖{' '}
                <b className="text-amber-500 font-mono">
                  {passcodes.filter((p) => p.status === 'Active').length} កូដ
                </b>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                🎯 Quiz សរុប៖ <b className="text-emerald-500 font-mono">{quizzes.length}</b>
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 z-10">
          <button
            onClick={() => setShowLessonForm((prev) => !prev)}
            className="bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 font-semibold px-4 py-2 rounded-full text-xs sm:text-sm transition shadow-xs flex items-center gap-1.5 cursor-pointer"
          >
            <span>➕ បង្កើតមេរៀន</span>
          </button>
          <button
            onClick={onOpenAddFormula}
            className="bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold px-4 py-2 rounded-full text-xs sm:text-sm transition shadow-xs flex items-center gap-1.5 cursor-pointer"
          >
            <span>📐 បន្ថែមរូបមន្ត</span>
          </button>
          <button
            onClick={onOpenAddQuiz}
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-4 py-2 rounded-full text-xs sm:text-sm transition shadow-xs flex items-center gap-1.5 cursor-pointer"
          >
            <span>🎯 បញ្ចូល Quiz</span>
          </button>
          <button
            onClick={onLogout}
            className="bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-300 font-semibold px-4 py-2 rounded-full text-xs transition flex items-center gap-1.5 cursor-pointer"
          >
            <span>🚪 Logout</span>
          </button>
        </div>
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Quick Admin Bento Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="p-6 rounded-[2rem] bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs text-neutral-500">តម្លៃសៀវភៅលំនាំដើម</span>
            <div className="text-base sm:text-lg font-bold text-emerald-600 dark:text-emerald-400 mt-1">
              {bookPrice}
            </div>
          </div>
          <button
            onClick={() => {
              const p = prompt('បញ្ចូលតម្លៃសៀវភៅថ្មី (ឧ. 2.00$ (8,000 ៛)):', bookPrice);
              if (p) onUpdatePrice(p);
            }}
            className="px-3 py-1.5 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300 rounded-full text-xs font-semibold cursor-pointer transition"
          >
            កែប្រែ ✏️
          </button>
        </div>

        <div className="p-6 rounded-[2rem] bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs text-neutral-500">Telegram ទទួលប្រាក់</span>
            <div className="text-sm font-mono font-bold text-neutral-900 dark:text-neutral-100 mt-1">
              {telegramNumber}
            </div>
          </div>
          <button
            onClick={() => {
              const n = prompt('បញ្ចូលលេខ Telegram ថ្មី:', telegramNumber);
              if (n) onUpdateTelegram(n);
            }}
            className="px-3 py-1.5 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300 rounded-full text-xs font-semibold cursor-pointer transition"
          >
            ប្តូរលេខ ✏️
          </button>
        </div>

        <div className="p-6 rounded-[2rem] bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs text-neutral-500">Master Passcode</span>
            <div className="text-xs sm:text-sm font-mono font-bold text-amber-500 mt-1">
              VISAL0975494667
            </div>
          </div>
          <button
            onClick={() => copyText('VISAL0975494667')}
            className="px-3 py-1.5 bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 rounded-full text-xs font-semibold hover:bg-amber-100 cursor-pointer transition border border-amber-200 dark:border-amber-800/60"
          >
            ចម្លង 📋
          </button>
        </div>

        <div className="p-6 rounded-[2rem] bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs text-neutral-500">ប្រព័ន្ធសុវត្ថិភាព</span>
            <div className="text-xs font-bold text-emerald-500 flex items-center gap-1.5 mt-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Guard Active
            </div>
          </div>
          <button
            onClick={onExportBackup}
            className="px-3 py-1.5 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 rounded-full text-xs font-semibold hover:bg-neutral-200 dark:hover:bg-neutral-700 cursor-pointer transition"
          >
            Backup 💾
          </button>
        </div>
      </div>

      {/* Add New Lesson Form (Toggleable) */}
      {showLessonForm && (
        <div className="bg-white dark:bg-neutral-900 rounded-[2.5rem] border border-neutral-200 dark:border-neutral-800 p-8 shadow-md animate-in fade-in duration-200">
          <div className="flex items-center justify-between pb-4 border-b border-neutral-100 dark:border-neutral-800 mb-6">
            <h3 className="text-base sm:text-lg font-bold text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
              <span>📝</span> បង្កើត និងបោះពុម្ពមេរៀនគណិតវិទ្យាថ្មី (ដោយលោកគ្រូ ជ្រុន វិសាល)
            </h3>
            <button
              onClick={() => setShowLessonForm(false)}
              className="text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 text-sm font-semibold cursor-pointer"
            >
              ✕ បិទ
            </button>
          </div>

          <form onSubmit={handleCreateLessonSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                  ចំណងជើងមេរៀន *
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="ឧ. វ៉ិចទ័រក្នុងលំហ (Vectors in Space)"
                  className="w-full px-4 py-2.5 text-xs sm:text-sm bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-200 dark:border-neutral-800 rounded-full focus:ring-2 focus:ring-emerald-500 focus:outline-none text-neutral-900 dark:text-neutral-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                    កម្រិតថ្នាក់ *
                  </label>
                  <select
                    value={newLevel}
                    onChange={(e) => setNewLevel(e.target.value as any)}
                    className="w-full px-4 py-2.5 text-xs sm:text-sm bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-200 dark:border-neutral-800 rounded-full focus:ring-2 focus:ring-emerald-500 focus:outline-none text-neutral-900 dark:text-neutral-100"
                  >
                    <option value="primary">បឋមសិក្សា (ថ្នាក់ ១-៦)</option>
                    <option value="junior">អនុវិទ្យាល័យ (ថ្នាក់ ៧-៩)</option>
                    <option value="high">វិទ្យាល័យ (ថ្នាក់ ១០-១២)</option>
                    <option value="bacii">ត្រៀមបាក់ឌុប</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                    ប្រធានបទ *
                  </label>
                  <select
                    value={newTopic}
                    onChange={(e) => setNewTopic(e.target.value as any)}
                    className="w-full px-4 py-2.5 text-xs sm:text-sm bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-200 dark:border-neutral-800 rounded-full focus:ring-2 focus:ring-emerald-500 focus:outline-none text-neutral-900 dark:text-neutral-100"
                  >
                    <option value="algebra">ពិជគណិត (Algebra)</option>
                    <option value="geometry">ធរណីមាត្រ (Geometry)</option>
                    <option value="trigonometry">ត្រីកោណមាត្រ (Trig)</option>
                    <option value="calculus">គណិតវិភាគ (Calculus)</option>
                    <option value="statistics">ស្ថិតិ & ប្រូបាប</option>
                  </select>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                ការពិពណ៌នាសង្ខេប *
              </label>
              <textarea
                rows={2}
                required
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                placeholder="សេចក្តីសង្ខេបខ្លឹមសារមេរៀន..."
                className="w-full px-4 py-3 text-xs sm:text-sm bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-200 dark:border-neutral-800 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:outline-none text-neutral-900 dark:text-neutral-100"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                  រូបមន្តគន្លឹះ (KaTeX / LaTeX Code) *
                </label>
                <textarea
                  rows={3}
                  required
                  value={newFormula}
                  onChange={(e) => setNewFormula(e.target.value)}
                  placeholder="ឧ. \vec{u} \cdot \vec{v} = |\vec{u}| |\vec{v}| \cos\theta"
                  className="w-full font-mono px-4 py-3 text-xs sm:text-sm bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-200 dark:border-neutral-800 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:outline-none text-neutral-900 dark:text-neutral-100"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                  គំរូលំហាត់ និងដំណោះស្រាយ *
                </label>
                <textarea
                  rows={3}
                  required
                  value={newExample}
                  onChange={(e) => setNewExample(e.target.value)}
                  placeholder="<b>លំហាត់គំរូ៖</b> ... <br><b>ដំណោះស្រាយ៖</b> ..."
                  className="w-full px-4 py-3 text-xs sm:text-sm bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-200 dark:border-neutral-800 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:outline-none text-neutral-900 dark:text-neutral-100"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2.5 pt-4 border-t border-neutral-100 dark:border-neutral-800">
              <button
                type="button"
                onClick={() => setShowLessonForm(false)}
                className="px-5 py-2.5 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 rounded-full text-xs font-medium cursor-pointer"
              >
                បោះបង់
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 bg-neutral-900 dark:bg-neutral-100 hover:bg-neutral-800 dark:hover:bg-neutral-200 text-white dark:text-neutral-950 rounded-full text-xs font-semibold shadow-xs cursor-pointer transition"
              >
                ✅ បោះពុម្ពផ្សាយមេរៀន
              </button>
            </div>
          </form>
        </div>
      )}

      {/* One-Time Passcode Manager Bento Tile */}
      <div className="bg-white dark:bg-neutral-900 rounded-[2.5rem] border border-neutral-200 dark:border-neutral-800 p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-neutral-100 dark:border-neutral-800 gap-4">
          <div>
            <span className="text-xs uppercase tracking-widest bg-amber-400/10 text-amber-500 border border-amber-400/30 px-3 py-0.5 rounded-full font-semibold">
              Passcode Generator
            </span>
            <h3 className="font-bold text-lg text-neutral-900 dark:text-neutral-100 flex items-center gap-2 mt-2">
              <span>🔐</span> ផ្ទាំងគ្រប់គ្រងលេខកូដសម្ងាត់ Passcode (១ កូដ = ១ សៀវភៅគត់)
            </h3>
            <p className="text-xs sm:text-sm text-neutral-500 mt-1">
              Passcode នីមួយៗអាចប្រើបានតែម្តងគត់ និងដោះសោបានតែសៀវភៅដែលបានកំណត់ប៉ុណ្ណោះ
            </p>
          </div>
          <button
            onClick={onGeneratePasscode}
            className="bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold px-4 py-2 rounded-full text-xs shadow-xs transition flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
          >
            <span>⚡ បង្កើតកូដ 1-Time ថ្មី</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-5">
          <div className="sm:col-span-2">
            <input
              type="text"
              value={customPasscode}
              onChange={(e) => setCustomPasscode(e.target.value)}
              placeholder="វាយបញ្ចូល Passcode ថ្មី (ឧ. VIP2026-X8)..."
              className="w-full px-4 py-2.5 text-xs sm:text-sm uppercase font-mono tracking-wider bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-200 dark:border-neutral-800 rounded-full focus:ring-2 focus:ring-amber-500 focus:outline-none text-neutral-900 dark:text-neutral-100"
            />
          </div>
          <div>
            <button
              onClick={handleAddCustomPasscodeSubmit}
              className="w-full h-full py-2.5 bg-neutral-900 dark:bg-neutral-100 hover:bg-neutral-800 dark:hover:bg-neutral-200 text-white dark:text-neutral-950 font-semibold rounded-full text-xs transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>➕ បន្ថែម Passcode 1-Time</span>
            </button>
          </div>
        </div>

        {/* Passcodes Table */}
        <div className="overflow-x-auto mt-4">
          <table className="w-full text-left text-xs">
            <thead className="bg-neutral-50 dark:bg-neutral-950/60 text-neutral-500 uppercase">
              <tr>
                <th className="py-3 px-4 rounded-l-xl">លេខកូដ Passcode</th>
                <th className="py-3 px-4">ប្រភេទសិទ្ធិ & សៀវភៅ</th>
                <th className="py-3 px-4">ស្ថានភាព</th>
                <th className="py-3 px-4 text-center rounded-r-xl">សកម្មភាព</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800">
              {passcodes.map((item) => {
                const isUsed = item.status === 'Used';
                const docInfo = documents.find((d) => d.id === item.appliesTo);
                const docTitle = docInfo ? docInfo.title : 'គ្រប់សៀវភៅទាំងអស់';
                return (
                  <tr
                    key={item.code}
                    className={`hover:bg-neutral-50 dark:hover:bg-neutral-950/40 transition ${
                      isUsed ? 'opacity-60 bg-neutral-50/50 dark:bg-neutral-950/20' : ''
                    }`}
                  >
                    <td className="py-3 px-4">
                      <div
                        className={`font-mono font-bold ${
                          isUsed
                            ? 'line-through text-neutral-400'
                            : 'text-indigo-600 dark:text-indigo-400'
                        }`}
                      >
                        {item.code}
                      </div>
                      <span className="text-[10px] text-neutral-400">គោលដៅ៖ {docTitle}</span>
                    </td>
                    <td className="py-3 px-4 text-neutral-600 dark:text-neutral-300">{item.type}</td>
                    <td className="py-3 px-4">
                      {isUsed ? (
                        <div>
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
                            <span>🔴 បានប្រើរួច (1 Book)</span>
                          </span>
                          <div className="text-[10px] text-neutral-400 mt-0.5 font-mono">
                            {item.usedBy || 'សិស្ស'} ({item.usedAt || ''})
                          </div>
                        </div>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          <span>🟢 នៅទំនេរ (Active)</span>
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <button
                        onClick={() => copyText(item.code)}
                        className="text-indigo-600 dark:text-indigo-400 hover:underline font-semibold cursor-pointer"
                      >
                        📋 ចម្លង
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Admin Quiz Moderation Bento Tile */}
      <div className="bg-white dark:bg-neutral-900 rounded-[2.5rem] border border-neutral-200 dark:border-neutral-800 p-8 shadow-sm">
        <div className="flex items-center justify-between pb-4 border-b border-neutral-100 dark:border-neutral-800 mb-4">
          <h3 className="font-bold text-sm sm:text-base text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
            <span>🎯</span> គ្រប់គ្រងលំហាត់ និង Quiz ({quizzes.length} សំណួរ)
          </h3>
          <button
            onClick={onOpenAddQuiz}
            className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full text-xs font-semibold shadow-xs cursor-pointer transition"
          >
            ➕ បញ្ចូល Quiz ថ្មី
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-neutral-50 dark:bg-neutral-950/60 text-neutral-500 uppercase">
              <tr>
                <th className="py-3 px-4 rounded-l-xl">សំណួរ Quiz</th>
                <th className="py-3 px-4">កម្រិតថ្នាក់</th>
                <th className="py-3 px-4">ប្រធានបទ</th>
                <th className="py-3 px-4 text-center rounded-r-xl">សកម្មភាព</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800">
              {quizzes.map((q) => (
                <tr key={q.id} className="hover:bg-neutral-50 dark:hover:bg-neutral-950/40 transition">
                  <td className="py-3 px-4 font-semibold text-neutral-900 dark:text-neutral-100 truncate max-w-xs">
                    {q.question}
                  </td>
                  <td className="py-3 px-4 text-neutral-500">{q.level}</td>
                  <td className="py-3 px-4 text-indigo-600 dark:text-indigo-400 font-medium">{q.topic}</td>
                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={() => onDeleteQuiz(q.id)}
                      className="text-rose-500 hover:underline font-semibold cursor-pointer"
                    >
                      លុប 🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Admin Documents Moderation Bento Tile */}
      <div className="bg-white dark:bg-neutral-900 rounded-[2.5rem] border border-neutral-200 dark:border-neutral-800 p-8 shadow-sm">
        <div className="flex items-center justify-between pb-4 border-b border-neutral-100 dark:border-neutral-800 mb-4">
          <h3 className="font-bold text-sm sm:text-base text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
            <span>📑</span> គ្រប់គ្រងឯកសារក្នុងបណ្ណាល័យ ({documents.length} ឯកសារ)
          </h3>
          <span className="text-xs text-neutral-500">ទិន្នន័យត្រូវបានរក្សាទុកដោយស្វ័យប្រវត្តិ</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-neutral-50 dark:bg-neutral-950/60 text-neutral-500 uppercase">
              <tr>
                <th className="py-3 px-4 rounded-l-xl">ចំណងជើងឯកសារ</th>
                <th className="py-3 px-4">កម្រិតថ្នាក់</th>
                <th className="py-3 px-4">អ្នកផ្តល់</th>
                <th className="py-3 px-4">តម្លៃ</th>
                <th className="py-3 px-4 text-center rounded-r-xl">សកម្មភាព</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800">
              {documents.map((d) => (
                <tr key={d.id} className="hover:bg-neutral-50 dark:hover:bg-neutral-950/40">
                  <td className="py-3 px-4 font-semibold text-neutral-900 dark:text-neutral-100">{d.title}</td>
                  <td className="py-3 px-4 text-neutral-500">{d.levelName}</td>
                  <td className="py-3 px-4 text-amber-500">{d.author}</td>
                  <td className="py-3 px-4 font-bold text-emerald-600 dark:text-emerald-400">{d.priceFormatted}</td>
                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={() => onDeleteDoc(d.id)}
                      className="text-rose-500 font-semibold hover:underline cursor-pointer"
                    >
                      លុប 🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
