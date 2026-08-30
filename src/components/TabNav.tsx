import React from 'react';

export type TabKey =
  | 'library'
  | 'documents'
  | 'students'
  | 'admin-panel'
  | 'quiz'
  | 'lab'
  | 'dashboard'
  | 'offline';

interface TabNavProps {
  activeTab: TabKey;
  docCount: number;
  savedCount: number;
  isAdmin: boolean;
  onSelectTab: (tab: TabKey) => void;
  onAdminTabClick: () => void;
}

export const TabNav: React.FC<TabNavProps> = ({
  activeTab,
  docCount,
  savedCount,
  isAdmin,
  onSelectTab,
  onAdminTabClick,
}) => {
  const tabs = [
    { id: 'library' as TabKey, label: '📚 បណ្ណាល័យមេរៀន' },
    { id: 'documents' as TabKey, label: `📑 បណ្តុំឯកសារ & PDF (${docCount})` },
    { id: 'students' as TabKey, label: '👨‍🎓 ឈ្មោះសិស្ស & តារាងកិត្តិយស' },
    {
      id: 'admin-panel' as TabKey,
      label: '⚙️ ផ្ទាំង Admin (លោកគ្រូ វិសាល)',
      isSpecialAdmin: true,
    },
    { id: 'quiz' as TabKey, label: '🎯 អនុវត្ត & Quiz' },
    { id: 'lab' as TabKey, label: '🧪 បន្ទប់ពិសោធន៍គណិត' },
    { id: 'dashboard' as TabKey, label: '🏆 សមិទ្ធផល & ស្ថិតិ' },
    { id: 'offline' as TabKey, label: `💾 ឯកសារ Offline (${savedCount})` },
  ];

  return (
    <div className="border-b border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-950/80 backdrop-blur-md overflow-x-auto custom-scrollbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex space-x-1.5 sm:space-x-2 py-2 text-xs sm:text-sm font-medium whitespace-nowrap">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                if (tab.isSpecialAdmin) {
                  onAdminTabClick();
                } else {
                  onSelectTab(tab.id);
                }
              }}
              className={`px-3.5 py-1.5 rounded-full flex items-center gap-1.5 transition text-xs font-medium cursor-pointer ${
                isActive
                  ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-950 font-semibold shadow-sm'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-900'
              }`}
            >
              <span>{tab.label}</span>
              {tab.isSpecialAdmin && <span className="text-[10px]">{isAdmin ? '🔓' : '🔒'}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
};
