import { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Subtitles } from 'lucide-react';
import { ChapterData } from '../types';
import { formatDuration } from '../data/curriculum';
import { TopicDiagram } from './TopicDiagram';

interface VideoLessonPlayerProps {
  chapter: ChapterData;
  subjectName: string;
  classLabel: string;
}

const SPEEDS = [1, 1.25, 1.5, 2];

export function VideoLessonPlayer({ chapter, subjectName, classLabel }: VideoLessonPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSec, setCurrentSec] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [showCaptions, setShowCaptions] = useState(true);
  const [narrationOn, setNarrationOn] = useState(false);

  const lastSpokenSegRef = useRef<number>(-1);
  const totalSec = chapter.videoDurationSec;
  const segments = chapter.video.segments;

  const activeSegIndex = useMemo(() => {
    let idx = 0;
    for (let i = 0; i < segments.length; i++) {
      if (currentSec >= segments[i].timeSec) idx = i;
    }
    return idx;
  }, [currentSec, segments]);

  const activeSeg = segments[activeSegIndex] ?? segments[0];

  // Reset player cleanly when chapter changes
  useEffect(() => {
    setIsPlaying(false);
    setCurrentSec(0);
    lastSpokenSegRef.current = -1;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, [chapter.id]);

  // Playback timer
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setCurrentSec((prev) => {
        const next = prev + speed;
        if (next >= totalSec) {
          setIsPlaying(false);
          return totalSec;
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPlaying, speed, totalSec]);

  // Optional browser narration synced to segment transitions
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (!isPlaying || !narrationOn) {
      window.speechSynthesis.cancel();
      return;
    }
    if (lastSpokenSegRef.current !== activeSegIndex) {
      lastSpokenSegRef.current = activeSegIndex;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(`${activeSeg.title}. ${activeSeg.caption}`);
      utterance.rate = Math.min(speed, 1.8);
      window.speechSynthesis.speak(utterance);
    }
  }, [isPlaying, narrationOn, activeSegIndex, activeSeg, speed]);

  // Stop speech cleanly on unmount
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const togglePlay = () => {
    if (currentSec >= totalSec) {
      setCurrentSec(0);
      lastSpokenSegRef.current = -1;
    }
    setIsPlaying((p) => !p);
  };

  const handleJump = (sec: number) => {
    setCurrentSec(sec);
    lastSpokenSegRef.current = -1;
  };

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentSec(0);
    lastSpokenSegRef.current = -1;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const pct = totalSec > 0 ? Math.min(100, (currentSec / totalSec) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Player Stage */}
        <div className="lg:col-span-8 bg-[var(--color-ink)] rounded-xl overflow-hidden border border-[var(--color-line)]">
          <div className="relative aspect-[16/9] w-full bg-[#F7FAF3] overflow-hidden">
            <TopicDiagram type={chapter.diagramType} activeSegment={activeSegIndex} />

            {/* Top subtle lecture identifier */}
            <div className="absolute top-3 left-4 right-4 flex items-center justify-between gap-4">
              <div className="px-2.5 py-1 bg-white/92 backdrop-blur-xs border border-[var(--color-line)] rounded-md text-xs font-medium text-[var(--color-ink)] truncate">
                {classLabel} · {subjectName} · {activeSeg.title}
              </div>
              <div className="px-2 py-1 bg-white/92 backdrop-blur-xs border border-[var(--color-line)] rounded-md text-xs font-mono tabular-nums text-[var(--color-ink-muted)] shrink-0">
                Slide {activeSegIndex + 1}/{segments.length}
              </div>
            </div>

            {/* Key formula spotlight if present */}
            {activeSeg.formula && (
              <div className="absolute top-14 right-4 max-w-[260px] bg-white/95 border border-[var(--color-line-strong)] rounded-lg px-3 py-2">
                <div className="text-[11px] font-medium text-[var(--color-lime-deep)] mb-0.5">
                  Key Formula
                </div>
                <div className="font-mono text-xs text-[var(--color-ink)] leading-snug">
                  {activeSeg.formula}
                </div>
              </div>
            )}

            {/* Center play button when paused */}
            {!isPlaying && (
              <button
                onClick={togglePlay}
                aria-label="Play lecture"
                className="absolute inset-0 flex items-center justify-center bg-[var(--color-ink)]/12 hover:bg-[var(--color-ink)]/20 transition-colors cursor-pointer"
              >
                <span className="w-16 h-16 rounded-full bg-[var(--color-lime-accent)] text-[var(--color-ink)] flex items-center justify-center shadow-lg transition-transform hover:scale-105">
                  <Play className="w-7 h-7 fill-current ml-0.5" />
                </span>
              </button>
            )}

            {/* Measured contrast caption overlay */}
            {showCaptions && (
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/82 via-black/55 to-transparent pt-10 pb-3.5 px-5">
                <p className="text-white text-sm leading-relaxed max-w-2xl">
                  {activeSeg.caption}
                </p>
              </div>
            )}
          </div>

          {/* Controls Bar */}
          <div className="bg-[#142112] text-white px-4 py-3 space-y-2.5">
            {/* Scrubber */}
            <div className="relative flex items-center gap-3">
              <span className="font-mono text-xs tabular-nums text-white/80 w-10 shrink-0">
                {formatDuration(Math.floor(currentSec))}
              </span>
              <input
                type="range"
                min={0}
                max={totalSec}
                step={1}
                value={currentSec}
                onChange={(e) => handleJump(Number(e.target.value))}
                aria-label="Seek video timeline"
                className="w-full h-1.5 accent-[#A3E635] cursor-pointer bg-white/20 rounded-full"
              />
              <span className="font-mono text-xs tabular-nums text-white/80 w-10 text-right shrink-0">
                {formatDuration(totalSec)}
              </span>
            </div>

            {/* Playback buttons */}
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-1.5">
                <button
                  onClick={togglePlay}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[var(--color-lime-bright)] text-[var(--color-ink)] text-xs font-semibold hover:bg-[var(--color-lime-accent)] transition-colors cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                  {isPlaying ? 'Pause' : currentSec >= totalSec ? 'Replay' : 'Play'}
                </button>
                <button
                  onClick={handleReset}
                  aria-label="Restart lecture"
                  className="p-1.5 rounded-md text-white/75 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setNarrationOn((n) => !n)}
                  title={narrationOn ? 'Mute voice narration' : 'Enable voice narration'}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    narrationOn
                      ? 'bg-white/15 text-[var(--color-lime-bright)]'
                      : 'text-white/75 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {narrationOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                  {narrationOn ? 'Voice On' : 'Voice Off'}
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowCaptions((c) => !c)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    showCaptions ? 'bg-white/15 text-white' : 'text-white/60 hover:text-white'
                  }`}
                >
                  <Subtitles className="w-3.5 h-3.5" />
                  Captions
                </button>

                <div className="flex items-center bg-white/10 rounded-md p-0.5">
                  {SPEEDS.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSpeed(s)}
                      className={`px-2 py-1 text-[11px] font-mono tabular-nums rounded transition-colors cursor-pointer ${
                        speed === s
                          ? 'bg-[var(--color-lime-bright)] text-[var(--color-ink)] font-semibold'
                          : 'text-white/75 hover:text-white'
                      }`}
                    >
                      {s}x
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="h-0.5 w-full bg-white/10">
            <div
              className="h-full bg-[var(--color-lime-bright)] transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        {/* Timeline Chapters Sidebar */}
        <div className="lg:col-span-4 bg-white border border-[var(--color-line)] rounded-xl p-4">
          <div className="mb-3 pb-3 border-b border-[var(--color-line)]">
            <h3 className="text-sm font-semibold text-[var(--color-ink)]">Lesson Chapters</h3>
            <p className="text-xs text-[var(--color-ink-muted)] mt-0.5">
              Instructor: {chapter.video.instructor}
            </p>
          </div>
          <div className="space-y-1.5">
            {segments.map((seg, idx) => {
              const active = idx === activeSegIndex;
              return (
                <button
                  key={seg.timeSec}
                  onClick={() => handleJump(seg.timeSec)}
                  className={`w-full text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--color-lime-wash)] border-[var(--color-lime-accent)] text-[var(--color-ink)]'
                      : 'bg-white border-transparent hover:bg-[var(--color-surface)] text-[var(--color-ink-secondary)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-mono tabular-nums text-[var(--color-lime-deep)] mb-1">
                    <span>Part {idx + 1}</span>
                    <span>{formatDuration(seg.timeSec)}</span>
                  </div>
                  <div className="text-sm font-medium text-[var(--color-ink)] leading-snug">
                    {seg.title}
                  </div>
                  <p className="text-xs text-[var(--color-ink-muted)] mt-1 line-clamp-2">
                    {seg.keyPoint}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Key takeaway panel */}
      <div className="bg-[var(--color-surface)] border border-[var(--color-line)] rounded-xl p-5">
        <div className="text-xs font-medium text-[var(--color-lime-deep)] mb-1">
          Current Slide Summary
        </div>
        <h4 className="text-base font-semibold text-[var(--color-ink)]">{activeSeg.title}</h4>
        <p className="text-sm text-[var(--color-ink-secondary)] mt-1.5 leading-relaxed">
          {activeSeg.caption}
        </p>
      </div>
    </div>
  );
}
