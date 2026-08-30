import React from 'react';
import { StudentProfile } from '../types';

interface HeaderProps {
  studentProfile: StudentProfile;
  userPoints: number;
  isOffline: boolean;
  isAdmin: boolean;
  isDarkMode: boolean;
  docCount: number;
  onOpenProfile: () => void;
  onOpenUpload: () => void;
  onOpenAddFormula: () => void;
  onToggleOffline: () => void;
  onToggleTheme: () => void;
  onAdminClick: () => void;
  onSearch: (query: string) => void;
  onHomeClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  studentProfile,
  userPoints,
  isOffline,
  isAdmin,
  isDarkMode,
  onOpenProfile,
  onOpenUpload,
  onOpenAddFormula,
  onToggleOffline,
  onToggleTheme,
  onAdminClick,
  onSearch,
  onHomeClick,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-neutral-950/90 backdrop-blur-md border-b border-neutral-200 dark:border-neutral-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3">
          {/* Logo & Brand */}
          <div
            className="flex items-center space-x-3 cursor-pointer select-none"
            onClick={onHomeClick}
          >
            <div className="w-9 h-9 bg-indigo-500 rounded-xl flex items-center justify-center font-bold text-white shadow-md shadow-indigo-500/20 shrink-0">
              <span className="text-base font-bold">CD</span>
            </div>
            <div>
              <span className="text-lg font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 block leading-tight">
                CDML Cambodia
              </span>
              <span className="text-[11px] text-neutral-500 uppercase tracking-widest font-medium hidden sm:inline">
                Math Intelligence & Library
              </span>
            </div>
          </div>

          {/* Search Input */}
          <div className="flex-1 max-w-md mx-2 hidden md:block">
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-neutral-400">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </span>
              <input
                type="text"
                onChange={(e) => onSearch(e.target.value)}
                placeholder="ស្វែងរកមេរៀន, រូបមន្ត, ឯកសារ PDF (ឧ. អាំងតេក្រាល, ថ្នាក់ទី១២)..."
                className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white dark:focus:bg-neutral-900 transition text-neutral-800 dark:text-neutral-200 placeholder-neutral-500"
              />
            </div>
          </div>

          {/* Utilities & Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Student Chip */}
            <button
              onClick={onOpenProfile}
              className="flex items-center gap-1.5 bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 px-3 py-1.5 rounded-full text-xs font-medium text-neutral-800 dark:text-neutral-300 hover:border-indigo-500/50 transition cursor-pointer"
              title="កែប្រែព័ត៌មានសិស្ស"
            >
              <span>{studentProfile.avatar}</span>
              <span className="max-w-[85px] truncate font-medium">{studentProfile.name}</span>
              <span className="text-[10px] text-neutral-400">✏️</span>
            </button>

            {/* Upload Doc Button */}
            <button
              onClick={onOpenUpload}
              className="flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold px-3.5 py-1.5 rounded-full text-xs transition shadow-sm cursor-pointer"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
              <span className="hidden sm:inline">Upload</span>
            </button>

            {/* XP Points Bento Pill */}
            <div className="flex items-center bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 px-3 py-1.5 rounded-full text-neutral-800 dark:text-neutral-200 text-xs font-semibold">
              <span className="mr-1 text-amber-500">⚡</span>
              <span className="font-mono font-bold text-amber-500">{userPoints}</span>
              <span className="ml-1 text-[10px] text-neutral-500 uppercase tracking-wider">XP</span>
            </div>

            {/* Offline Mode Toggle */}
            <button
              onClick={onToggleOffline}
              title="ប្តូររបៀប Offline / អនឡាញ"
              className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 hover:border-neutral-400 dark:hover:border-neutral-700 transition cursor-pointer"
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  isOffline ? 'bg-amber-500' : 'bg-emerald-400 animate-pulse'
                }`}
              />
              <span className="hidden sm:inline text-[11px] font-medium">{isOffline ? 'Offline' : 'Online'}</span>
            </button>

            {/* Admin Header Action */}
            <button
              onClick={onAdminClick}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer ${
                isAdmin
                  ? 'bg-amber-400 text-neutral-950 font-bold'
                  : 'bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-800'
              }`}
            >
              <span>{isAdmin ? '👨‍🏫 Admin' : '🔐 Admin'}</span>
            </button>

            {/* Add Formula (Admin Quick Access) */}
            {isAdmin && (
              <button
                onClick={onOpenAddFormula}
                title="បន្ថែមរូបមន្តគណិតវិទ្យា (Admin)"
                className="hidden sm:flex items-center gap-1 bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-full text-xs font-bold transition cursor-pointer"
              >
                <span>➕ រូបមន្ត</span>
              </button>
            )}

            {/* Theme Toggle */}
            <button
              onClick={onToggleTheme}
              aria-label="Toggle Theme"
              className="p-2 rounded-full text-neutral-500 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200 bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 transition cursor-pointer"
            >
              {isDarkMode ? (
                <svg className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg className="w-4 h-4 text-neutral-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
