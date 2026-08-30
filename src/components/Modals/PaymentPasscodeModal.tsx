import React, { useState } from 'react';
import { DocumentItem } from '../../types';

interface PaymentPasscodeModalProps {
  document: DocumentItem | null;
  telegramNumber: string;
  onClose: () => void;
  onVerifyPasscode: (code: string) => { success: boolean; message: string };
  onShowToast: (msg: string) => void;
}

export const PaymentPasscodeModal: React.FC<PaymentPasscodeModalProps> = ({
  document: doc,
  telegramNumber,
  onClose,
  onVerifyPasscode,
  onShowToast,
}) => {
  const [passcodeInput, setPasscodeInput] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  if (!doc) return null;

  const handleCopyTelegram = () => {
    navigator.clipboard.writeText(telegramNumber);
    onShowToast(`📋 បានចម្លងលេខ Telegram: ${telegramNumber}`);
  };

  const handleUnlock = () => {
    if (!passcodeInput.trim()) {
      setErrorMessage('⚠️ សូមវាយបញ្ចូលលេខ Passcode ជាមុនសិន!');
      return;
    }

    const result = onVerifyPasscode(passcodeInput.trim());
    if (!result.success) {
      setErrorMessage(result.message);
    } else {
      setErrorMessage('');
      onShowToast(result.message);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-neutral-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white dark:bg-neutral-900 w-full max-w-lg rounded-[2.5rem] border border-neutral-200 dark:border-neutral-800 shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-6 border-b border-neutral-100 dark:border-neutral-800 flex items-center justify-between bg-neutral-50/50 dark:bg-neutral-950/40">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-neutral-950 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-white flex items-center justify-center text-xl shadow-xs">
              💳
            </div>
            <div>
              <h3 className="font-bold text-lg text-neutral-900 dark:text-neutral-100">
                ទូទាត់ប្រាក់ទិញសៀវភៅ (2.00$)
              </h3>
              <p className="text-xs text-neutral-500">
                ១ កូដ ដោះសោបានតែ ១ សៀវភៅគត់ (One-time, 1 book)
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 cursor-pointer font-bold"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-5 custom-scrollbar text-sm">
          {/* Book Details */}
          <div className="p-5 rounded-[2rem] bg-neutral-50 dark:bg-neutral-950/60 border border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
            <div className="truncate mr-3">
              <span className="text-[11px] font-semibold text-neutral-500 block">
                {doc.author}
              </span>
              <h4 className="font-bold text-neutral-900 dark:text-neutral-100 text-base truncate">
                {doc.title}
              </h4>
            </div>
            <div className="text-right shrink-0">
              <span className="text-xs text-neutral-400 block">តម្លៃសៀវភៅ</span>
              <span className="text-xl font-black text-emerald-600 dark:text-emerald-400 font-mono">
                2.00$
              </span>
              <span className="text-[10px] text-neutral-400 block">(8,000 ៛)</span>
            </div>
          </div>

          {/* Telegram Info */}
          <div className="p-5 rounded-[2rem] bg-sky-50/50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800/60 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">✈️</span>
                <div>
                  <span className="font-bold text-neutral-900 dark:text-neutral-100 text-xs block">
                    Telegram ផ្ញើបង្កាន់ដៃទទួល Passcode
                  </span>
                  <span className="text-base font-mono font-black text-sky-600 dark:text-sky-400">
                    {telegramNumber}
                  </span>
                </div>
              </div>
              <button
                onClick={handleCopyTelegram}
                className="px-3.5 py-1.5 bg-sky-500 hover:bg-sky-600 text-white rounded-full text-xs font-semibold shadow-xs cursor-pointer transition"
              >
                📋 ចម្លងលេខ
              </button>
            </div>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
              ផ្ទេរប្រាក់ <b>2$ (8,000 ៛)</b> រួចផ្ញើបង្កាន់ដៃទៅកាន់ Telegram ខាងលើ លោកគ្រូ ជ្រុន វិសាល
              នឹងផ្តល់ <b>Passcode ដោះសោរៀងខ្លួនសម្រាប់សៀវភៅនេះ</b> ជូនភ្លាមៗ។
            </p>
          </div>

          {/* Passcode Verification Box */}
          <div className="p-5 rounded-[2rem] bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/60 space-y-3">
            <label
              htmlFor="unlock-passcode-input"
              className="text-xs font-bold text-neutral-800 dark:text-neutral-200 flex items-center justify-between"
            >
              <span className="flex items-center gap-1.5">
                🔑 បញ្ចូលលេខកូដ Passcode ដោះសោសៀវភៅនេះ *
              </span>
              <span className="text-[10px] text-rose-500 font-semibold bg-rose-50 dark:bg-rose-950/60 px-2.5 py-0.5 rounded-full border border-rose-200 dark:border-rose-800">
                ⚡ ១ កូដ = ១ សៀវភៅគត់
              </span>
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                id="unlock-passcode-input"
                value={passcodeInput}
                onChange={(e) => {
                  setPasscodeInput(e.target.value);
                  setErrorMessage('');
                }}
                onKeyDown={(e) => e.key === 'Enter' && handleUnlock()}
                placeholder="វាយលេខកូដសម្ងាត់ទីនេះ..."
                className="flex-1 px-4 py-2.5 text-xs sm:text-sm uppercase font-mono tracking-wider bg-white dark:bg-neutral-900 border border-amber-300 dark:border-amber-700/80 rounded-full focus:ring-2 focus:ring-amber-500 focus:outline-none text-neutral-900 dark:text-white"
              />
              <button
                onClick={handleUnlock}
                className="px-5 py-2.5 bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold rounded-full text-xs shadow-xs transition flex items-center gap-1 whitespace-nowrap cursor-pointer"
              >
                <span>🔓 ដោះសោ</span>
              </button>
            </div>
            {errorMessage && (
              <p className="text-[11px] text-rose-500 font-medium">{errorMessage}</p>
            )}
            <p className="text-[10px] text-neutral-500">
              💡 លេខកូដនីមួយៗដោះសោបានតែ ១ សៀវភៅប៉ុណ្ណោះ និងអាចប្រើបានតែម្តងគត់ (One-time use)
            </p>
          </div>

          <a
            href={`https://t.me/+855${telegramNumber.replace(/^0/, '')}`}
            target="_blank"
            rel="noreferrer"
            className="w-full py-3 bg-neutral-900 dark:bg-neutral-100 hover:bg-neutral-800 dark:hover:bg-neutral-200 text-white dark:text-neutral-950 rounded-full font-bold text-center flex items-center justify-center gap-2 shadow-xs transition text-xs"
          >
            <span>💬 ឆាតទិញ និងស្នើសុំ Passcode តាម Telegram ({telegramNumber})</span>
          </a>
        </div>
      </div>
    </div>
  );
};
