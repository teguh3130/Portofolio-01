import { Disc3, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { FEATURED_TRACK } from '../data/portfolioData';
import { useLanguage } from '../hooks/useLanguage';

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function MiniMusicPlayer() {
  const { t } = useLanguage();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(FEATURED_TRACK.durationSeconds);
  const [audioError, setAudioError] = useState(false);

  const hasAudioSource = Boolean(FEATURED_TRACK.audioSrc) && !audioError;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleLoadedMetadata = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setDuration(audio.duration);
      }
    };

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };

    const handleError = () => {
      setAudioError(true);
      setIsPlaying(false);
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
      audio.pause();
    };
  }, []);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio || !hasAudioSource) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setAudioError(true);
        setIsPlaying(false);
      }
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    const nextMuted = !isMuted;
    audio.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const handleSeek = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextTime = Number(event.target.value);
    setCurrentTime(nextTime);
    if (audioRef.current && hasAudioSource) {
      audioRef.current.currentTime = nextTime;
    }
  };

  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div className="space-card rounded-3xl p-5 sm:p-6">
      {FEATURED_TRACK.audioSrc && (
        <audio
          ref={audioRef}
          src={FEATURED_TRACK.audioSrc}
          preload="metadata"
          loop
        />
      )}

      <div className="mb-4 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-[var(--space-accent-cyan)] uppercase">
          <Disc3 className={`h-4 w-4 ${isPlaying ? 'animate-spin-slow' : ''}`} />
          {t.musicPlayer.label}
        </span>

        <div className="flex items-center gap-2">
          {hasAudioSource && (
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Unmute' : 'Mute'}
              title={isMuted ? 'Unmute' : 'Mute'}
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[var(--space-border)] bg-[var(--space-surface-muted)] text-[var(--space-text-secondary)] transition-colors hover:border-[var(--space-border-strong)] hover:text-[var(--space-accent-cyan)]"
            >
              {isMuted ? (
                <VolumeX className="h-3.5 w-3.5" />
              ) : (
                <Volume2 className="h-3.5 w-3.5 text-[var(--space-accent-cyan)]" />
              )}
            </button>
          )}
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--space-border)] bg-[var(--space-surface-muted)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--space-text-secondary)]">
            {!hasAudioSource
              ? t.musicPlayer.statusNoAudio
              : isPlaying
                ? t.musicPlayer.statusPlaying
                : t.musicPlayer.statusPaused}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-[var(--space-border-strong)] bg-[#050816]">
          <img
            src={FEATURED_TRACK.albumCover}
            alt={FEATURED_TRACK.title}
            className="h-full w-full object-cover"
          />
          {isPlaying && (
            <div
              className="absolute right-1.5 bottom-1.5 flex items-end gap-0.5 rounded-md bg-[#050816]/80 px-1.5 py-1 backdrop-blur-sm"
              aria-hidden="true"
            >
              <span className="h-2.5 w-0.5 animate-pulse rounded-full bg-[#38BDF8]" />
              <span className="h-3.5 w-0.5 animate-pulse rounded-full bg-[#38BDF8]" />
              <span className="h-2 w-0.5 animate-pulse rounded-full bg-[#38BDF8]" />
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <h4 className="truncate font-display text-base font-bold text-[var(--space-text-primary)] sm:text-lg">
            {FEATURED_TRACK.title}
          </h4>
          <p className="truncate text-sm text-[var(--space-text-secondary)]">
            {FEATURED_TRACK.artist}
          </p>

          <div className="mt-3 flex items-center gap-3">
            <button
              type="button"
              onClick={togglePlay}
              disabled={!hasAudioSource}
              aria-label={isPlaying ? t.musicPlayer.pauseAria : t.musicPlayer.playAria}
              title={
                hasAudioSource
                  ? isPlaying
                    ? t.musicPlayer.pauseAria
                    : t.musicPlayer.playAria
                  : t.musicPlayer.noAudioTooltip
              }
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors ${
                hasAudioSource
                  ? 'glow-blue cursor-pointer bg-[#2563EB] text-[#F8FAFC] hover:bg-[#3B82F6]'
                  : 'cursor-not-allowed border border-[var(--space-border)] bg-[var(--space-surface-muted)] text-[var(--space-text-secondary)]/50'
              }`}
            >
              {isPlaying ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="ml-0.5 h-4 w-4" />
              )}
            </button>

            <div className="flex-1">
              <div className="relative flex items-center">
                <input
                  type="range"
                  min={0}
                  max={duration}
                  value={currentTime}
                  onChange={handleSeek}
                  disabled={!hasAudioSource}
                  aria-label={t.musicPlayer.seekAria}
                  className="h-1.5 w-full cursor-pointer appearance-none rounded-full accent-[#38BDF8] disabled:cursor-not-allowed disabled:opacity-50"
                  style={{
                    background: `linear-gradient(to right, var(--space-accent-cyan) ${progressPercent}%, var(--space-track-bg) ${progressPercent}%)`,
                  }}
                />
              </div>
              <div className="mt-1.5 flex justify-between font-mono text-[11px] text-[var(--space-text-secondary)]">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {!hasAudioSource && (
        <p className="mt-3 border-t border-[var(--space-border)] pt-2.5 font-mono text-[11px] leading-relaxed text-[var(--space-text-secondary)]">
          {t.musicPlayer.noAudioHintPrefix}{' '}
          <code className="text-[var(--space-accent-cyan)]">public/audio/</code>{' '}
          {t.musicPlayer.noAudioHintMiddle}{' '}
          <code className="text-[var(--space-accent-cyan)]">audioSrc</code>{' '}
          {t.musicPlayer.noAudioHintSuffix}{' '}
          <code className="text-[var(--space-accent-cyan)]">src/data/portfolioData.ts</code>.
        </p>
      )}
    </div>
  );
}
