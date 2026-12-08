import { useEffect, useState } from 'react';
import { CARDS_API } from './cardsData.js';
import { fetchCards } from './royaleApi.js';

export function useCards() {
  const [cards, setCards] = useState(CARDS_API);
  const [status, setStatus] = useState('loading');
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    const timer = setTimeout(() => controller.abort(), 10000);
    fetchCards(controller.signal).then(data => {
      if (active) { setCards(data); setStatus('live'); }
    }).catch(() => {
      if (active) { setCards(CARDS_API); setStatus('offline'); }
    }).finally(() => clearTimeout(timer));
    return () => { active = false; clearTimeout(timer); controller.abort(); };
  }, [attempt]);
  return { cards, status, retry: () => { setStatus('loading'); setAttempt(n => n + 1); } };
}
