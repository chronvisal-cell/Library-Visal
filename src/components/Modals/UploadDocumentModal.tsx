import React, { useState } from 'react';
import { GradeLevel, DocumentCategory, DocumentItem } from '../../types';

interface UploadDocumentModalProps {
  isOpen: boolean;
  uploaderName: string;
  onClose: () => void;
  onUpload: (doc: DocumentItem) => void;
  onShowToast: (msg: string) => void;
}

export const UploadDocumentModal: React.FC<UploadDocumentModalProps> = ({
  isOpen,
  uploaderName,
  onClose,
  onUpload,
  onShowToast,
}) => {
  const [title, setTitle] = useState('');
  const [level, setLevel] = useState<GradeLevel>('bacii');
  const [category, setCategory] = useState<DocumentCategory>('exam');
  const [fileObject, setFileObject] = useState<{ name: string; size: string; dataUrl: string } | null>(
    null
  );
  const [isDragOver, setIsDragOver] = useState(false);

  if (!isOpen) return null;

  const processFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setFileObject({
        name: file.name,
        size: `${(file.size / 1024).toFixed(1)} KB`,
        dataUrl: result,
      });
      if (!title) {
        setTitle(file.name.replace(/\.[^/.]+$/, ''));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      onShowToast('⚠️ សូមបញ្ចូលចំណងជើងឯកសារ!');
      return;
    }

    const levelNames: Record<GradeLevel, string> = {
      all: 'ទាំងអស់',
      primary: 'បឋមសិក្សា (១-៦)',
      junior: 'អនុវិទ្យាល័យ (៧-៩)',
      high: 'វិទ្យាល័យ (១០-១២)',
      bacii: 'ថ្នាក់ទី១២ (បាក់ឌុប)',
    };

    const categoryNames: Record<DocumentCategory, string> = {
      all: 'ទាំងអស់',
      exam: 'វិញ្ញាសាប្រឡង',
      textbook: 'សៀវភៅពុម្ព & មេរៀន',
      worksheet: 'សន្លឹកកិច្ចការ',
      user_upload: 'ឯកសារ Upload',
    };

    const newDoc: DocumentItem = {
      id: `doc-u-${Date.now()}`,
      title: title.trim(),
      level,
      levelName: levelNames[level],
      category,
      categoryName: categoryNames[category],
      author: uploaderName || 'សិស្ស',
      desc: 'ឯកសារផ្តល់ជូនសម្រាប់ការសិក្សា និងស្រាវជ្រាវគណិតវិទ្យា។',
      fileType: fileObject?.name.endsWith('.png') || fileObject?.name.endsWith('.jpg') ? 'image' : 'pdf',
      fileSize: fileObject?.size || '1.5 MB',
      price: 2,
      priceFormatted: '2.00$ (1 Book)',
      dateAdded: new Date().toISOString().split('T')[0],
      downloadUrl: fileObject?.dataUrl || '#',
      isUserUploaded: true,
      isUnlocked: true,
    };

    onUpload(newDoc);
    onShowToast('🎉 បានបញ្ចូលឯកសារជោគជ័យ! (+50 XP)');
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
            📤
          </div>
          <div>
            <h3 className="font-bold text-lg text-neutral-900 dark:text-neutral-100">
              បញ្ចូលឯកសារថ្មី (Upload to Library)
            </h3>
            <p className="text-xs text-neutral-500">គាំទ្រការផ្ទុកឯកសារ PDF ឬរូបភាពសម្រាប់សិស្សានុសិស្ស</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
              ចំណងជើងឯកសារ *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="ឧ. វិញ្ញាសាគណិតវិទ្យា ឆមាសទី២"
              className="w-full px-4 py-2.5 text-xs sm:text-sm bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-200 dark:border-neutral-800 rounded-full focus:ring-2 focus:ring-emerald-500 focus:outline-none text-neutral-900 dark:text-neutral-100"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                កម្រិតថ្នាក់
              </label>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value as GradeLevel)}
                className="w-full px-4 py-2.5 text-xs sm:text-sm bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-200 dark:border-neutral-800 rounded-full focus:ring-2 focus:ring-emerald-500 focus:outline-none text-neutral-900 dark:text-neutral-100"
              >
                <option value="bacii">ថ្នាក់ទី១២ (បាក់ឌុប)</option>
                <option value="high">វិទ្យាល័យ (១០-១២)</option>
                <option value="junior">អនុវិទ្យាល័យ (៧-៩)</option>
                <option value="primary">បឋមសិក្សា (១-៦)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                ប្រភេទ
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as DocumentCategory)}
                className="w-full px-4 py-2.5 text-xs sm:text-sm bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-200 dark:border-neutral-800 rounded-full focus:ring-2 focus:ring-emerald-500 focus:outline-none text-neutral-900 dark:text-neutral-100"
              >
                <option value="exam">វិញ្ញាសាប្រឡង</option>
                <option value="textbook">សៀវភៅពុម្ព & មេរៀន</option>
                <option value="worksheet">សន្លឹកកិច្ចការ</option>
              </select>
            </div>
          </div>

          {/* Drag & Drop Area */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragOver(true);
            }}
            onDragLeave={() => setIsDragOver(false)}
            onDrop={handleDrop}
            onClick={() => document.getElementById('file-upload-input')?.click()}
            className={`border-2 border-dashed rounded-[2rem] p-6 text-center cursor-pointer transition relative ${
              isDragOver
                ? 'border-emerald-500 bg-emerald-500/10'
                : 'border-neutral-300 dark:border-neutral-800 hover:border-emerald-500 bg-neutral-50/50 dark:bg-neutral-950/40'
            }`}
          >
            <input
              type="file"
              id="file-upload-input"
              className="hidden"
              accept=".pdf,image/*,.json,.txt"
              onChange={handleFileChange}
            />
            <span className="text-3xl block mb-2">📄</span>
            <p className="text-xs font-semibold text-neutral-800 dark:text-neutral-200">
              {fileObject ? fileObject.name : 'ចុចទីនេះ ឬអូសទម្លាក់ឯកសារ (Drag & Drop) ចូល'}
            </p>
            <p className="text-[10px] text-neutral-400 mt-1">
              {fileObject ? `ទំហំ៖ ${fileObject.size}` : 'គាំទ្រប្រភេទ PDF, JPG, PNG'}
            </p>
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
              📤 Upload ឯកសារ
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
