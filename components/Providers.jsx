'use client';
import { createContext, useContext, useEffect, useState, useRef, useCallback } from 'react';
import Lenis from 'lenis';

/* ═══════════════════════════════════
   THEME CONTEXT
═══════════════════════════════════ */
const ThemeCtx = createContext({ theme: 'light', toggle: () => {} });
export const useTheme = () => useContext(ThemeCtx);

/* ═══════════════════════════════════
   CURSOR COMPONENT
═══════════════════════════════════ */
function CursorSystem() {
  const dotRef  = useRef(null);
  const ringRef = useRef(null);
  const mouse   = useRef({ x: -200, y: -200 });
  const ring    = useRef({ x: -200, y: -200 });
  const raf     = useRef(null);

  useEffect(() => {
    const dot  = dotRef.current;
    const rng  = ringRef.current;
    if (!dot || !rng) return;

    const onMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      dot.style.left = e.clientX + 'px';
      dot.style.top  = e.clientY + 'px';
    };

    const tick = () => {
      ring.current.x += (mouse.current.x - ring.current.x) * 0.1;
      ring.current.y += (mouse.current.y - ring.current.y) * 0.1;
      rng.style.left = ring.current.x + 'px';
      rng.style.top  = ring.current.y + 'px';
      raf.current = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove);
    raf.current = requestAnimationFrame(tick);

    const addHover = (e) => {
      const el = e.target;
      if (el.closest('a,button,[data-hover]')) {
        dot.classList.add('is-hover');
        rng.classList.add('is-hover');
      }
      if (el.closest('[data-text-hover]')) {
        dot.classList.add('is-text');
        rng.classList.add('is-text');
      }
    };
    const rmHover = (e) => {
      const el = e.target;
      if (el.closest('a,button,[data-hover]')) {
        dot.classList.remove('is-hover');
        rng.classList.remove('is-hover');
      }
      if (el.closest('[data-text-hover]')) {
        dot.classList.remove('is-text');
        rng.classList.remove('is-text');
      }
    };

    document.addEventListener('mouseover', addHover);
    document.addEventListener('mouseout',  rmHover);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', addHover);
      document.removeEventListener('mouseout',  rmHover);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <>
      <div ref={dotRef}  className="cur cur-dot"  aria-hidden="true" />
      <div ref={ringRef} className="cur cur-ring" aria-hidden="true" />
    </>
  );
}

/* ═══════════════════════════════════
   LOADER COMPONENT
═══════════════════════════════════ */
function Loader({ onDone }) {
  const [pct,  setPct]  = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let v = 0;
    const id = setInterval(() => {
      v += Math.floor(Math.random() * 14) + 8;
      if (v >= 100) {
        v = 100;
        clearInterval(id);
        setTimeout(() => setDone(true), 100);
        setTimeout(() => onDone(), 700);
      }
      setPct(Math.min(v, 100));
    }, 52);
    return () => clearInterval(id);
  }, [onDone]);

  return (
    <div id="loader" className={done ? 'done' : ''} aria-hidden="true">
      <div className={`loader-orb ${done ? 'shrink' : ''}`} />
      <span className={`loader-pct ${done ? 'gone' : ''}`}>{pct}%</span>
    </div>
  );
}

/* ═══════════════════════════════════
   SMOOTH SCROLL — lenis v1.1+
   package: "lenis" (not @studio-freight/lenis)
   API: lerp replaces duration/easing
═══════════════════════════════════ */
function SmoothScroll({ children }) {
  useEffect(() => {
    /* lenis v1.1+ constructor options */
    const lenis = new Lenis({
      lerp: 0.08,          // interpolation factor — lower = smoother/slower
      smoothWheel: true,   // smooth mouse wheel
      smoothTouch: false,  // keep native on touch devices
      syncTouch: false,
    });

    /* RAF loop — required to drive lenis each frame */
    let rafId;
    function onRaf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(onRaf);
    }
    rafId = requestAnimationFrame(onRaf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}

/* ═══════════════════════════════════
   ROOT PROVIDERS
═══════════════════════════════════ */
export default function Providers({ children }) {
  const [theme,   setTheme]   = useState('light');
  const [loaded,  setLoaded]  = useState(false);
  const onDone = useCallback(() => setLoaded(true), []);

  /* Sync theme from DOM (set by no-flicker script) */
  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark');
    setTheme(isDark ? 'dark' : 'light');
  }, []);

  const toggle = useCallback(() => {
    setTheme(prev => {
      const next = prev === 'light' ? 'dark' : 'light';
      const root = document.documentElement;
      root.classList.toggle('dark', next === 'dark');
      try { localStorage.setItem('theme', next); } catch (_) {}
      return next;
    });
  }, []);

  return (
    <ThemeCtx.Provider value={{ theme, toggle }}>
      {!loaded && <Loader onDone={onDone} />}
      <SmoothScroll>
        <CursorSystem />
        {children}
      </SmoothScroll>
    </ThemeCtx.Provider>
  );
}
