import { useEffect, useRef } from 'react';
import bodyHtml from './body.html?raw';
import { initEngine } from './engine.js';
import { initColdStart } from './coldStart.js';
import './portfolio.css';

/**
 * The portfolio is a large, carefully-tuned imperative site (mascot engine,
 * molecule canvas, contact terminal, ambient motion, Motion-driven intro).
 * We render its exact markup (preserved verbatim — the SVG is far too intricate
 * to transliterate to JSX safely) and run the engine + intro once on mount.
 */
export default function App() {
  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;   // guard against any double-mount
    started.current = true;
    initEngine();                  // page logic; defines window.__runBoot
    initColdStart();               // cinematic intro; fires __runBoot at its power-surge beat
  }, []);

  return <div dangerouslySetInnerHTML={{ __html: bodyHtml }} />;
}
