/* eslint-disable */
// The COLD START cinematic intro. Motion is an npm dependency here (no CDN import).
import { animate, stagger } from 'motion';

export function initColdStart() {
  window.__motionLoaded = true;

      const gate = document.getElementById('power-gate');
      if (!window.__introActive || !gate || window.__gateDone || !animate) return;

      const q = s => gate.querySelector(s);
      const qa = s => [...gate.querySelectorAll(s)];
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const skipBtn = q('.pg-skip');
      let skipped = false, done = false;
      const guard = () => skipped || done;

      /* Beat 5 — reveal: doors split, page already powered underneath */
      async function finish() {
        if (done || window.__gateDone) return;
        done = true; window.__gateDone = true;
        try { sessionStorage.setItem('pg-powered', '1'); } catch (e) { }
        if (window.__runBoot) window.__runBoot();           // guarantee the real hero is powered
        try {
          animate(q('.pg-stage'), { opacity: 0, scale: 0.98 }, { duration: 0.28 });
          const w = window.innerWidth / 2 + 8;
          await Promise.all([
            animate(q('.pg-door-l'), { x: -w }, { type: 'spring', stiffness: 90, damping: 20 }).finished,
            animate(q('.pg-door-r'), { x: w }, { type: 'spring', stiffness: 90, damping: 20 }).finished,
          ]);
        } catch (e) { }
        gate.style.display = 'none';
      }

      /* Skip → jumps straight to Beat 5 (native button = Enter/Space work for free) */
      skipBtn.addEventListener('click', () => { if (!done) { skipped = true; finish(); } });

      /* build nameplate tiles */
      const nameEl = q('.pg-name');
      const tiles = [];
      [...'ABHIRAM DADI'].forEach(ch => {
        const t = document.createElement('span');
        if (ch === ' ') { t.className = 'pg-tile pg-space'; }
        else { t.className = 'pg-tile'; t.textContent = ch; tiles.push(t); }
        nameEl.appendChild(t);
      });

      /* per-element off-screen origin: LED top, switch left, gauge right, odo bottom, readout top */
      const EDGE = { top: { x: 0, y: -130 }, bottom: { x: 0, y: 130 }, left: { x: -170, y: 0 }, right: { x: 170, y: 0 } };

      /* fade the Skip control in around the 1s mark */
      setTimeout(() => { try { animate(skipBtn, { opacity: [0, 1] }, { duration: 0.4 }); } catch (e) { skipBtn.style.opacity = 1; } }, 1000);

      async function run() {
        /* Beat 0 — cold black + scanline (CSS-driven); brief hold */
        await wait(400); if (guard()) return;

        /* Beat 1 — blueprint traces itself in, path by path (outer frame → components) */
        animate(q('.pg-blueprint'), { opacity: [0, 0.55] }, { duration: 0.4 });
        animate(qa('.pg-bp'), { strokeDashoffset: [1, 0] }, { duration: 0.7, delay: stagger(0.13) });
        await wait(1000); if (guard()) return;

        /* Beat 2 — parts fly in from their edges and snap into the housing (spring overshoot) */
        qa('.pg-part').forEach((p, i) => {
          const e = EDGE[p.dataset.edge] || EDGE.top;
          animate(p, { opacity: [0, 1], x: [e.x, 0], y: [e.y, 0], scale: [0.7, 1] },
            { delay: i * 0.1, type: 'spring', stiffness: 480, damping: 19 });
        });
        animate(q('.pg-blueprint'), { opacity: [0.55, 0.16] }, { duration: 0.6, delay: 0.4 });
        await wait(1200); if (guard()) return;

        /* Beat 3 — power surge: flash + punch-in, and fire the REAL hero boot underneath */
        if (window.__runBoot) window.__runBoot();
        q('#pg-led').classList.add('lit-ok', 'blink');
        q('#pg-needle').classList.add('calibrating');
        const ro = q('#pg-readout');
        ['BOOT…', 'CHECK…', 'NOMINAL'].forEach((t, i) => setTimeout(() => { if (!guard()) ro.textContent = t; }, i * 300));
        animate(q('.pg-flash'), { opacity: [0, 0.9, 0] }, { duration: 0.8 });
        animate(q('.pg-stage'), { scale: [0.97, 1] }, { duration: 0.5 });
        await wait(800); if (guard()) return;

        /* Beat 4 — nameplate stamp: tiles drop + rotate into place, last lands with a glitch "thunk" */
        tiles.forEach((t, i) => {
          animate(t, { opacity: [0, 1], y: [-70, 0], rotate: [(Math.random() * 16 - 8), 0] },
            { delay: i * 0.05, type: 'spring', stiffness: 520, damping: 18 });
        });
        const last = tiles[tiles.length - 1];
        setTimeout(() => { if (!guard() && last) last.style.animation = 'plateGlitch 0.42s steps(1)'; }, tiles.length * 50 + 260);
        await wait(1000); if (guard()) return;

        /* Beat 5 — aperture / factory-door wipe */
        finish();
      }

      run().catch(() => finish());
    
}
