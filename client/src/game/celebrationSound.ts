export const CELEBRATION_CHIME_NOTES = [523.25, 659.25, 783.99] as const;

let audioContext: AudioContext | null = null;

function getAudioContext() {
  if (typeof window === "undefined") return null;
  if (audioContext) return audioContext;

  const AudioContextConstructor = window.AudioContext;
  if (!AudioContextConstructor) return null;
  audioContext = new AudioContextConstructor();
  return audioContext;
}

/** Unlocks the optional chime from a direct user action without requiring an audio asset. */
export function prepareCelebrationAudio() {
  const context = getAudioContext();
  if (!context) return false;
  if (context.state === "suspended") void context.resume();
  return true;
}

/** Plays a brief, non-looping chime after an eligible user-initiated prize reveal. */
export function playPrizeCelebrationSound() {
  const context = getAudioContext();
  if (!context || context.state !== "running") return false;

  const startedAt = context.currentTime;
  CELEBRATION_CHIME_NOTES.forEach((frequency, index) => {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const noteStart = startedAt + index * 0.11;
    const noteEnd = noteStart + 0.28;

    oscillator.type = index === CELEBRATION_CHIME_NOTES.length - 1 ? "triangle" : "sine";
    oscillator.frequency.setValueAtTime(frequency, noteStart);
    gain.gain.setValueAtTime(0.0001, noteStart);
    gain.gain.exponentialRampToValueAtTime(0.075, noteStart + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, noteEnd);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(noteStart);
    oscillator.stop(noteEnd + 0.02);
  });

  return true;
}
