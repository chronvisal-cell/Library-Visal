import React, { useState } from 'react';
import { DocumentCategory, DocumentItem } from '../types';

interface DocumentsViewProps {
  documents: DocumentItem[];
  unlockedDocIds: string[];
  telegramNumber: string;
  onOpenUpload: () => void;
  onOpenPasscodeModal: (doc: DocumentItem) => void;
  onOpenDirectPasscode: () => void;
  onOpenDocViewer: (doc: DocumentItem) => void;
}

export const DocumentsView: React.FC<DocumentsViewProps> = ({
  documents,
  unlockedDocIds,
  telegramNumber,
  onOpenUpload,
  onOpenPasscodeModal,
  onOpenDirectPasscode,
  onOpenDocViewer,
}) => {
  const [docCategory, setDocCategory] = useState<DocumentCategory>('all');

  const filteredDocs = documents.filter((doc) => {
    if (docCategory === 'all') return true;
    if (docCategory === 'user_upload') return doc.isUserUploaded === true;
    return doc.category === docCategory;
  });

  return (
    <section className="space-y-6">
      {/* Documents Bento Header Banner */}
      <div className="bg-white dark:bg-neutral-900 rounded-[2.5rem] border border-neutral-200 dark:border-neutral-800 p-8 sm:p-10 text-neutral-900 dark:text-neutral-100 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="z-10">
          <div className="inline-flex items-center gap-1.5 bg-amber-400 text-neutral-950 px-3.5 py-1 rounded-full text-xs font-bold mb-3 shadow-xs">
            <span>🏷️ តម្លៃសៀវភៅ & វិញ្ញាសាពិសេស៖ 2$ / ក្បាល (8,000 ៛) - ១ កូដ = ១ សៀវភៅគត់</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">កម្រងឯកសារ, សៀវភៅពុម្ព & វិញ្ញាសា PDF</h2>
          <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 mt-2 max-w-2xl leading-relaxed">
            ទិញសៀវភៅពេញលេញ ឬវិញ្ញាសាត្រៀមប្រឡងតម្លៃត្រឹមតែ <b>2$</b>។ ទូទាត់ និងផ្ញើបង្កាន់ដៃតាម{' '}
            <b>Telegram: {telegramNumber}</b> ដើម្បីទទួលបាន Passcode ដោះសោ 1-Time ភ្លាមៗ។
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 z-10">
          <button
            onClick={onOpenUpload}
            className="bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold px-4 py-2 rounded-full text-xs sm:text-sm transition shadow-xs flex items-center gap-1.5 cursor-pointer"
          >
            <span>📤 បញ្ចូលឯកសារ</span>
          </button>
          <button
            onClick={onOpenDirectPasscode}
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-4 py-2 rounded-full text-xs sm:text-sm transition shadow-xs flex items-center gap-1.5 cursor-pointer"
          >
            <span>🔑 បញ្ចូល Passcode</span>
          </button>
          <a
            href={`https://t.me/+855${telegramNumber.replace(/^0/, '')}`}
            target="_blank"
            rel="noreferrer"
            className="bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 border border-neutral-200 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200 font-semibold px-4 py-2 rounded-full text-xs sm:text-sm transition shadow-xs flex items-center gap-1.5"
          >
            <span>💬 Telegram</span>
          </a>
        </div>
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Category Filters */}
      <div className="bg-white dark:bg-neutral-900 p-4 sm:p-5 rounded-[2rem] border border-neutral-200 dark:border-neutral-800 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'all' as DocumentCategory, label: 'ឯកសារទាំងអស់' },
            { id: 'exam' as DocumentCategory, label: 'វិញ្ញាសាប្រឡង' },
            { id: 'textbook' as DocumentCategory, label: 'សៀវភៅពុម្ព & មេរៀន' },
            { id: 'worksheet' as DocumentCategory, label: 'សន្លឹកកិច្ចការ' },
            { id: 'user_upload' as DocumentCategory, label: 'ឯកសារដែលអ្នកបាន Upload 🌟' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setDocCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                docCategory === cat.id
                  ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-950 shadow-xs'
                  : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="text-xs text-neutral-500">
          បង្ហាញ៖ <b className="text-emerald-500 font-bold">{filteredDocs.length}</b> ឯកសារ
        </div>
      </div>

      {/* Documents Grid */}
      {filteredDocs.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-neutral-900 rounded-[2rem] border border-neutral-200 dark:border-neutral-800">
          <span className="text-4xl">📂</span>
          <h3 className="text-base font-bold text-neutral-800 dark:text-neutral-200 mt-3">
            គ្មានឯកសារក្នុងប្រភេទនេះនៅឡើយទេ
          </h3>
          <p className="text-xs text-neutral-500 mt-1">អ្នកអាច Upload ឯកសារគណិតវិទ្យាបានដោយចុចប៊ូតុង "បញ្ចូលឯកសារ"</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredDocs.map((doc) => {
            const isUnlocked = unlockedDocIds.includes(doc.id) || doc.isUserUploaded;
            return (
              <div
                key={doc.id}
                className="bg-white dark:bg-neutral-900 rounded-[2rem] border border-neutral-200 dark:border-neutral-800 p-6 hover:border-emerald-500/50 hover:shadow-md transition flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-semibold px-3 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60">
                      {doc.categoryName || 'ឯកសារ'}
                    </span>
                    <span
                      className={`text-xs font-bold flex items-center gap-1 ${
                        isUnlocked
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-amber-500'
                      }`}
                    >
                      {isUnlocked ? '🔓 ដោះសោរួច' : '🏷️ 2.00$ (1 Book)'}
                    </span>
                  </div>

                  <h3
                    onClick={() => {
                      if (isUnlocked) onOpenDocViewer(doc);
                      else onOpenPasscodeModal(doc);
                    }}
                    className="font-bold text-base text-neutral-900 dark:text-neutral-100 group-hover:text-emerald-500 transition cursor-pointer"
                  >
                    {doc.title}
                  </h3>

                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-2 line-clamp-2 leading-relaxed">
                    {doc.desc}
                  </p>

                  <div className="mt-4 text-[11px] text-neutral-400 flex items-center gap-2">
                    <span>អ្នករៀបរៀង៖ <b>{doc.author}</b></span>
                    <span>•</span>
                    <span>{doc.levelName}</span>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between">
                  {isUnlocked ? (
                    <button
                      onClick={() => onOpenDocViewer(doc)}
                      className="text-xs font-semibold px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 transition flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>📖</span>
                      <span>អានសៀវភៅ & PDF</span>
                      <span className="text-emerald-500">→</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => onOpenPasscodeModal(doc)}
                      className="text-xs font-bold bg-amber-400 hover:bg-amber-300 text-neutral-950 px-4 py-1.5 rounded-full shadow-xs transition flex items-center gap-1 cursor-pointer"
                    >
                      <span>🛒</span>
                      <span>ទិញ 2$ (Passcode)</span>
                    </button>
                  )}
                  <span className="text-[11px] text-neutral-500 font-mono">{doc.fileSize}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
