import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { Lock, MessageSquare, Send, Trash2 } from 'lucide-react';
import { ClassLevel, DoubtContext, SubjectSlug } from '../types';
import { ALL_CLASS_LEVELS, getClassData } from '../data/curriculum';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

interface AiDoubtViewProps {
  isPlusMember: boolean;
  isOrganiser?: boolean;
  isFreePlus?: boolean;
  defaultClass: ClassLevel;
  initialContext?: DoubtContext | null;
  onOpenMembership: () => void;
  onSignIn?: () => void;
}

const STARTER_PROMPTS = [
  'Explain this chapter’s main concept in 4 simple points.',
  'Give me one solved NCERT-style example with steps.',
  'What are the most common mistakes students make in this chapter?',
  'Quiz me with 2 quick short-answer questions.',
];

export function AiDoubtView({
  isPlusMember,
  isOrganiser,
  isFreePlus,
  defaultClass,
  initialContext,
  onOpenMembership,
  onSignIn,
}: AiDoubtViewProps) {
  const [classLevel, setClassLevel] = useState<ClassLevel>(
    initialContext?.classLevel ?? defaultClass
  );
  const classData = useMemo(() => getClassData(classLevel), [classLevel]);

  const [subjectSlug, setSubjectSlug] = useState<SubjectSlug>(
    initialContext?.subjectSlug ?? classData.subjects[0].slug
  );
  const subjectData = useMemo(
    () => classData.subjects.find((s) => s.slug === subjectSlug) ?? classData.subjects[0],
    [classData, subjectSlug]
  );

  const [chapterTitle, setChapterTitle] = useState<string>(
    initialContext?.chapterTitle ?? subjectData.chapters[0]?.title ?? ''
  );

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialContext) {
      setClassLevel(initialContext.classLevel);
      setSubjectSlug(initialContext.subjectSlug);
      if (initialContext.chapterTitle) {
        setChapterTitle(initialContext.chapterTitle);
      }
    }
  }, [initialContext]);

  useEffect(() => {
    const exists = subjectData.chapters.some((c) => c.title === chapterTitle);
    if (!exists && chapterTitle !== '') {
      setChapterTitle(subjectData.chapters[0]?.title ?? '');
    }
  }, [subjectData, chapterTitle]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, loading]);

  if (!isPlusMember) {
    return (
      <div className="max-w-[760px] mx-auto px-5 md:px-8 py-16">
        <div className="bg-[var(--color-surface)] border border-[var(--color-line)] rounded-2xl p-8 md:p-10 space-y-6">
          <div className="w-11 h-11 rounded-xl bg-[var(--color-lime-wash)] border border-[#d6e7be] flex items-center justify-center text-[var(--color-lime-darker)]">
            <Lock className="w-5 h-5" />
          </div>
          <div className="space-y-2">
            <div className="text-xs font-medium text-[var(--color-lime-deep)]">
              Parhai Plus Feature
            </div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[var(--color-ink)]">
              1-on-1 AI Doubt Solver
            </h1>
            <p className="text-[var(--color-ink-secondary)] leading-relaxed">
              Get patient, step-by-step explanations tailored to your exact Class 6–10 NCERT textbook and chapter. Upgrade to Parhai Plus to unlock unlimited 1-on-1 AI doubts and all video lessons.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-white border border-[var(--color-line)]">
              <div className="text-xs text-[var(--color-ink-muted)]">Monthly Plan</div>
              <div className="font-[var(--font-display)] text-2xl font-bold text-[var(--color-ink)] tabular-nums mt-0.5">
                ₹29 <span className="text-sm font-normal text-[var(--color-ink-muted)]">/ month</span>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-white border border-[var(--color-line)]">
              <div className="text-xs text-[var(--color-ink-muted)]">Annual Plan</div>
              <div className="font-[var(--font-display)] text-2xl font-bold text-[var(--color-ink)] tabular-nums mt-0.5">
                ₹599 <span className="text-sm font-normal text-[var(--color-ink-muted)]">/ year</span>
              </div>
            </div>
          </div>

          <div className="pt-2 flex items-center gap-3 flex-wrap">
            <button
              onClick={onOpenMembership}
              className="px-5 py-2.5 text-sm font-semibold rounded-lg bg-[var(--color-lime-accent)] text-[var(--color-ink)] hover:bg-[var(--color-lime-bright)] transition-colors cursor-pointer"
            >
              View Membership Plans
            </button>
            {onSignIn && (
              <button
                onClick={onSignIn}
                className="px-4 py-2.5 text-sm font-medium rounded-lg bg-white border border-[var(--color-line)] text-[var(--color-ink)] hover:bg-[var(--color-surface-alt)] transition-colors cursor-pointer"
              >
                Sign in with Google
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  async function askDoubt(questionText: string) {
    const trimmed = questionText.trim();
    if (!trimmed || loading) return;

    setError(null);
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/doubt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: trimmed,
          classLevel,
          subject: subjectData.name,
          chapterTitle,
          history: messages.slice(-8).map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        answer?: string;
        error?: string;
      };

      if (!response.ok || !data.answer) {
        throw new Error(data.error || 'Could not reach the AI tutor. Please try again.');
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: data.answer as string,
        },
      ]);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not reach the AI tutor right now. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    void askDoubt(input);
  }

  return (
    <div className="max-w-[960px] mx-auto px-5 md:px-8 py-10 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pb-6 border-b border-[var(--color-line)]">
        <div className="space-y-1.5">
          <div className="text-xs font-medium text-[var(--color-lime-deep)]">
            {isOrganiser
              ? 'Organiser · Free 1-on-1 Tutor'
              : isFreePlus
              ? 'Parhai Plus · Complimentary Access'
              : 'Parhai Plus · 1-on-1 Tutor'}
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-[var(--color-ink)]">
            Ask an AI Doubt
          </h1>
          <p className="text-sm text-[var(--color-ink-secondary)]">
            Select your class, subject, and chapter for focused NCERT step-by-step explanations.
          </p>
        </div>

        {messages.length > 0 && (
          <button
            onClick={() => {
              setMessages([]);
              setError(null);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[var(--color-ink-muted)] border border-[var(--color-line)] rounded-lg hover:bg-[var(--color-surface)] hover:text-[var(--color-ink)] transition-colors cursor-pointer self-start sm:self-auto"
          >
            <Trash2 className="w-3.5 h-3.5" />
            New Chat
          </button>
        )}
      </div>

      {/* Context Selectors */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <label className="space-y-1">
          <span className="text-xs font-medium text-[var(--color-ink-muted)]">Class</span>
          <select
            value={classLevel}
            onChange={(e) => {
              const nextLvl = Number(e.target.value) as ClassLevel;
              const nextCls = getClassData(nextLvl);
              setClassLevel(nextLvl);
              setSubjectSlug(nextCls.subjects[0].slug);
              setChapterTitle(nextCls.subjects[0].chapters[0]?.title ?? '');
            }}
            className="w-full px-3 py-2 text-sm bg-white border border-[var(--color-line)] rounded-lg text-[var(--color-ink)] focus:border-[var(--color-lime-deep)] focus:outline-none"
          >
            {ALL_CLASS_LEVELS.map((lvl) => (
              <option key={lvl} value={lvl}>
                Class {lvl}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-1">
          <span className="text-xs font-medium text-[var(--color-ink-muted)]">Subject</span>
          <select
            value={subjectData.slug}
            onChange={(e) => {
              const nextSlug = e.target.value as SubjectSlug;
              const nextSub = classData.subjects.find((s) => s.slug === nextSlug);
              setSubjectSlug(nextSlug);
              setChapterTitle(nextSub?.chapters[0]?.title ?? '');
            }}
            className="w-full px-3 py-2 text-sm bg-white border border-[var(--color-line)] rounded-lg text-[var(--color-ink)] focus:border-[var(--color-lime-deep)] focus:outline-none"
          >
            {classData.subjects.map((sub) => (
              <option key={sub.slug} value={sub.slug}>
                {sub.name}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-1">
          <span className="text-xs font-medium text-[var(--color-ink-muted)]">Chapter</span>
          <select
            value={chapterTitle}
            onChange={(e) => setChapterTitle(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-white border border-[var(--color-line)] rounded-lg text-[var(--color-ink)] focus:border-[var(--color-lime-deep)] focus:outline-none"
          >
            <option value="">General {subjectData.name}</option>
            {subjectData.chapters.map((ch) => (
              <option key={ch.id} value={ch.title}>
                Ch {ch.number}. {ch.title}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Chat Thread */}
      <div className="bg-[var(--color-surface)] border border-[var(--color-line)] rounded-2xl overflow-hidden flex flex-col min-h-[420px]">
        <div className="flex-1 p-5 md:p-6 space-y-4 overflow-y-auto max-h-[520px]">
          {messages.length === 0 ? (
            <div className="py-8 space-y-5">
              <div className="space-y-1.5 text-center max-w-md mx-auto">
                <MessageSquare className="w-6 h-6 text-[var(--color-lime-deep)] mx-auto" />
                <h2 className="text-base font-semibold text-[var(--color-ink)]">
                  Ask anything about {chapterTitle || subjectData.name}
                </h2>
                <p className="text-sm text-[var(--color-ink-muted)]">
                  Type a question below or pick a quick starter prompt.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-2xl mx-auto">
                {STARTER_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => void askDoubt(prompt)}
                    className="text-left px-4 py-3 text-sm bg-white border border-[var(--color-line)] rounded-xl text-[var(--color-ink-secondary)] hover:border-[var(--color-lime-accent)] hover:text-[var(--color-ink)] transition-colors cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] md:max-w-[78%] px-4 py-3 rounded-xl text-sm leading-relaxed whitespace-pre-wrap break-words ${
                    msg.role === 'user'
                      ? 'bg-[var(--color-ink)] text-white'
                      : 'bg-white border border-[var(--color-line)] text-[var(--color-ink)]'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))
          )}

          {loading && (
            <div className="flex justify-start">
              <div className="px-4 py-3 rounded-xl bg-white border border-[var(--color-line)] text-sm text-[var(--color-ink-muted)]">
                Thinking through your NCERT explanation...
              </div>
            </div>
          )}

          {error && (
            <div className="px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800">
              {error}
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Input Composer */}
        <form
          onSubmit={handleSubmit}
          className="p-3.5 bg-white border-t border-[var(--color-line)] flex items-end gap-2.5"
        >
          <textarea
            rows={2}
            value={input}
            maxLength={1500}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                void askDoubt(input);
              }
            }}
            placeholder={`Ask your doubt about ${chapterTitle || subjectData.name}...`}
            aria-label="Enter your doubt"
            className="flex-1 resize-none px-3.5 py-2.5 text-sm bg-[var(--color-surface)] border border-[var(--color-line)] rounded-lg text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:bg-white focus:border-[var(--color-lime-deep)] focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold rounded-lg bg-[var(--color-lime-accent)] text-[var(--color-ink)] hover:bg-[var(--color-lime-bright)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Send className="w-4 h-4" />
            Ask
          </button>
        </form>
      </div>
    </div>
  );
}
