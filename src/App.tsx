import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Home,
  Layers,
  Lock,
  MessageSquare,
  Play,
  PlayCircle,
  Search,
  X,
} from 'lucide-react';
import {
  ActiveReaderTarget,
  AppView,
  ClassLevel,
  DoubtContext,
  MembershipPlan,
  ResourceKind,
  StudyProgress,
  SubjectSlug,
} from './types';
import {
  ALL_CLASS_LEVELS,
  formatDuration,
  getChapterData,
  getClassData,
  getCurriculumStats,
  getSubjectData,
  searchCurriculum,
} from './data/curriculum';
import { TopBar } from './components/TopBar';
import { SubjectCard } from './components/SubjectCard';
import { SubjectView } from './components/SubjectView';
import { ChapterReader } from './components/ChapterReader';
import { ClassesView, ResourceLibraryView, SavedView } from './components/LibraryViews';
import { TopicDiagram } from './components/TopicDiagram';
import { NcertBookCover, NcertHeroShelf } from './components/NcertBookCover';
import { MembershipView } from './components/MembershipView';
import { AiDoubtView } from './components/AiDoubtView';
import { SignInGate } from './components/SignInGate';
import { PWAInstallButton } from './components/PWAInstallButton';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  isBootstrappedOrganiserEmail,
  isFreePlusEmail,
  OperationType,
  testConnection,
} from './firebase';

const STORAGE_KEY = 'parhai_study_progress_v1';

const DEFAULT_PROGRESS: StudyProgress = {
  completedChapterIds: [],
  bookmarkedItems: [],
  recentChapters: [],
  lastClass: 10,
  membershipPlan: 'free',
};

function loadProgress(): StudyProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudyProgress>;
    const plan: MembershipPlan =
      parsed.membershipPlan === 'monthly' || parsed.membershipPlan === 'annual'
        ? parsed.membershipPlan
        : 'free';
    return {
      completedChapterIds: Array.isArray(parsed.completedChapterIds)
        ? parsed.completedChapterIds
        : [],
      bookmarkedItems: Array.isArray(parsed.bookmarkedItems) ? parsed.bookmarkedItems : [],
      recentChapters: Array.isArray(parsed.recentChapters) ? parsed.recentChapters : [],
      lastClass: ALL_CLASS_LEVELS.includes(parsed.lastClass as ClassLevel)
        ? (parsed.lastClass as ClassLevel)
        : 10,
      membershipPlan: plan,
      membershipActivatedAt:
        typeof parsed.membershipActivatedAt === 'number'
          ? parsed.membershipActivatedAt
          : undefined,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export default function App() {
  const [progress, setProgress] = useState<StudyProgress>(loadProgress);
  const [view, setView] = useState<AppView>('home');
  const [selectedClass, setSelectedClass] = useState<ClassLevel>(progress.lastClass);
  const [activeSubjectSlug, setActiveSubjectSlug] = useState<SubjectSlug>('mathematics');
  const [activeReader, setActiveReader] = useState<ActiveReaderTarget | null>(null);
  const [doubtContext, setDoubtContext] = useState<DoubtContext | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isOrganiser, setIsOrganiser] = useState(false);
  const [isFreePlus, setIsFreePlus] = useState(false);
  const [guestMode, setGuestMode] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const cloudReadyRef = useRef(false);
  const syncTimerRef = useRef<number | null>(null);

  const isPaidPlus =
    progress.membershipPlan === 'monthly' || progress.membershipPlan === 'annual';
  const isPlusMember = isOrganiser || isFreePlus || isPaidPlus;

  // Persist progress locally
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [progress]);

  // Startup Firestore probe + Auth listener
  useEffect(() => {
    void testConnection();
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setAuthError(null);
      cloudReadyRef.current = false;

      if (!nextUser) {
        setIsOrganiser(false);
        setIsFreePlus(false);
        setAuthReady(true);
        return;
      }

      setGuestMode(false);

      // Check Organiser status (bootstrapped verified email OR trusted /organisers/{uid} doc)
      let organiserFlag = isBootstrappedOrganiserEmail(nextUser.email, nextUser.emailVerified);
      if (!organiserFlag && nextUser.emailVerified) {
        try {
          const orgSnap = await getDoc(doc(db, 'organisers', nextUser.uid));
          if (orgSnap.exists()) organiserFlag = true;
        } catch {
          // Non-organisers may get denied if doc does not exist — ignore silently
        }
      }
      setIsOrganiser(organiserFlag);

      // Check complimentary Parhai Plus access (verified email allowlist OR organiser)
      let freePlusFlag =
        organiserFlag || isFreePlusEmail(nextUser.email, nextUser.emailVerified);
      if (!freePlusFlag && nextUser.emailVerified) {
        try {
          const plusSnap = await getDoc(doc(db, 'complimentary_plus', nextUser.uid));
          if (plusSnap.exists()) freePlusFlag = true;
        } catch {
          // Not allowlisted — ignore silently
        }
      }
      setIsFreePlus(freePlusFlag);

      // Load or create cloud profile once per sign-in (quota efficient one-time read)
      const userPath = 'users';
      const userRef = doc(db, userPath, nextUser.uid);
      try {
        const snap = await getDoc(userRef);
        if (snap.exists()) {
          const data = snap.data();
          const remotePlan: MembershipPlan =
            data.membershipPlan === 'monthly' || data.membershipPlan === 'annual'
              ? data.membershipPlan
              : 'free';
          const remoteCompleted = Array.isArray(data.completedChapterIds)
            ? (data.completedChapterIds as string[]).slice(0, 300)
            : [];
          const remoteBookmarks = Array.isArray(data.bookmarkedItems)
            ? (data.bookmarkedItems as string[]).slice(0, 200)
            : [];
          const remoteClass = ALL_CLASS_LEVELS.includes(data.lastClass as ClassLevel)
            ? (data.lastClass as ClassLevel)
            : 10;

          setProgress((prev) => ({
            ...prev,
            completedChapterIds: Array.from(
              new Set([...prev.completedChapterIds, ...remoteCompleted])
            ).slice(0, 300),
            bookmarkedItems: Array.from(
              new Set([...prev.bookmarkedItems, ...remoteBookmarks])
            ).slice(0, 200),
            membershipPlan: remotePlan !== 'free' ? remotePlan : prev.membershipPlan,
            lastClass: remoteClass,
          }));
          setSelectedClass(remoteClass);
        } else if (nextUser.emailVerified && nextUser.email) {
          const safeName = (nextUser.displayName || nextUser.email.split('@')[0] || 'Student')
            .trim()
            .slice(0, 120);
          const payload: Record<string, unknown> = {
            uid: nextUser.uid,
            displayName: safeName,
            email: nextUser.email.slice(0, 200),
            lastClass: selectedClass,
            membershipPlan: progress.membershipPlan,
            completedChapterIds: progress.completedChapterIds.slice(0, 300),
            bookmarkedItems: progress.bookmarkedItems.slice(0, 200),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          };
          if (nextUser.photoURL) {
            payload.photoURL = nextUser.photoURL.slice(0, 500);
          }
          await setDoc(userRef, payload);
        }
        cloudReadyRef.current = true;
      } catch (err) {
        if (err instanceof Error && err.message.toLowerCase().includes('permission')) {
          handleFirestoreError(err, OperationType.GET, `${userPath}/${nextUser.uid}`);
        }
        console.error('Failed to sync profile:', err);
      } finally {
        setAuthReady(true);
      }
    });
    return () => unsub();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Debounced Firestore sync when progress changes for signed-in verified users
  useEffect(() => {
    if (!authReady || !user || !user.emailVerified || !cloudReadyRef.current) return;
    if (syncTimerRef.current) window.clearTimeout(syncTimerRef.current);

    syncTimerRef.current = window.setTimeout(async () => {
      const userPath = 'users';
      const userRef = doc(db, userPath, user.uid);
      try {
        const safeName = (user.displayName || user.email?.split('@')[0] || 'Student')
          .trim()
          .slice(0, 120);
        const updatePayload: Record<string, unknown> = {
          displayName: safeName,
          lastClass: progress.lastClass,
          membershipPlan: progress.membershipPlan,
          completedChapterIds: progress.completedChapterIds.slice(0, 300),
          bookmarkedItems: progress.bookmarkedItems.slice(0, 200),
          updatedAt: serverTimestamp(),
        };
        if (user.photoURL) {
          updatePayload.photoURL = user.photoURL.slice(0, 500);
        }
        await updateDoc(userRef, updatePayload);
      } catch (err) {
        console.error('Cloud save skipped:', err);
      }
    }, 1200);

    return () => {
      if (syncTimerRef.current) window.clearTimeout(syncTimerRef.current);
    };
  }, [progress, user, authReady]);

  const handleSignIn = async () => {
    setAuthError(null);
    setSigningIn(true);
    try {
      await signInWithPopup(auth, googleProvider);
      setGuestMode(false);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Sign-in could not be completed.';
      if (msg.includes('popup-blocked')) {
        setAuthError(
          'Your browser blocked the Google Sign-In popup. Please allow popups for this site and click Sign in with Google again.'
        );
      } else if (!msg.includes('popup-closed-by-user') && !msg.includes('cancelled-popup-request')) {
        setAuthError(
          'Google Sign-In could not be completed. Please allow popups and try again.'
        );
      }
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    setAuthError(null);
    try {
      await signOut(auth);
      setIsOrganiser(false);
      setIsFreePlus(false);
      setGuestMode(false);
    } catch {
      setAuthError('Could not sign out right now. Please try again.');
    }
  };

  // Close search dropdown on outside click or Escape
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchFocused(false);
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleSelectClass = (level: ClassLevel) => {
    setSelectedClass(level);
    setProgress((prev) => ({ ...prev, lastClass: level }));
  };

  const handleNavigate = (nextView: AppView) => {
    setView(nextView);
    setSearchFocused(false);
    scrollTop();
  };

  const handleOpenSubject = (classLevel: ClassLevel, subjectSlug: SubjectSlug) => {
    setSelectedClass(classLevel);
    setActiveSubjectSlug(subjectSlug);
    setProgress((prev) => ({ ...prev, lastClass: classLevel }));
    setView('subject');
    setSearchFocused(false);
    scrollTop();
  };

  const handleOpenChapter = (target: ActiveReaderTarget) => {
    setSelectedClass(target.classLevel);
    setActiveSubjectSlug(target.subjectSlug);
    setActiveReader(target);
    setView('reader');
    setSearchFocused(false);
    setProgress((prev) => {
      const filtered = prev.recentChapters.filter(
        (r) => !(r.chapterId === target.chapterId && r.mode === target.mode)
      );
      return {
        ...prev,
        lastClass: target.classLevel,
        recentChapters: [{ ...target, timestamp: Date.now() }, ...filtered].slice(0, 6),
      };
    });
    scrollTop();
  };

  const handleToggleComplete = (chapterId: string) => {
    setProgress((prev) => {
      const exists = prev.completedChapterIds.includes(chapterId);
      return {
        ...prev,
        completedChapterIds: exists
          ? prev.completedChapterIds.filter((id) => id !== chapterId)
          : [...prev.completedChapterIds, chapterId],
      };
    });
  };

  const handleToggleBookmark = (key: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedItems.includes(key);
      return {
        ...prev,
        bookmarkedItems: exists
          ? prev.bookmarkedItems.filter((k) => k !== key)
          : [key, ...prev.bookmarkedItems],
      };
    });
  };

  const handleResetProgress = () => {
    setProgress({
      ...DEFAULT_PROGRESS,
      lastClass: selectedClass,
      membershipPlan: progress.membershipPlan,
      membershipActivatedAt: progress.membershipActivatedAt,
    });
  };

  const handleSelectPlan = (plan: MembershipPlan) => {
    setProgress((prev) => ({
      ...prev,
      membershipPlan: plan,
      membershipActivatedAt: plan === 'free' ? undefined : Date.now(),
    }));
  };

  const handleOpenDoubt = (ctx?: DoubtContext) => {
    if (ctx) setDoubtContext(ctx);
    setView('doubts');
    setSearchFocused(false);
    scrollTop();
  };

  const currentClassData = useMemo(() => getClassData(selectedClass), [selectedClass]);
  const stats = useMemo(() => getCurriculumStats(), []);
  const searchHits = useMemo(
    () => (searchQuery.trim() ? searchCurriculum(searchQuery, 'all').slice(0, 6) : []),
    [searchQuery]
  );

  const featuredVideos = useMemo(() => {
    return currentClassData.subjects.flatMap((subject) =>
      subject.chapters.slice(0, 1).map((chapter) => ({ subject, chapter }))
    ).slice(0, 3);
  }, [currentClassData]);

  const activeSubjectData = useMemo(
    () => getSubjectData(selectedClass, activeSubjectSlug) ?? currentClassData.subjects[0],
    [selectedClass, activeSubjectSlug, currentClassData]
  );

  const readerData = useMemo(
    () =>
      activeReader
        ? getChapterData(activeReader.classLevel, activeReader.subjectSlug, activeReader.chapterId)
        : undefined,
    [activeReader]
  );

  if (!authReady) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center gap-2 text-[var(--color-ink)]">
        <div className="font-[var(--font-display)] text-2xl font-bold tracking-tight">
          Parhai
        </div>
        <div className="text-xs text-[var(--color-ink-muted)]">Checking account...</div>
      </div>
    );
  }

  if (!user && !guestMode) {
    return (
      <SignInGate
        classLevel={currentClassData.level}
        subjects={currentClassData.subjects}
        signingIn={signingIn}
        error={authError}
        onSignIn={() => void handleSignIn()}
        onContinueAsGuest={() => {
          setAuthError(null);
          setGuestMode(true);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[var(--color-ink)] pb-16 md:pb-0">
      <TopBar
        currentView={view}
        user={user}
        authReady={authReady}
        isOrganiser={isOrganiser}
        isFreePlus={isFreePlus}
        isPlusMember={isPlusMember}
        onNavigate={handleNavigate}
        onSignIn={() => void handleSignIn()}
        onSignOut={() => void handleSignOut()}
      />

      {authError && (
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 pt-4 w-full no-print">
          <div className="px-4 py-2.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800 flex items-center justify-between gap-3">
            <span>{authError}</span>
            <button
              onClick={() => setAuthError(null)}
              className="text-red-700 font-semibold cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      <main className="flex-1">
        {view === 'home' && (
          <div>
            {/* Hero Section — Balanced 2-column split */}
            <section className="max-w-[1200px] mx-auto px-5 md:px-8 pt-10 pb-10 md:pt-14 md:pb-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                {/* Left Column */}
                <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
                  <div className="space-y-4">
                    <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] font-bold tracking-[-0.025em] leading-[1.08] text-[var(--color-ink)]">
                      Study every NCERT chapter with quiet clarity.
                    </h1>
                    <p className="text-base md:text-lg text-[var(--color-ink-secondary)] leading-relaxed max-w-[54ch]">
                      Chapter-wise NCERT revision notes, visual lectures, and textbook solutions for Class 6 to Class 10 core subjects.
                    </p>
                  </div>

                  {/* Live Global Search Bar */}
                  <div ref={searchContainerRef} className="relative max-w-xl">
                    <Search className="w-4 h-4 text-[var(--color-ink-muted)] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="search"
                      value={searchQuery}
                      onFocus={() => setSearchFocused(true)}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setSearchFocused(true);
                      }}
                      placeholder="Search chapters, topics, or subjects (e.g. Quadratic, Electricity)..."
                      aria-label="Search curriculum"
                      className="w-full pl-11 pr-10 py-3.5 text-sm bg-[var(--color-surface)] border border-[var(--color-line)] rounded-xl text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:bg-white focus:border-[var(--color-lime-deep)] focus:outline-none transition-colors"
                    />
                    {searchQuery && (
                      <button
                        onClick={() => setSearchQuery('')}
                        aria-label="Clear search"
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}

                    {/* Instant Search Results Dropdown */}
                    {searchFocused && searchQuery.trim().length > 0 && (
                      <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-30 bg-white border border-[var(--color-line)] rounded-xl shadow-[0_14px_34px_-12px_rgba(20,33,18,0.2)] overflow-hidden">
                        {searchHits.length === 0 ? (
                          <div className="px-4 py-5 text-sm text-[var(--color-ink-muted)] text-center">
                            No matching chapters for “{searchQuery}”.
                          </div>
                        ) : (
                          <ul className="divide-y divide-[var(--color-line)]">
                            {searchHits.map((hit) => (
                              <li key={`${hit.classLevel}-${hit.chapterId}`}>
                                <button
                                  onClick={() =>
                                    handleOpenChapter({
                                      classLevel: hit.classLevel,
                                      subjectSlug: hit.subjectSlug,
                                      chapterId: hit.chapterId,
                                      mode: 'notes',
                                    })
                                  }
                                  className="w-full px-4 py-3 text-left hover:bg-[var(--color-lime-wash)] transition-colors flex items-center justify-between gap-4 cursor-pointer"
                                >
                                  <div>
                                    <div className="text-xs text-[var(--color-ink-muted)]">
                                      {hit.classLabel} · {hit.subjectName} · Chapter {hit.chapterNumber}
                                    </div>
                                    <div className="text-sm font-semibold text-[var(--color-ink)]">
                                      {hit.chapterTitle}
                                    </div>
                                  </div>
                                  <ArrowRight className="w-4 h-4 text-[var(--color-lime-deep)] shrink-0" />
                                </button>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Class Selector Tabs */}
                  <div className="space-y-2 pt-1">
                    <div className="text-xs font-medium text-[var(--color-ink-muted)]">
                      Select your class
                    </div>
                    <div className="inline-flex items-center gap-1 p-1 bg-[var(--color-surface-alt)] rounded-lg flex-wrap">
                      {ALL_CLASS_LEVELS.map((lvl) => {
                        const active = selectedClass === lvl;
                        return (
                          <button
                            key={lvl}
                            onClick={() => handleSelectClass(lvl)}
                            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                              active
                                ? 'bg-[var(--color-lime-accent)] text-[var(--color-ink)] font-semibold shadow-xs'
                                : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] hover:bg-white/60'
                            }`}
                          >
                            Class {lvl}
                          </button>
                        );
                      })}
                    </div>
                    <div className="flex items-center gap-5 pt-2 text-xs font-medium text-[var(--color-ink-secondary)] flex-wrap">
                      <button
                        onClick={() => handleNavigate('notes')}
                        className="hover:text-[var(--color-lime-deep)] transition-colors cursor-pointer"
                      >
                        Free Notes
                      </button>
                      <button
                        onClick={() => handleNavigate('saved')}
                        className="hover:text-[var(--color-lime-deep)] transition-colors cursor-pointer tabular-nums"
                      >
                        Saved{progress.bookmarkedItems.length > 0 ? ` (${progress.bookmarkedItems.length})` : ''}
                      </button>
                      <button
                        onClick={() => handleNavigate('membership')}
                        className="text-[var(--color-lime-deep)] hover:text-[var(--color-lime-darker)] transition-colors cursor-pointer"
                      >
                        {isOrganiser
                          ? 'Organiser · Free Full Access'
                          : isFreePlus
                          ? 'Parhai Plus · Free Access'
                          : isPaidPlus
                          ? 'Manage Parhai Plus'
                          : 'Parhai Plus: ₹29/mo · ₹599/yr'}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Right Column — Authentic NCERT Textbook Covers Showcase */}
                <div className="lg:col-span-5">
                  <NcertHeroShelf
                    classLevel={currentClassData.level}
                    subjects={currentClassData.subjects}
                    onOpenTextbook={(slug) => {
                      const sub = currentClassData.subjects.find((s) => s.slug === slug);
                      const firstCh = sub?.chapters[0];
                      if (sub && firstCh) {
                        handleOpenChapter({
                          classLevel: currentClassData.level,
                          subjectSlug: sub.slug,
                          chapterId: firstCh.id,
                          mode: 'textbook',
                        });
                      } else {
                        handleOpenSubject(currentClassData.level, slug);
                      }
                    }}
                  />
                </div>
              </div>

              {/* Full-width 4-Column Metrics Strip */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10 pt-8 border-t border-[var(--color-line)]">
                <div>
                  <div className="font-[var(--font-display)] text-2xl font-bold text-[var(--color-ink)] tabular-nums">
                    {stats.totalClasses}
                  </div>
                  <div className="text-xs text-[var(--color-ink-muted)] mt-0.5">
                    Classes Covered (6 to 10)
                  </div>
                </div>
                <div>
                  <div className="font-[var(--font-display)] text-2xl font-bold text-[var(--color-ink)] tabular-nums">
                    {stats.totalSubjects}
                  </div>
                  <div className="text-xs text-[var(--color-ink-muted)] mt-0.5">
                    Subject Courses
                  </div>
                </div>
                <div>
                  <div className="font-[var(--font-display)] text-2xl font-bold text-[var(--color-ink)] tabular-nums">
                    {stats.totalChapters}
                  </div>
                  <div className="text-xs text-[var(--color-ink-muted)] mt-0.5">
                    Chapter Modules
                  </div>
                </div>
                <div>
                  <div className="font-[var(--font-display)] text-2xl font-bold text-[var(--color-ink)] tabular-nums">
                    {progress.completedChapterIds.length}
                  </div>
                  <div className="text-xs text-[var(--color-ink-muted)] mt-0.5">
                    Chapters Completed
                  </div>
                </div>
              </div>
            </section>

            {/* Core Subjects Grid */}
            <section className="bg-[var(--color-surface)] border-y border-[var(--color-line)] py-14">
              <div className="max-w-[1200px] mx-auto px-5 md:px-8 space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                  <div>
                    <div className="text-xs font-medium text-[var(--color-lime-deep)] mb-1.5">
                      {currentClassData.label} Syllabus
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[var(--color-ink)]">
                      Core Subjects
                    </h2>
                  </div>
                  <button
                    onClick={() => handleNavigate('classes')}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-lime-deep)] hover:text-[var(--color-lime-darker)] transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
                  >
                    All classes <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {currentClassData.subjects.map((subject) => {
                    const completedCount = subject.chapters.filter((ch) =>
                      progress.completedChapterIds.includes(ch.id)
                    ).length;
                    return (
                      <SubjectCard
                        key={`${currentClassData.level}-${subject.slug}`}
                        classLevel={currentClassData.level}
                        subject={subject}
                        completedCount={completedCount}
                        onOpen={() => handleOpenSubject(currentClassData.level, subject.slug)}
                      />
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Featured Visual Lectures Row */}
            <section className="max-w-[1200px] mx-auto px-5 md:px-8 py-14 space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                <div>
                  <div className="text-xs font-medium text-[var(--color-lime-deep)] mb-1.5">
                    Watch & Learn
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[var(--color-ink)]">
                    Featured {currentClassData.label} Videos
                  </h2>
                </div>
                <button
                  onClick={() => handleNavigate('videos')}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-lime-deep)] hover:text-[var(--color-lime-darker)] transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
                >
                  Browse all videos <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {featuredVideos.map(({ subject, chapter }) => (
                  <button
                    key={chapter.id}
                    onClick={() =>
                      handleOpenChapter({
                        classLevel: currentClassData.level,
                        subjectSlug: subject.slug,
                        chapterId: chapter.id,
                        mode: 'video',
                      })
                    }
                    className="group text-left bg-white border border-[var(--color-line)] rounded-xl overflow-hidden hover:border-[var(--color-lime-accent)] transition-all cursor-pointer flex flex-col"
                  >
                    <div className="relative aspect-[16/9] w-full bg-[var(--color-surface)] overflow-hidden">
                      <TopicDiagram type={chapter.diagramType} />
                      <div className="absolute inset-0 bg-black/5 group-hover:bg-black/15 transition-colors flex items-center justify-center">
                        <span className="w-11 h-11 rounded-full bg-[var(--color-lime-accent)] text-[var(--color-ink)] flex items-center justify-center shadow-md transition-transform group-hover:scale-105">
                          {isPlusMember ? (
                            <Play className="w-4 h-4 fill-current ml-0.5" />
                          ) : (
                            <Lock className="w-4 h-4" />
                          )}
                        </span>
                      </div>
                      <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 bg-[var(--color-ink)]/85 text-white text-[11px] font-mono tabular-nums rounded">
                        {formatDuration(chapter.videoDurationSec)}
                      </span>
                    </div>
                    <div className="p-4 flex-1 flex flex-col">
                      <div className="text-xs text-[var(--color-ink-muted)] mb-1">
                        {subject.name} · Chapter {chapter.number}
                        {!isPlusMember ? ' · Plus' : ''}
                      </div>
                      <h3 className="text-base font-semibold text-[var(--color-ink)] group-hover:text-[var(--color-lime-deep)] transition-colors">
                        {chapter.title}
                      </h3>
                      <p className="text-xs text-[var(--color-ink-muted)] mt-1.5">
                        {chapter.video.instructor}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* Textbooks Quick Shelf */}
            <section className="max-w-[1200px] mx-auto px-5 md:px-8 pb-16">
              <div className="border-t border-[var(--color-line)] pt-12 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                  <div>
                    <div className="text-xs font-medium text-[var(--color-lime-deep)] mb-1.5">
                      Chapter-Wise Books
                    </div>
                    <h2 className="text-2xl font-bold tracking-tight text-[var(--color-ink)]">
                      {currentClassData.label} Textbooks
                    </h2>
                  </div>
                  <button
                    onClick={() => handleNavigate('textbooks')}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-lime-deep)] hover:text-[var(--color-lime-darker)] transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
                  >
                    Open full shelf <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
                  {currentClassData.subjects.map((subject) => {
                    const firstChapter = subject.chapters[0];
                    return (
                      <button
                        key={`book-${subject.slug}`}
                        onClick={() =>
                          firstChapter &&
                          handleOpenChapter({
                            classLevel: currentClassData.level,
                            subjectSlug: subject.slug,
                            chapterId: firstChapter.id,
                            mode: 'textbook',
                          })
                        }
                        className="group text-left p-4 rounded-xl bg-[var(--color-surface)] border border-[var(--color-line)] hover:bg-[var(--color-lime-wash)] hover:border-[var(--color-lime-accent)] transition-colors cursor-pointer flex flex-col items-center text-center"
                      >
                        <NcertBookCover
                          classLevel={currentClassData.level}
                          subjectSlug={subject.slug}
                          bookTitle={subject.bookName}
                          subjectName={subject.name}
                          size="sm"
                          className="group-hover:-translate-y-1"
                        />
                        <div className="mt-3.5">
                          <div className="text-sm font-semibold text-[var(--color-ink)] group-hover:text-[var(--color-lime-darker)]">
                            {subject.name}
                          </div>
                          <div className="text-xs text-[var(--color-ink-muted)] mt-0.5 tabular-nums">
                            {subject.chapters.length}{' '}
                            {subject.chapters.length === 1 ? 'chapter' : 'chapters'}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>
          </div>
        )}

        {view === 'classes' && (
          <ClassesView
            completedChapterIds={progress.completedChapterIds}
            onOpenSubject={handleOpenSubject}
          />
        )}

        {(view === 'notes' || view === 'videos' || view === 'textbooks') && (
          <ResourceLibraryView
            mode={view === 'videos' ? 'video' : view === 'textbooks' ? 'textbook' : 'notes'}
            defaultClass={selectedClass}
            isPlusMember={isPlusMember}
            onOpenChapter={handleOpenChapter}
          />
        )}

        {view === 'doubts' && (
          <AiDoubtView
            isPlusMember={isPlusMember}
            isOrganiser={isOrganiser}
            isFreePlus={isFreePlus}
            defaultClass={selectedClass}
            initialContext={doubtContext}
            onOpenMembership={() => handleNavigate('membership')}
            onSignIn={!user ? () => void handleSignIn() : undefined}
          />
        )}

        {view === 'membership' && (
          <MembershipView
            user={user}
            isOrganiser={isOrganiser}
            isFreePlus={isFreePlus}
            currentPlan={progress.membershipPlan}
            activatedAt={progress.membershipActivatedAt}
            onSelectPlan={handleSelectPlan}
            onSignIn={() => void handleSignIn()}
            onOpenDoubts={() => handleNavigate('doubts')}
            onOpenVideos={() => handleNavigate('videos')}
          />
        )}

        {view === 'saved' && (
          <SavedView
            progress={progress}
            onOpenChapter={handleOpenChapter}
            onRemoveBookmark={handleToggleBookmark}
            onResetProgress={handleResetProgress}
          />
        )}

        {view === 'subject' && activeSubjectData && (
          <SubjectView
            classData={currentClassData}
            subject={activeSubjectData}
            completedChapterIds={progress.completedChapterIds}
            bookmarkedItems={progress.bookmarkedItems}
            onBack={() => handleNavigate('home')}
            onToggleComplete={handleToggleComplete}
            onToggleBookmark={handleToggleBookmark}
            onOpenChapter={handleOpenChapter}
          />
        )}

        {view === 'reader' && readerData && activeReader && (
          <ChapterReader
            classData={readerData.classData}
            subject={readerData.subject}
            chapter={readerData.chapter}
            mode={activeReader.mode}
            isCompleted={progress.completedChapterIds.includes(readerData.chapter.id)}
            isPlusMember={isPlusMember}
            bookmarkedItems={progress.bookmarkedItems}
            onSwitchMode={(nextMode: ResourceKind) => {
              setActiveReader({ ...activeReader, mode: nextMode });
            }}
            onToggleComplete={handleToggleComplete}
            onToggleBookmark={handleToggleBookmark}
            onBackToSubject={() =>
              handleOpenSubject(readerData.classData.level, readerData.subject.slug)
            }
            onOpenChapter={handleOpenChapter}
            onOpenMembership={() => handleNavigate('membership')}
            onOpenDoubt={handleOpenDoubt}
          />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[var(--color-line)] bg-[var(--color-surface)] no-print">
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <div className="font-[var(--font-display)] text-lg font-bold text-[var(--color-ink)]">
              Parhai
            </div>
            <p className="text-xs text-[var(--color-ink-muted)] mt-1">
              Minimalist NCERT study library for Class 6 to Class 10.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[var(--color-ink-secondary)]">
            {ALL_CLASS_LEVELS.map((lvl) => (
              <button
                key={`footer-c${lvl}`}
                onClick={() => {
                  handleSelectClass(lvl);
                  handleNavigate('home');
                }}
                className="hover:text-[var(--color-lime-deep)] transition-colors cursor-pointer"
              >
                Class {lvl}
              </button>
            ))}
            <button
              onClick={() => handleNavigate('saved')}
              className="hover:text-[var(--color-lime-deep)] transition-colors cursor-pointer"
            >
              Saved
            </button>
            <button
              onClick={() => handleNavigate('membership')}
              className="hover:text-[var(--color-lime-deep)] transition-colors cursor-pointer"
            >
              Membership
            </button>
            <PWAInstallButton />
          </div>
        </div>
      </footer>

      {/* Compact Mobile Bottom Navigation (<= 56px, well below 15% cap) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-white/95 backdrop-blur-sm border-t border-[var(--color-line)] grid grid-cols-5 no-print"
      >
        {(
          [
            { id: 'home', label: 'Home', icon: Home },
            { id: 'classes', label: 'Classes', icon: Layers },
            { id: 'textbooks', label: 'Books', icon: BookOpen },
            { id: 'videos', label: 'Videos', icon: PlayCircle },
            { id: 'doubts', label: 'Doubts', icon: MessageSquare },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          const active = view === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleNavigate(item.id)}
              className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium cursor-pointer ${
                active ? 'text-[var(--color-lime-deep)]' : 'text-[var(--color-ink-muted)]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
