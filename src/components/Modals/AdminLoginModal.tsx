import React, { useState } from 'react';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (u: string, p: string) => boolean;
  onShowToast: (msg: string) => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  onClose,
  onLogin,
  onShowToast,
}) => {
  const [username, setUsername] = useState('VISALCHRUN');
  const [password, setPassword] = useState('');
  const [hasError, setHasError] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = onLogin(username.trim(), password.trim());
    if (success) {
      setHasError(false);
      setPassword('');
      onShowToast('🎉 ស្វាគមន៍លោកគ្រូ ជ្រុន វិសាល (Admin)!');
      onClose();
    } else {
      setHasError(true);
    }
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
            🔐
          </div>
          <div>
            <h3 className="font-bold text-lg text-neutral-900 dark:text-neutral-100">
              ផ្ទៀងផ្ទាត់គណនី Admin
            </h3>
            <p className="text-xs text-neutral-500">សម្រាប់លោកគ្រូ ជ្រុន វិសាល ប៉ុណ្ណោះ</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
              Username *
            </label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                setHasError(false);
              }}
              placeholder="VISALCHRUN"
              className="w-full px-4 py-2.5 text-xs sm:text-sm bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-200 dark:border-neutral-800 rounded-full uppercase font-mono tracking-wider focus:outline-none focus:ring-2 focus:ring-emerald-500 text-neutral-900 dark:text-neutral-100"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
              Password *
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setHasError(false);
              }}
              placeholder="••••••••"
              className="w-full px-4 py-2.5 text-xs sm:text-sm bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-200 dark:border-neutral-800 rounded-full focus:outline-none focus:ring-2 focus:ring-emerald-500 text-neutral-900 dark:text-neutral-100"
            />
          </div>

          {hasError && (
            <p className="text-xs text-rose-500 font-semibold px-2">
              ❌ ឈ្មោះគណនី ឬពាក្យសម្ងាត់មិនត្រឹមត្រូវទេ! (គន្លឹះ: VISALCHRUN / Vee#6236)
            </p>
          )}

          <div className="flex gap-2.5 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 rounded-full text-xs font-semibold cursor-pointer"
            >
              បោះបង់
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 bg-neutral-900 dark:bg-neutral-100 hover:bg-neutral-800 dark:hover:bg-neutral-200 text-white dark:text-neutral-950 rounded-full text-xs font-semibold shadow-xs cursor-pointer transition"
            >
              🔓 ចូលគណនី Admin
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
