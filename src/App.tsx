import React, { useState, useEffect } from 'react';
import {
  Lesson,
  DocumentItem,
  QuizQuestion,
  PasscodeItem,
  StudentProfile,
} from './types';
import {
  INITIAL_STUDENT_PROFILE,
  INITIAL_PASSCODES,
  INITIAL_DOCUMENTS,
  INITIAL_LESSONS,
  INITIAL_QUIZ,
  INITIAL_STUDENTS,
} from './data/initialData';
import { Header } from './components/Header';
import { TabNav, TabKey } from './components/TabNav';
import { LessonLibraryView } from './components/LessonLibraryView';
import { DocumentsView } from './components/DocumentsView';
import { StudentsView } from './components/StudentsView';
import { AdminPanelView } from './components/AdminPanelView';
import { QuizView } from './components/QuizView';
import { MathLabView } from './components/MathLabView';
import { DashboardView } from './components/DashboardView';
import { OfflineView } from './components/OfflineView';

// Modals
import { DocumentViewerModal } from './components/Modals/DocumentViewerModal';
import { PaymentPasscodeModal } from './components/Modals/PaymentPasscodeModal';
import { StudentProfileModal } from './components/Modals/StudentProfileModal';
import { AddFormulaModal } from './components/Modals/AddFormulaModal';
import { AddQuizModal } from './components/Modals/AddQuizModal';
import { UploadDocumentModal } from './components/Modals/UploadDocumentModal';
import { AdminLoginModal } from './components/Modals/AdminLoginModal';
import { LessonDetailModal } from './components/Modals/LessonDetailModal';

export default function App() {
  // Navigation & Theme
  const [activeTab, setActiveTab] = useState<TabKey>('library');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return (
      localStorage.getItem('cdml_theme') === 'dark' ||
      window.matchMedia('(prefers-color-scheme: dark)').matches
    );
  });
  const [isOffline, setIsOffline] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Super Admin Authentication
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    return sessionStorage.getItem('cdml_admin_authenticated') === 'true';
  });

  // Toast Notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Student Profile
  const [studentProfile, setStudentProfile] = useState<StudentProfile>(() => {
    try {
      const saved = localStorage.getItem('cdml_student_profile');
      return saved ? JSON.parse(saved) : INITIAL_STUDENT_PROFILE;
    } catch {
      return INITIAL_STUDENT_PROFILE;
    }
  });

  // Core Data Collections
  const [lessons, setLessons] = useState<Lesson[]>(() => {
    try {
      const saved = localStorage.getItem('cdml_lessons');
      return saved ? JSON.parse(saved) : INITIAL_LESSONS;
    } catch {
      return INITIAL_LESSONS;
    }
  });

  const [documents, setDocuments] = useState<DocumentItem[]>(() => {
    try {
      const saved = localStorage.getItem('cdml_documents');
      return saved ? JSON.parse(saved) : INITIAL_DOCUMENTS;
    } catch {
      return INITIAL_DOCUMENTS;
    }
  });

  const [quizzes, setQuizzes] = useState<QuizQuestion[]>(() => {
    try {
      const saved = localStorage.getItem('cdml_quiz_questions');
      return saved ? JSON.parse(saved) : INITIAL_QUIZ;
    } catch {
      return INITIAL_QUIZ;
    }
  });

  const [passcodes, setPasscodes] = useState<PasscodeItem[]>(() => {
    try {
      const saved = localStorage.getItem('cdml_active_passcodes');
      return saved ? JSON.parse(saved) : INITIAL_PASSCODES;
    } catch {
      return INITIAL_PASSCODES;
    }
  });

  const [unlockedDocIds, setUnlockedDocIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('cdml_unlocked_docs');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [savedLessonIds, setSavedLessonIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('cdml_saved_lessons');
      return saved ? JSON.parse(saved) : ['les-1', 'les-2'];
    } catch {
      return ['les-1', 'les-2'];
    }
  });

  // Admin Configs
  const [telegramNumber, setTelegramNumber] = useState<string>(() => {
    return localStorage.getItem('cdml_telegram') || '0975494667';
  });

  const [bookPrice, setBookPrice] = useState<string>(() => {
    return localStorage.getItem('cdml_book_price') || '2.00$ (8,000 ៛)';
  });

  // Modals States
  const [viewerDoc, setViewerDoc] = useState<DocumentItem | null>(null);
  const [payDoc, setPayDoc] = useState<DocumentItem | null>(null);
  const [detailLesson, setDetailLesson] = useState<Lesson | null>(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isFormulaModalOpen, setIsFormulaModalOpen] = useState(false);
  const [isQuizModalOpen, setIsQuizModalOpen] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isAdminLoginModalOpen, setIsAdminLoginModalOpen] = useState(false);

  // Sync Dark Mode
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('cdml_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('cdml_theme', 'light');
    }
  }, [isDarkMode]);

  // Persist State Changes
  useEffect(() => {
    localStorage.setItem('cdml_student_profile', JSON.stringify(studentProfile));
  }, [studentProfile]);

  useEffect(() => {
    localStorage.setItem('cdml_lessons', JSON.stringify(lessons));
  }, [lessons]);

  useEffect(() => {
    localStorage.setItem('cdml_documents', JSON.stringify(documents));
  }, [documents]);

  useEffect(() => {
    localStorage.setItem('cdml_quiz_questions', JSON.stringify(quizzes));
  }, [quizzes]);

  useEffect(() => {
    localStorage.setItem('cdml_active_passcodes', JSON.stringify(passcodes));
  }, [passcodes]);

  useEffect(() => {
    localStorage.setItem('cdml_unlocked_docs', JSON.stringify(unlockedDocIds));
  }, [unlockedDocIds]);

  useEffect(() => {
    localStorage.setItem('cdml_saved_lessons', JSON.stringify(savedLessonIds));
  }, [savedLessonIds]);

  // Toast Helper
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 2800);
  };

  // XP Points helper
  const handleAddXP = (amount: number) => {
    setStudentProfile((prev) => ({
      ...prev,
      xp: prev.xp + amount,
    }));
  };

  // Toggle Save Lesson
  const handleToggleSaveLesson = (lessonId: string) => {
    setSavedLessonIds((prev) => {
      const exists = prev.includes(lessonId);
      const next = exists ? prev.filter((id) => id !== lessonId) : [...prev, lessonId];
      return next;
    });
  };

  // Admin Login
  const handleAdminLogin = (u: string, p: string) => {
    if (u.toUpperCase() === 'VISALCHRUN' && p === 'Vee#6236') {
      setIsAdmin(true);
      sessionStorage.setItem('cdml_admin_authenticated', 'true');
      setActiveTab('admin-panel');
      return true;
    }
    return false;
  };

  const handleAdminLogout = () => {
    setIsAdmin(false);
    sessionStorage.removeItem('cdml_admin_authenticated');
    setActiveTab('library');
    showToast('🔒 បានចាកចេញពីគណនី Admin');
  };

  // Passcode verification logic: 1 Code = 1 Book
  const handleVerifyPasscode = (codeEntered: string) => {
    const matchedIndex = passcodes.findIndex(
      (p) => p.code.toUpperCase() === codeEntered.toUpperCase()
    );

    if (matchedIndex === -1) {
      return {
        success: false,
        message: '❌ Passcode មិនត្រឹមត្រូវទេ! សូមទាក់ទងលោកគ្រូ វិសាល តាម Telegram: ' + telegramNumber,
      };
    }

    const matched = passcodes[matchedIndex];

    if (matched.status === 'Used') {
      return {
        success: false,
        message: `❌ Passcode នេះត្រូវបានប្រើប្រាស់រួចហើយ${
          matched.usedBy ? ` ដោយ ${matched.usedBy}` : ''
        }! (១ កូដ = ១ សៀវភៅគត់)`,
      };
    }

    // Success logic
    let targetDocId = payDoc ? payDoc.id : matched.appliesTo;
    if (matched.isMaster) {
      // Unlocks all documents
      const allIds = documents.map((d) => d.id);
      setUnlockedDocIds((prev) => Array.from(new Set([...prev, ...allIds])));
      setPasscodes((prev) => {
        const next = [...prev];
        next[matchedIndex] = {
          ...matched,
          status: 'Used',
          usedBy: `${studentProfile.name} (Master)`,
          usedAt: new Date().toLocaleDateString('km-KH'),
        };
        return next;
      });
      handleAddXP(100);
      return {
        success: true,
        message: '🎉 Master Passcode ដោះសោរាល់សៀវភៅទាំងអស់ក្នុងបណ្ណាល័យជោគជ័យ!',
      };
    }

    // Single doc unlock
    if (!targetDocId || targetDocId === 'all') {
      targetDocId = documents[0]?.id || 'doc-1';
    }

    setUnlockedDocIds((prev) => {
      if (!prev.includes(targetDocId)) return [...prev, targetDocId];
      return prev;
    });

    setPasscodes((prev) => {
      const next = [...prev];
      next[matchedIndex] = {
        ...matched,
        status: 'Used',
        unlocksDocId: targetDocId,
        usedBy: studentProfile.name || 'សិស្ស',
        usedAt: new Date().toLocaleDateString('km-KH'),
      };
      return next;
    });

    handleAddXP(40);
    const targetDocObj = documents.find((d) => d.id === targetDocId);
    return {
      success: true,
      message: `🎉 Passcode ត្រឹមត្រូវ! បានដោះសោសៀវភៅ "${targetDocObj?.title || 'សៀវភៅ'}" តែ ១ ក្បាលគត់ជោគជ័យ`,
    };
  };

  // Generate random passcode
  const handleGeneratePasscode = () => {
    const randomDoc = documents[Math.floor(Math.random() * documents.length)];
    const code =
      'MATH-' +
      Math.random().toString(36).substring(2, 6).toUpperCase() +
      '-' +
      Math.random().toString(36).substring(2, 6).toUpperCase();

    const newPass: PasscodeItem = {
      code,
      type: `កូដ 1-Time (${randomDoc ? randomDoc.title.substring(0, 16) + '...' : 'សៀវភៅ'})`,
      status: 'Active',
      isMaster: false,
      appliesTo: randomDoc ? randomDoc.id : 'doc-1',
      usedBy: null,
      usedAt: null,
    };

    setPasscodes((prev) => [newPass, ...prev]);
    showToast(`🔑 បានបង្កើត Passcode 1-Time ថ្មី៖ ${code}`);
  };

  const handleAddCustomPasscode = (codeVal: string) => {
    const val = codeVal.trim().toUpperCase();
    if (passcodes.some((p) => p.code.toUpperCase() === val)) {
      showToast('⚠️ Passcode នេះមានក្នុងប្រព័ន្ធរួចហើយ!');
      return;
    }
    const newPass: PasscodeItem = {
      code: val,
      type: 'កូដ 1-Time (កំណត់ដោយ Admin)',
      status: 'Active',
      isMaster: false,
      appliesTo: documents[0]?.id || 'doc-1',
      usedBy: null,
      usedAt: null,
    };
    setPasscodes((prev) => [newPass, ...prev]);
    showToast(`✅ បានបន្ថែម Passcode៖ ${val}`);
  };

  // Backup Export
  const handleExportBackup = () => {
    const data = {
      app: 'Cambodia Digital Math Library',
      exportedAt: new Date().toISOString(),
      admin: 'VISALCHRUN (លោកគ្រូ ជ្រុន វិសាល)',
      studentProfile,
      passcodes,
      lessons,
      documents,
      quizzes,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `CDML_System_Backup_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('💾 បានទាញយកទិន្នន័យ Backup ជោគជ័យ!');
  };

  return (
    <div className="min-h-screen bg-neutral-100 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 flex flex-col font-sans transition-colors duration-200 selection:bg-indigo-500 selection:text-white">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-950 px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 border border-neutral-800 dark:border-neutral-300 max-w-sm animate-in fade-in slide-in-from-bottom-5 duration-200">
          <span className="text-lg">✨</span>
          <span className="text-xs sm:text-sm font-medium tracking-tight">{toastMessage}</span>
        </div>
      )}

      {/* Main Header */}
      <Header
        studentProfile={studentProfile}
        userPoints={studentProfile.xp}
        isOffline={isOffline}
        isAdmin={isAdmin}
        isDarkMode={isDarkMode}
        docCount={documents.length}
        onOpenProfile={() => setIsProfileModalOpen(true)}
        onOpenUpload={() => setIsUploadModalOpen(true)}
        onOpenAddFormula={() => setIsFormulaModalOpen(true)}
        onToggleOffline={() => {
          setIsOffline((o) => !o);
          showToast(!isOffline ? '📡 បានប្តូរទៅកាន់របៀប Offline Cache' : '🌐 ភ្ជាប់ការទំនាក់ទំនងអនឡាញវិញ');
        }}
        onToggleTheme={() => setIsDarkMode((d) => !d)}
        onAdminClick={() => {
          if (isAdmin) {
            setActiveTab('admin-panel');
          } else {
            setIsAdminLoginModalOpen(true);
          }
        }}
        onSearch={(q) => setSearchQuery(q)}
        onHomeClick={() => setActiveTab('library')}
      />

      {/* Tab Navigation */}
      <TabNav
        activeTab={activeTab}
        docCount={documents.length}
        savedCount={savedLessonIds.length}
        isAdmin={isAdmin}
        onSelectTab={(tab) => setActiveTab(tab)}
        onAdminTabClick={() => {
          if (isAdmin) {
            setActiveTab('admin-panel');
          } else {
            setIsAdminLoginModalOpen(true);
            showToast('⚠️ ផ្នែកនេះសម្រាប់លោកគ្រូ ជ្រុន វិសាល (Admin Login)');
          }
        }}
      />

      {/* Main Content View Switcher */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'library' && (
          <LessonLibraryView
            lessons={lessons}
            savedLessonIds={savedLessonIds}
            searchQuery={searchQuery}
            onOpenUpload={() => setIsUploadModalOpen(true)}
            onSelectDocTab={() => setActiveTab('documents')}
            onOpenLessonDetail={(les) => setDetailLesson(les)}
            onToggleSaveLesson={handleToggleSaveLesson}
          />
        )}

        {activeTab === 'documents' && (
          <DocumentsView
            documents={documents}
            unlockedDocIds={unlockedDocIds}
            telegramNumber={telegramNumber}
            onOpenUpload={() => setIsUploadModalOpen(true)}
            onOpenPasscodeModal={(doc) => setPayDoc(doc)}
            onOpenDirectPasscode={() => setPayDoc(documents[0] || null)}
            onOpenDocViewer={(doc) => setViewerDoc(doc)}
          />
        )}

        {activeTab === 'students' && (
          <StudentsView
            students={INITIAL_STUDENTS}
            currentProfile={studentProfile}
            onOpenEditProfile={() => setIsProfileModalOpen(true)}
          />
        )}

        {activeTab === 'admin-panel' && (
          <AdminPanelView
            lessons={lessons}
            passcodes={passcodes}
            quizzes={quizzes}
            documents={documents}
            telegramNumber={telegramNumber}
            bookPrice={bookPrice}
            onLogout={handleAdminLogout}
            onOpenAddFormula={() => setIsFormulaModalOpen(true)}
            onOpenAddQuiz={() => setIsQuizModalOpen(true)}
            onGeneratePasscode={handleGeneratePasscode}
            onAddCustomPasscode={handleAddCustomPasscode}
            onCreateLesson={(newLes) => setLessons((prev) => [newLes, ...prev])}
            onDeleteQuiz={(qid) => {
              setQuizzes((prev) => prev.filter((q) => q.id !== qid));
              showToast('🗑️ បានលុប Quiz ចេញពីប្រព័ន្ធ');
            }}
            onDeleteDoc={(did) => {
              setDocuments((prev) => prev.filter((d) => d.id !== did));
              showToast('🗑️ បានលុបឯកសារចេញពីបណ្ណាល័យ');
            }}
            onUpdateTelegram={(num) => {
              setTelegramNumber(num);
              localStorage.setItem('cdml_telegram', num);
              showToast(`✅ បានប្តូរលេខ Telegram ទៅ៖ ${num}`);
            }}
            onUpdatePrice={(pr) => {
              setBookPrice(pr);
              localStorage.setItem('cdml_book_price', pr);
              showToast(`✅ បានកំណត់តម្លៃសៀវភៅ៖ ${pr}`);
            }}
            onShowToast={showToast}
            onExportBackup={handleExportBackup}
          />
        )}

        {activeTab === 'quiz' && (
          <QuizView
            quizzes={quizzes}
            onAddXP={handleAddXP}
            onOpenAddQuiz={() => setIsQuizModalOpen(true)}
            onFinishQuiz={() => setActiveTab('dashboard')}
            onShowToast={showToast}
          />
        )}

        {activeTab === 'lab' && <MathLabView />}

        {activeTab === 'dashboard' && (
          <DashboardView
            studentProfile={studentProfile}
            userPoints={studentProfile.xp}
            savedLessonsCount={savedLessonIds.length}
            unlockedDocsCount={unlockedDocIds.length}
            uploadedDocsCount={documents.filter((d) => d.isUserUploaded).length}
            lessons={lessons}
            documents={documents}
            onOpenLessonDetail={(les) => setDetailLesson(les)}
            onOpenDocViewer={(doc) => setViewerDoc(doc)}
          />
        )}

        {activeTab === 'offline' && (
          <OfflineView
            savedLessons={lessons.filter((l) => savedLessonIds.includes(l.id))}
            onOpenLessonDetail={(les) => setDetailLesson(les)}
            onRemoveSavedLesson={handleToggleSaveLesson}
            onGoToLibrary={() => setActiveTab('library')}
          />
        )}
      </main>

      {/* Global Modals */}
      <DocumentViewerModal
        document={viewerDoc}
        onClose={() => setViewerDoc(null)}
        onShowToast={showToast}
      />

      <PaymentPasscodeModal
        document={payDoc}
        telegramNumber={telegramNumber}
        onClose={() => setPayDoc(null)}
        onVerifyPasscode={handleVerifyPasscode}
        onShowToast={showToast}
      />

      <LessonDetailModal
        lesson={detailLesson}
        isSaved={detailLesson ? savedLessonIds.includes(detailLesson.id) : false}
        onClose={() => setDetailLesson(null)}
        onToggleSave={handleToggleSaveLesson}
        onShowToast={showToast}
      />

      <StudentProfileModal
        profile={studentProfile}
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        onSave={(updated) => setStudentProfile(updated)}
        onShowToast={showToast}
      />

      <AddFormulaModal
        isOpen={isFormulaModalOpen}
        lessons={lessons}
        onClose={() => setIsFormulaModalOpen(false)}
        onAddFormula={(targetId, formula) => {
          setLessons((prev) =>
            prev.map((l) =>
              l.id === targetId ? { ...l, formulas: [...l.formulas, formula] } : l
            )
          );
        }}
        onShowToast={showToast}
      />

      <AddQuizModal
        isOpen={isQuizModalOpen}
        onClose={() => setIsQuizModalOpen(false)}
        onAddQuiz={(newQ) => setQuizzes((prev) => [newQ, ...prev])}
        onShowToast={showToast}
      />

      <UploadDocumentModal
        isOpen={isUploadModalOpen}
        uploaderName={studentProfile.name}
        onClose={() => setIsUploadModalOpen(false)}
        onUpload={(newDoc) => {
          setDocuments((prev) => [newDoc, ...prev]);
          handleAddXP(50);
        }}
        onShowToast={showToast}
      />

      <AdminLoginModal
        isOpen={isAdminLoginModalOpen}
        onClose={() => setIsAdminLoginModalOpen(false)}
        onLogin={handleAdminLogin}
        onShowToast={showToast}
      />
    </div>
  );
}
