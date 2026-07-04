import { useEffect, useRef, useState } from 'react';

export interface Track {
  key: string; // e.g. "2:255"
  url: string;
}

// One page-level audio controller: plays a single verse or a queue of verses,
// only one recitation at a time.
export function useAudio() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const queueRef = useRef<Track[]>([]);
  const [playing, setPlaying] = useState<string | null>(null);

  const stop = () => {
    if (audioRef.current) {
      audioRef.current.onended = null;
      audioRef.current.pause();
      audioRef.current = null;
    }
    queueRef.current = [];
    setPlaying(null);
  };

  const playIndex = (index: number) => {
    const track = queueRef.current[index];
    if (!track) {
      setPlaying(null);
      return;
    }
    if (audioRef.current) {
      audioRef.current.onended = null;
      audioRef.current.pause();
    }
    const audio = new Audio(track.url);
    audioRef.current = audio;
    setPlaying(track.key);
    audio.onended = () => playIndex(index + 1);
    audio.onerror = () => setPlaying(null);
    audio.play().catch(() => setPlaying(null));
  };

  const playQueue = (tracks: Track[]) => {
    queueRef.current = tracks;
    playIndex(0);
  };

  const toggle = (track: Track) => {
    if (playing === track.key) stop();
    else playQueue([track]);
  };

  useEffect(() => stop, []);

  return { playing, toggle, playQueue, stop };
}
