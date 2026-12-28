let voice;
const pick = () => { const v = speechSynthesis.getVoices().filter(x => /^en[-_]GB/i.test(x.lang)); voice = v.find(x => /google|natural|premium|enhanced|serena|kate|daniel|sonia/i.test(x.name)) || v[0]; };
export const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;
if (canSpeak) { pick(); speechSynthesis.addEventListener?.('voiceschanged', pick); }
export const plain = t => t.replace(/\[([^\]|]+)(?:\|[^\]]+)?\]/g, '$1').replace(/\*/g, '');
export function say(text, rate = 0.92) {
  if (!canSpeak) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(plain(text));
  u.lang = 'en-GB'; if (voice) u.voice = voice; u.rate = rate;
  speechSynthesis.speak(u);
}
