'use client';

import { useRef, useState, useSyncExternalStore } from 'react';

const playbackQuery = '(max-width: 700px) and (prefers-reduced-motion: no-preference)';
const dataSaverQuery = '(prefers-reduced-data: reduce)';
const previewSeconds = 4.5;

function networkConnection() {
  return (navigator as Navigator & { connection?: EventTarget & { saveData?: boolean } }).connection;
}

function subscribe(onChange: () => void) {
  const playback = window.matchMedia(playbackQuery);
  const dataSaver = window.matchMedia(dataSaverQuery);
  const connection = networkConnection();
  playback.addEventListener('change', onChange);
  dataSaver.addEventListener('change', onChange);
  connection?.addEventListener('change', onChange);
  return () => {
    playback.removeEventListener('change', onChange);
    dataSaver.removeEventListener('change', onChange);
    connection?.removeEventListener('change', onChange);
  };
}

function shouldPlay() {
  return window.matchMedia(playbackQuery).matches &&
    !window.matchMedia(dataSaverQuery).matches &&
    !networkConnection()?.saveData;
}

export function MobileHeroVideo({ src, poster }: { src: string; poster?: string }) {
  const eligible = useSyncExternalStore(subscribe, shouldPlay, () => false);
  return eligible ? <HeroVideo key={src} src={src} poster={poster} /> : null;
}

function HeroVideo({ src, poster }: { src: string; poster?: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [hasFrame, setHasFrame] = useState(false);
  const [failed, setFailed] = useState(false);

  function revealFirstFrame(clip: HTMLVideoElement) {
    if (hasFrame) return;

    if (typeof clip.requestVideoFrameCallback === 'function') {
      clip.requestVideoFrameCallback(() => {
        if (video.current === clip) setHasFrame(true);
      });
    } else {
      setHasFrame(true);
    }
  }

  if (failed) return null;

  return (
    <video
      ref={video}
      className="home-hero-video"
      aria-hidden="true"
      data-has-frame={hasFrame}
      src={src}
      poster={poster}
      muted
      autoPlay
      playsInline
      preload="none"
      onPlaying={event => revealFirstFrame(event.currentTarget)}
      onTimeUpdate={({ currentTarget: clip }) => {
        if (!clip.paused && clip.currentTime >= previewSeconds) clip.pause();
      }}
      onError={() => setFailed(true)}
    />
  );
}
