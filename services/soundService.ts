// services/soundService.ts

export enum SoundEffect {
  ScopeIn,
  Hit,
  Miss,
  Reveal,
  Click,
}

const soundUrls: Record<SoundEffect, string> = {
  [SoundEffect.ScopeIn]: 'https://www.myinstants.com/media/sounds/swoosh-sound-effect.mp3',
  [SoundEffect.Hit]: 'https://www.myinstants.com/media/sounds/correct-answer-sound-effect.mp3',
  [SoundEffect.Miss]: 'https://www.myinstants.com/media/sounds/wrong-answer-sound-effect.mp3',
  [SoundEffect.Reveal]: 'https://www.myinstants.com/media/sounds/snap.mp3',
  [SoundEffect.Click]: 'https://soundbible.com/mp3/Mouse_Click-SoundBible.com-1639318345.mp3',
};

let isMuted = false;
const audioElements: Partial<Record<SoundEffect, HTMLAudioElement>> = {};

export const preloadSounds = () => {
  // Prevent re-creating audio elements if already preloaded
  if (Object.keys(audioElements).length > 0) return; 

  // Create and preload an Audio object for each sound effect
  for (const key in soundUrls) {
    if (Object.prototype.hasOwnProperty.call(soundUrls, key)) {
      const sound = parseInt(key, 10) as SoundEffect;
      const url = soundUrls[sound];
      const audio = new Audio(url);
      audio.preload = 'auto';
      audioElements[sound] = audio;
    }
  }
};

export const playSound = (sound: SoundEffect) => {
  if (isMuted) return;
  const audio = audioElements[sound];
  if (audio) {
    audio.currentTime = 0; // Rewind to start for rapid playback
    audio.play().catch(error => console.error(`Error playing sound: ${SoundEffect[sound]}`, error));
  }
};

export const toggleMute = (): boolean => {
  isMuted = !isMuted;
  return isMuted;
};

export const getIsMuted = (): boolean => {
  return isMuted;
};
