import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const storageKey = 'natewashere-discoveries-v1';
const eggs = [
  { id: 'logo', clue: 'A signature deserves a second look. Or a fifth.', message: 'Good design leaves a signature. You found mine.' },
  { id: 'block', clue: 'One block in the opening scene has a little more to say.', message: 'Think outside the grid. Even the blocks do.' },
  { id: 'plus', clue: 'Between data and humans, linger for three seconds.', message: 'The best ideas live at the intersection.' },
  { id: 'playground', clue: 'In the Playground, a small question asks for attention.', message: 'Play is research wearing its weekend clothes.' },
  { id: 'konami', clue: 'An old-school sequence: ↑ ↑ ↓ ↓ ← → ← → B A.', message: 'Prototype unlocked. No extra lives required.' },
];
const code = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

export function EasterEggHunt() {
  const [found, setFound] = useState<string[]>([]);
  const [message, setMessage] = useState('');
  const [hosts, setHosts] = useState<{ footer: Element | null; hero: Element | null; playground: Element | null }>({ footer: null, hero: null, playground: null });
  const hostsRef = useRef(hosts);
  const [sequence, setSequence] = useState(0);
  const sequenceRef = useRef(0);
  const foundRef = useRef<string[]>([]);
  const discoverRef = useRef<(id: string) => void>(() => {});
  discoverRef.current = (id) => {
    const egg = eggs.find((item) => item.id === id);
    if (!egg || foundRef.current.includes(id)) return;
    const next = [...foundRef.current, id];
    foundRef.current = next;
    setFound(next);
    setMessage(egg.message);
    try { localStorage.setItem(storageKey, JSON.stringify(next)); } catch { /* The hunt still works when storage is unavailable. */ }
  };

  useEffect(() => {
    if (!message) return;
    const timeout = setTimeout(() => setMessage(''), 7000);
    return () => clearTimeout(timeout);
  }, [message]);

  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(storageKey) || '[]');
      if (Array.isArray(saved)) {
        const valid = eggs.filter((egg) => saved.includes(egg.id)).map((egg) => egg.id);
        foundRef.current = valid;
        setFound(valid);
      }
    } catch { /* Ignore invalid or unavailable storage. */ }
    const locate = () => {
      const footer = document.querySelector('footer .foot-bottom');
      const hero = document.querySelector('.hero');
      const playground = document.querySelector('#playground .sec-head');
      const old = hostsRef.current;
      if (old.footer !== footer || old.hero !== hero || old.playground !== playground) {
        hostsRef.current = { footer, hero, playground };
        setHosts(hostsRef.current);
      }
      document.querySelectorAll('.hero-plus').forEach((plus) => {
        plus.setAttribute('role', 'button');
        plus.setAttribute('tabindex', '0');
        plus.setAttribute('aria-label', 'Explore the plus sign');
      });
    };
    locate();
    const observer = new MutationObserver(locate);
    observer.observe(document.body, { childList: true, subtree: true });
    let logoCount = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const cancel = () => { clearTimeout(timer); timer = undefined; };
    const start = () => { if (!timer) timer = setTimeout(() => { timer = undefined; discoverRef.current('plus'); }, 3000); };
    const target = (event: Event) => event.target instanceof Element ? event.target : null;
    const click = (event: MouseEvent) => {
      const el = target(event);
      if (el?.closest('.brand svg')) {
        event.preventDefault();
        if (++logoCount >= 5) discoverRef.current('logo');
      }
      if (el?.closest('.hero-plus')) discoverRef.current('plus');
    };
    const enter = (event: Event) => { if (target(event)?.closest('.hero-plus')) start(); };
    const leave = (event: Event) => {
      const related = (event as MouseEvent | FocusEvent).relatedTarget;
      if (target(event)?.closest('.hero-plus') && !(related instanceof Element && related.closest('.hero-plus'))) cancel();
    };
    const advance = (key: string) => {
      const position = sequenceRef.current;
      const next = key === code[position] ? position + 1 : key === code[0] ? 1 : 0;
      sequenceRef.current = next === code.length ? 0 : next;
      setSequence(sequenceRef.current);
      if (next === code.length) discoverRef.current('konami');
    };
    const keydown = (event: KeyboardEvent) => {
      const el = target(event);
      if (event.repeat || el?.closest('input,textarea,select,[contenteditable="true"]')) return;
      if ((event.key === 'Enter' || event.key === ' ') && el?.closest('.brand')) {
        event.preventDefault();
        if (++logoCount >= 5) discoverRef.current('logo');
        return;
      }
      if ((event.key === 'Enter' || event.key === ' ') && el?.closest('.hero-plus')) {
        event.preventDefault(); discoverRef.current('plus'); return;
      }
      if (el?.closest('.egg-code') && (event.key === 'Enter' || event.key === ' ')) return;
      // Ordinary arrow-key navigation remains untouched outside the optional code pad.
      if (el?.closest('.egg-code') && code.includes(event.key)) event.preventDefault();
      advance(event.key.length === 1 ? event.key.toLowerCase() : event.key);
    };
    const tapCode = (event: Event) => advance((event as CustomEvent<string>).detail);
    document.addEventListener('click', click);
    document.addEventListener('mouseover', enter);
    document.addEventListener('mouseout', leave);
    document.addEventListener('focusin', enter);
    document.addEventListener('focusout', leave);
    document.addEventListener('keydown', keydown);
    document.addEventListener('egg-code', tapCode);
    return () => {
      cancel(); observer.disconnect();
      document.removeEventListener('click', click);
      document.removeEventListener('mouseover', enter);
      document.removeEventListener('mouseout', leave);
      document.removeEventListener('focusin', enter);
      document.removeEventListener('focusout', leave);
      document.removeEventListener('keydown', keydown);
      document.removeEventListener('egg-code', tapCode);
    };
  }, []);

  const footer = <section className="egg-hunt" aria-label="Easter egg hunt">
    <div className="egg-heading"><h2>HIDDEN IN PLAIN SIGHT</h2><span aria-label={`${found.length} of 5 discoveries`}>{found.length}/5</span></div>
    <p>Somewhere within this portfolio are five hidden Easter eggs. Can you spot them all?</p>
    <ol className="egg-indicators" aria-label="Discoveries">{eggs.map((egg, index) => <li key={egg.id} className={found.includes(egg.id) ? 'found' : ''} aria-label={`Discovery ${index + 1}: ${found.includes(egg.id) ? 'found' : 'not yet found'}`}>{found.includes(egg.id) ? '✓' : `0${index + 1}`}</li>)}</ol>
    <div className="egg-message">{message && <p>{message}</p>}{found.length === 5 && <p>Curiosity rewarded. Nate was here. So were you.</p>}</div>
    <details><summary>Cryptic clues</summary><ol className="egg-clues">{eggs.map((egg) => <li key={egg.id}>{egg.clue}{found.includes(egg.id) && <p>{egg.message}</p>}</li>)}</ol>
      <p className="egg-help">Touch or keyboard? Tap the N mark five times (or focus the brand and press Enter five times). Tap or activate the marked hero block, plus sign, and Playground question mark. Use this code pad for the final sequence.</p>
      <div className="egg-code" role="group" aria-label="Konami code pad">{[['ArrowUp', '↑', 'Up'], ['ArrowDown', '↓', 'Down'], ['ArrowLeft', '←', 'Left'], ['ArrowRight', '→', 'Right'], ['b', 'B', 'B'], ['a', 'A', 'A']].map(([key, label, name]) => <button type="button" key={key} aria-label={`Code ${name}`} onClick={() => document.dispatchEvent(new CustomEvent('egg-code', { detail: key ?? '' }))}>{label}</button>)}</div>
      <p className="egg-help" aria-live="polite">Sequence: {sequence}/10</p>
    </details>
  </section>;
  return <>
    <div className={message ? 'egg-notice' : 'egg-notice-empty'} role="status" aria-live="polite">{message && <><p>{message}</p>{found.length === 5 && <p>Curiosity rewarded. Nate was here. So were you.</p>}<button type="button" aria-label="Dismiss discovery message" onClick={() => setMessage('')}>×</button></>}</div>
    {hosts.footer && createPortal(footer, hosts.footer)}
    {hosts.hero && createPortal(<button type="button" className="egg-block" aria-label="Explore the marked mosaic block" onClick={() => discoverRef.current('block')}><span aria-hidden="true">◇</span></button>, hosts.hero)}
    {hosts.playground && createPortal(<button type="button" className="egg-play" aria-label="Explore the Playground question mark" onClick={() => discoverRef.current('playground')}>?</button>, hosts.playground)}
  </>;
}