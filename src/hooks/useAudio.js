import { useMemo } from 'react';

export const useAudio = (url, volume = 0.5) => {
  const audio = useMemo(() => {
    const a = new Audio(url);
    a.volume = volume;
    return a;
  }, [url, volume]);

  const play = () => {
    audio.currentTime = 0;
    audio.play().catch(err => console.error("Audio play failed:", err));
  };

  return play;
};
