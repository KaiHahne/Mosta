"use client";

/**
 * Speak a short German learning phrase with an installed browser voice.
 * Side effect: audible playback only; Mosta itself transmits no audio or text.
 */
export function speakGerman(text: string): boolean {
  if (
    typeof window === "undefined" ||
    !("speechSynthesis" in window) ||
    typeof SpeechSynthesisUtterance === "undefined"
  ) {
    return false;
  }
  const synthesis = window.speechSynthesis;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "de-DE";
  utterance.rate = 0.85;
  const voices = synthesis.getVoices();
  const voice =
    voices.find((item) => item.lang.toLowerCase().startsWith("de") && item.localService) ??
    voices.find((item) => item.lang.toLowerCase().startsWith("de"));
  if (voice) utterance.voice = voice;
  synthesis.cancel();
  synthesis.speak(utterance);
  return true;
}
