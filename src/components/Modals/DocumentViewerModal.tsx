import React, { useState } from 'react';
import { DocumentItem } from '../../types';
import { MathView } from '../MathView';

interface DocumentViewerModalProps {
  document: DocumentItem | null;
  onClose: () => void;
  onShowToast: (msg: string) => void;
}

export const DocumentViewerModal: React.FC<DocumentViewerModalProps> = ({
  document: doc,
  onClose,
  onShowToast,
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [zoomLevel, setZoomLevel] = useState(1);

  if (!doc) return null;

  const pages = doc.pages || [
    {
      title: 'ទំព័រទី ១៖ សេចក្តីផ្តើម និងខ្លឹមសារសំខាន់ៗ',
      content: `
        <div class="space-y-4 text-xs sm:text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
          <div class="p-4 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/50">
            <h4 class="font-bold text-sm text-indigo-700 dark:text-indigo-300 mb-2">📚 ${doc.title}</h4>
            <p class="leading-relaxed">${doc.desc || 'ឯកសារមេរៀន និងវិញ្ញាសាគណិតវិទ្យាសម្រាប់សិស្សានុសិស្សកម្ពុជា។'}</p>
            <div class="my-3 p-3 bg-white dark:bg-slate-900 rounded-xl text-center font-mono border border-slate-200 dark:border-slate-800 shadow-sm">
              $$\\int f(x) dx = F(x) + C \\quad \\Longleftrightarrow \\quad F'(x) = f(x)$$
            </div>
          </div>
          <div class="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/50">
            <span class="font-bold text-emerald-700 dark:text-emerald-300 block mb-1">💡 គន្លឹះស្រាវជ្រាវ និងការអនុវត្ត៖</span>
            <p>ឯកសារនេះត្រូវបានផ្ទៀងផ្ទាត់ និងរៀបចំតាមកម្រិតស្តង់ដារ MoEYS ដើម្បីពង្រឹងសមត្ថភាពដោះស្រាយលំហាត់ និងត្រៀមប្រឡង។</p>
          </div>
        </div>
      `,
    },
    {
      title: 'ទំព័រទី ២៖ រូបមន្ត និងទ្រឹស្តីបទអនុវត្ត',
      content: `
        <div class="space-y-4 text-xs sm:text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
          <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
            <h4 class="font-bold text-sm text-emerald-600 dark:text-emerald-400 mb-2">📐 បណ្តុំរូបមន្តគ្រឹះ</h4>
            <div class="my-2 p-3 bg-white dark:bg-slate-900 rounded-xl text-center font-mono border">
              $$\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1, \\quad \\lim_{x \\to 0} \\frac{e^x - 1}{x} = 1$$
            </div>
            <p class="mt-2 text-slate-600 dark:text-slate-300">ប្រើប្រាស់សម្រាប់ដោះស្រាយលំហាត់លីមីតរាងមិនកំណត់ \\( \\left[\\frac{0}{0}\\right] \\)។</p>
          </div>
        </div>
      `,
    },
    {
      title: 'ទំព័រទី ៣៖ លំហាត់អនុវត្តន៍ និងចម្លើយ',
      content: `
        <div class="space-y-4 text-xs sm:text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
          <div class="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/40 border border-amber-100 dark:border-amber-900/50">
            <h4 class="font-bold text-sm text-amber-700 dark:text-amber-300 mb-2">✍️ លំហាត់ស្វ័យសិក្សា</h4>
            <p>គណនាតម្លៃនៃកន្សោមខាងក្រោម៖</p>
            <div class="my-2 p-3 bg-white dark:bg-slate-900 rounded-xl text-center font-mono border">
              $$A = \\sqrt{2 + \\sqrt{3}} - \\sqrt{2 - \\sqrt{3}}$$
            </div>
            <p class="text-xs text-slate-500">ចម្លើយគំរូ៖ \\( A = \\sqrt{2} \\)</p>
          </div>
        </div>
      `,
    },
  ];

  const totalPages = pages.length;
  const activePage = pages[currentPage - 1] || pages[0];

  const handleDownloadHTML = () => {
    const titleClean = (doc.title || 'document').replace(/[^a-zA-Z0-9_\u1780-\u17FF]/g, '_');

    if (doc.downloadUrl && doc.downloadUrl.startsWith('data:')) {
      const a = window.document.createElement('a');
      a.href = doc.downloadUrl;
      const ext = doc.downloadUrl.includes('pdf') ? '.pdf' : (doc.downloadUrl.includes('image') ? '.png' : '.txt');
      a.download = `${titleClean}${ext}`;
      window.document.body.appendChild(a);
      a.click();
      window.document.body.removeChild(a);
      onShowToast(`✅ បានទាញយកឯកសារ "${doc.title}" រួចរាល់!`);
      return;
    }

    const contentHtml = pages
      .map(
        (p, i) => `
      <div style="page-break-after: always; padding: 25px; border-bottom: 2px solid #ddd; margin-bottom: 25px;">
        <h2 style="color: #4338ca; font-size: 18px; margin-bottom: 10px;">ទំព័រ ${i + 1}: ${p.title}</h2>
        <div>${p.content}</div>
      </div>
    `
      )
      .join('');

    const fullHtml = `<!DOCTYPE html>
<html lang="km">
<head>
  <meta charset="UTF-8">
  <title>${doc.title}</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/katex.min.css">
  <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/katex.min.js"></script>
  <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/contrib/auto-render.min.js" onload="renderMathInElement(document.body);"></script>
  <style>
    body { font-family: system-ui, sans-serif; padding: 30px; line-height: 1.6; color: #1e293b; }
    h1 { color: #1e1b4b; border-bottom: 2px solid #4f46e5; padding-bottom: 10px; }
  </style>
</head>
<body>
  <h1>${doc.title}</h1>
  <p><b>អ្នករៀបរៀង៖</b> ${doc.author} | <b>កម្រិត៖</b> ${doc.levelName}</p>
  <hr style="margin: 20px 0; border: 0; border-top: 1px solid #e2e8f0;">
  ${contentHtml || doc.desc}
</body>
</html>`;

    const blob = new Blob([fullHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = window.document.createElement('a');
    a.href = url;
    a.download = `${titleClean}.html`;
    window.document.body.appendChild(a);
    a.click();
    window.document.body.removeChild(a);
    URL.revokeObjectURL(url);
    onShowToast(`📥 បានទាញយក "${doc.title}" ដោយជោគជ័យ!`);
  };

  return (
    <div className="fixed inset-0 z-50 bg-neutral-950/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4">
      <div className="bg-white dark:bg-neutral-900 w-full max-w-5xl h-[92vh] rounded-[2.5rem] border border-neutral-200 dark:border-neutral-800 shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Reader Header */}
        <div className="p-4 sm:p-5 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between bg-neutral-50/50 dark:bg-neutral-950/50 gap-2 shrink-0">
          <div className="flex items-center gap-3.5 overflow-hidden">
            <div className="w-10 h-10 rounded-2xl bg-neutral-950 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-white flex items-center justify-center font-bold text-base shrink-0 shadow-xs">
              📖
            </div>
            <div className="truncate">
              <h3 className="font-bold text-sm sm:text-base text-neutral-900 dark:text-neutral-100 truncate">
                {doc.title}
              </h3>
              <p className="text-[11px] sm:text-xs text-neutral-500 truncate">
                អ្នករៀបរៀង៖ {doc.author} • {doc.levelName} • {doc.fileSize}
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Zoom */}
            <div className="hidden sm:flex items-center bg-neutral-100 dark:bg-neutral-800 rounded-full p-1 gap-1 text-xs">
              <button
                onClick={() => setZoomLevel((z) => Math.max(0.8, z - 0.1))}
                title="បង្រួមអក្សរ"
                className="px-2.5 py-0.5 hover:bg-white dark:hover:bg-neutral-700 rounded-full text-neutral-700 dark:text-neutral-200 font-bold transition cursor-pointer"
              >
                A-
              </button>
              <button
                onClick={() => setZoomLevel((z) => Math.min(1.3, z + 0.1))}
                title="ពង្រីកអក្សរ"
                className="px-2.5 py-0.5 hover:bg-white dark:hover:bg-neutral-700 rounded-full text-neutral-700 dark:text-neutral-200 font-bold transition cursor-pointer"
              >
                A+
              </button>
            </div>

            {/* Page Nav */}
            <div className="flex items-center bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-full px-3 py-1 gap-2 text-xs font-semibold text-neutral-700 dark:text-neutral-300">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="p-0.5 hover:text-emerald-500 disabled:opacity-40 transition cursor-pointer"
              >
                ‹ មុន
              </button>
              <span className="px-1 text-[11px] font-mono">
                {currentPage} / {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="p-0.5 hover:text-emerald-500 disabled:opacity-40 transition cursor-pointer"
              >
                បន្ទាប់ ›
              </button>
            </div>

            {/* Download Button */}
            <button
              onClick={handleDownloadHTML}
              className="hidden md:flex items-center gap-1.5 px-4 py-1.5 bg-neutral-900 dark:bg-neutral-100 hover:bg-neutral-800 dark:hover:bg-neutral-200 text-white dark:text-neutral-950 rounded-full text-xs font-semibold shadow-xs transition cursor-pointer"
            >
              <span>📥</span>
              <span>ទាញយក</span>
            </button>

            {/* Close Modal */}
            <button
              onClick={onClose}
              aria-label="Close Reader"
              className="p-2 rounded-full text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 transition cursor-pointer font-bold"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Reader Frame */}
        <div className="flex-1 w-full bg-neutral-100 dark:bg-neutral-950 p-4 sm:p-8 overflow-y-auto custom-scrollbar flex items-start justify-center">
          {doc.downloadUrl && doc.downloadUrl.startsWith('data:application/pdf') ? (
            <div className="w-full h-full min-h-[600px] flex flex-col rounded-[2rem] overflow-hidden shadow-xl border border-neutral-800">
              <iframe
                src={doc.downloadUrl}
                title={doc.title}
                className="w-full h-[70vh] rounded-[2rem] bg-neutral-900 border-0"
              />
            </div>
          ) : doc.downloadUrl && doc.downloadUrl.startsWith('data:image') ? (
            <div className="w-full max-w-3xl flex justify-center p-6 bg-white dark:bg-neutral-900 rounded-[2rem] shadow-xl border border-neutral-200 dark:border-neutral-800">
              <img
                src={doc.downloadUrl}
                alt={doc.title}
                className="max-h-[75vh] object-contain rounded-xl shadow-xs"
              />
            </div>
          ) : (
            <div
              className="w-full max-w-3xl bg-white dark:bg-neutral-900 text-neutral-800 dark:text-neutral-100 p-8 sm:p-10 rounded-[2rem] shadow-xl border border-neutral-200 dark:border-neutral-800 flex flex-col justify-between min-h-[560px] transition-transform duration-150"
              style={{ transform: `scale(${zoomLevel})`, transformOrigin: 'top center' }}
            >
              <div>
                {/* Header Paper Stamp */}
                <div className="border-b border-neutral-200 dark:border-neutral-800 pb-5 mb-6 text-center">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/80 px-3 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800/60">
                    ព្រះរាជាណាចក្រកម្ពុជា • ជាតិ សាសនា ព្រះមហាក្សត្រ
                  </span>
                  <h2 className="text-base sm:text-xl font-bold mt-3 text-neutral-900 dark:text-neutral-100">
                    {activePage.title}
                  </h2>
                  <div className="text-[11px] text-neutral-500 mt-2 flex items-center justify-center gap-2">
                    <span>
                      កម្រិត៖ <b>{doc.levelName}</b>
                    </span>
                    <span>•</span>
                    <span>
                      អ្នករៀបរៀង៖ <b>{doc.author}</b>
                    </span>
                  </div>
                </div>

                {/* Page Content */}
                <div className="page-content-wrapper">
                  <MathView content={activePage.content} />
                </div>
              </div>

              {/* Bottom Footer */}
              <div className="pt-6 mt-8 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between text-[10px] text-neutral-400">
                <span>ឯកសារបណ្ណាល័យគណិតវិទ្យាឌីជីថល (CDML Cambodia)</span>
                <span>
                  ទំព័រទី {currentPage} នៃ {totalPages}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Reader Footer Toolbar */}
        <div className="p-3 sm:p-4 border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 flex items-center justify-between text-xs text-neutral-500 shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-xs">បណ្ណាល័យគណិតវិទ្យាឌីជីថល CDML (សៀវភៅ & វិញ្ញាសាស្របតាម MoEYS)</span>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-4 py-1.5 rounded-full bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 text-neutral-700 dark:text-neutral-300 font-semibold disabled:opacity-40 cursor-pointer"
            >
              ‹ ថយក្រោយ
            </button>
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-4 py-1.5 rounded-full bg-neutral-900 dark:bg-neutral-100 hover:bg-neutral-800 dark:hover:bg-neutral-200 text-white dark:text-neutral-950 font-semibold shadow-xs disabled:opacity-40 cursor-pointer"
            >
              ទំព័របន្ទាប់ ›
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
