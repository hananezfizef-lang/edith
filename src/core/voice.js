// src/core/voice.js — Dictée vocale native du navigateur
export function createDictation(lang = 'fr-FR') {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return null;

  const rec = new SR();
  rec.lang = lang;
  rec.interimResults = false;
  rec.maxAlternatives = 1;

  let onFinalCb = () => {};
  let onStateCb = () => {};

  rec.onstart = () => onStateCb({ state: 'listening' });
  rec.onend = () => onStateCb({ state: 'idle' });
  rec.onerror = () => onStateCb({ state: 'idle' });
  rec.onresult = (e) => {
    const text = e.results?.[0]?.[0]?.transcript || '';
    if (text) onFinalCb({ text });
  };

  return {
    start: async () => rec.start(),
    stop: async () => rec.stop(),
    onFinal: (cb) => { onFinalCb = cb; },
    onState: (cb) => { onStateCb = cb; },
  };
}
