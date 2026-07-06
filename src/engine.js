/* eslint-disable */
// The portfolio's page logic, extracted verbatim from the single-file build and
// wrapped as a callable. Runs once from React's mount effect.
export function initEngine() {


      /* ─── BIO — single source of truth for facts ─── */
      const BIO = {
        email: 'abhiramdadi2005@gmail.com',
        leetcode: 148,
      };

      /* ─── PROJECT DATA — the instrument index ─── */
      const GH = 'https://github.com/Abhiramdadi17/';
      const PROJECTS = [
        {
          tag: 'TAG-HEALTH', name: 'TAG Health Monitor', sub: 'Industrial IoT operations console', cls: 'Console', status: 'inservice', statusLabel: 'In service',
          desc: 'Front-end for LLPL Plant 1’s soap-noodle line — <strong>Angular 17 signals</strong> ingesting OPC-UA telemetry across 4 zones. A 13-column sortable table surfaces 37 validation rules and per-batch health scores for 200+ batches, with sparkline tag drawers. Built during the CarbyneTech internship.',
          stack: ['Angular 17', 'TypeScript', '.NET 8', 'OPC-UA'], gh: GH + 'tag-health'
        },
        {
          tag: 'GPS-SECURE', name: 'Encrypted GPS Tracking', sub: 'Navy-grade security system', cls: 'Security', status: 'patent', statusLabel: 'Patent filed',
          desc: 'Real-time <strong>AES-256 encrypted GPS tracking</strong> designed for Navy communication security, with a live PyQt5 dashboard. Patent filed for the encryption pipeline architecture. Source private.',
          stack: ['Python', 'AES-256', 'SQL', 'PyQt5']
        },
        {
          tag: 'POC-SIGNALR', name: 'Real-time Dashboard POC', sub: 'Push-based UI, no polling', cls: 'POC', status: 'commissioning', statusLabel: 'Commissioning',
          desc: 'Proving push-based UI updates without polling — <strong>SQL Server LocalDB + .NET 8 SignalR + SqlDependency</strong>, with CPU and scalability testing on large datasets. Actively being built.',
          stack: ['C#', '.NET 8', 'SignalR', 'SQL Server'], gh: GH + 'poc-SignalR'
        },
        {
          tag: 'CAMPACOLA', name: 'Campa Cola Track & Trace', sub: 'Reliance Consumer Products', cls: 'Suite', status: 'inservice', statusLabel: 'In service',
          desc: 'Stage 1 UI of the <strong>Track &amp; Trace Digital Application Suite</strong> for the Campa Cola division — 8-stage production chain tracking plus a factory loss &amp; material intelligence page.',
          stack: ['React', 'TypeScript', 'Design System'], gh: GH + 'campacola', gh2: { label: 'Loss intel', url: GH + 'carbynetech-loss-intelligence' }
        },
        {
          tag: 'LAUNCHPAD-2071', name: 'Project 2071 Launchpad', sub: 'CarbyneTech company site', cls: 'Web', status: 'live', statusLabel: 'Live',
          desc: 'CarbyneTech’s marketing and company site — SEO and meta-tag fixes, custom hero imagery, and a “Book a Consultant” flow. Deployed and public.',
          stack: ['React', 'TypeScript', 'Netlify'], gh: GH + 'project-2071-launchpad', live: 'https://project-2071-launchpad.vercel.app'
        },
        {
          tag: 'DES-NEURAL', name: 'Neural Cryptanalysis', sub: 'Inverse DES modeling', cls: 'Research', status: 'inservice', statusLabel: 'In service',
          desc: 'Neural network trained on <strong>100K encrypted samples</strong> to model inverse DES transformations — 94%+ token-level accuracy.',
          stack: ['PyTorch', 'Python', 'Deep Learning'], gh: GH + 'DES'
        },
        {
          tag: 'GPS-CHATBOT', name: 'GPS Chatbot', sub: 'Agentic AI demo', cls: 'Agent', status: 'inservice', statusLabel: 'In service',
          desc: 'A basic agentic build — an agent working over a GPS dataset via the <strong>Gemini API</strong>, answering natural-language queries about location data.',
          stack: ['Python / Prolog', 'Gemini API', 'Agentic AI'], gh: GH + 'gps-chatbot'
        },
        {
          tag: 'HEARING-TEST', name: 'Hearing Test App', sub: 'Cross-platform health tool', cls: 'Mobile', status: 'inservice', statusLabel: 'In service',
          desc: 'Mobile audiometric app with <strong>250Hz–8kHz tone playback</strong>, response tracking, and patient history via Firebase — iOS and Android.',
          stack: ['Flutter', 'Dart', 'Firebase'], gh: GH + 'flutter_hearing_test_app'
        },
        {
          tag: 'QUIZSTAR', name: 'QuizStar', sub: 'Interactive learning platform', cls: 'Web', status: 'inservice', statusLabel: 'In service',
          desc: 'Full-stack quiz app with real-time leaderboards, dynamic randomization, role-based auth, and CI/CD via Vercel.',
          stack: ['React.js', 'Node.js', 'MongoDB', 'Firebase']
        },
        {
          tag: 'HIVE', name: 'HIVE', sub: 'Multi-agent AI orchestration', cls: 'Platform', status: 'design', statusLabel: 'Design only',
          desc: 'Six-agent hierarchy with <strong>dynamic supervisor election</strong> and AES-encrypted SQLite storage. Architecture designed; build pending — blocked on the compute needed to run the multi-agent Ollama stack locally.',
          stack: ['React', 'FastAPI', 'LiteLLM', 'Ollama'], gh: GH + 'hive'
        },
      ];

      /* ─── render instrument index ─── */
      const table = document.getElementById('index-table');
      PROJECTS.forEach(p => {
        const row = document.createElement('div');
        row.className = 'ix-row';
        row.dataset.status = p.status;
        let links = '';
        if (p.gh) links += `<a class="btn-sm" href="${p.gh}" target="_blank" rel="noopener">GitHub ↗</a>`;
        if (p.gh2) links += `<a class="btn-sm" href="${p.gh2.url}" target="_blank" rel="noopener">${p.gh2.label} ↗</a>`;
        if (p.live) links += `<a class="btn-sm solid" href="${p.live}" target="_blank" rel="noopener">Live ↗</a>`;
        row.innerHTML = `
    <button class="ix-main" aria-expanded="false">
      <span class="ix-tag">${p.tag}</span>
      <span class="ix-name-cell"><span class="ix-name">${p.name}<small>${p.sub}</small></span></span>
      <span class="ix-class">${p.cls}</span>
      <span class="ix-status-cell"><span class="ix-status st-${p.status}"><span class="st-led"></span>${p.statusLabel}</span></span>
      <span class="ix-chevron" aria-hidden="true">▸</span>
    </button>
    <div class="ix-detail">
      <div class="ix-detail-inner">
        <p>${p.desc}</p>
        <div class="ix-detail-foot">
          ${p.stack.map(s => `<span class="chip">${s}</span>`).join('')}
          ${links ? `<span class="ix-links">${links}</span>` : ''}
        </div>
      </div>
    </div>`;
        const btn = row.querySelector('.ix-main');
        btn.addEventListener('click', () => {
          const open = row.classList.toggle('open');
          btn.setAttribute('aria-expanded', open);
        });
        table.appendChild(row);
      });

      /* ─── filters ─── */
      const rows = [...table.querySelectorAll('.ix-row')];
      const counts = { all: rows.length };
      rows.forEach(r => { counts[r.dataset.status] = (counts[r.dataset.status] || 0) + 1; });
      ['all', 'inservice', 'live', 'commissioning', 'design'].forEach(k => {
        const el = document.getElementById('count-' + k);
        if (el) el.textContent = '(' + (counts[k] || 0) + ')';
      });
      document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('.filter-btn').forEach(b => b.setAttribute('aria-pressed', 'false'));
          btn.setAttribute('aria-pressed', 'true');
          const f = btn.dataset.filter;
          let vi = 0;
          rows.forEach(r => {
            const hidden = f !== 'all' && r.dataset.status !== f;
            r.classList.toggle('hidden', hidden);
            if (!hidden && !reduceMotion) {          // re-stamp the survivors, fresh stagger
              r.style.setProperty('--i', vi++);
              r.style.animation = 'none';
              void r.offsetWidth;
              r.style.animation = '';
              // #8 double-blink the status LED as the row comes back online
              const led = r.querySelector('.st-led');
              if (led) {
                led.classList.remove('blink-in');
                void led.offsetWidth;
                const delay = (vi - 1) * 40;
                setTimeout(() => led.classList.add('blink-in'), delay);
                setTimeout(() => led.classList.remove('blink-in'), delay + 520);
              }
            }
          });
        });
      });

      /* ─── theme (LIGHTS switch) ─── */
      const html = document.documentElement;
      const lightsSwitch = document.getElementById('lights-switch');
      const savedTheme = localStorage.getItem('shift');
      if (savedTheme) html.dataset.theme = savedTheme;
      lightsSwitch.setAttribute('aria-pressed', html.dataset.theme === 'night');
      lightsSwitch.addEventListener('click', () => {
        html.dataset.theme = html.dataset.theme === 'day' ? 'night' : 'day';
        localStorage.setItem('shift', html.dataset.theme);
        lightsSwitch.setAttribute('aria-pressed', html.dataset.theme === 'night');
        toast(html.dataset.theme === 'night' ? '● NIGHT SHIFT — lights out' : '● DAY SHIFT — lights on');
      });

      /* ─── power-on sequence (callable — the COLD START intro fires this at Beat 3) ─── */
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const powerLed = document.getElementById('led-power');
      const statusReadout = document.getElementById('status-readout');
      function powerOn() {
        powerLed.classList.add('lit-ok', 'blink');
        statusReadout.textContent = 'NOMINAL';
        // odometer roll
        document.querySelectorAll('.odo-strip').forEach(strip => {
          strip.style.transform = `translateY(-${parseInt(strip.dataset.digit) * 22}px)`;
        });
      }
      /* #3 extended boot: relay contacts (eyebrow items) "close" in step with BOOT/CHECK/NOMINAL */
      const eyebrowSpans = [...document.querySelectorAll('.hero-eyebrow span')];
      function relayHit(el) {
        if (!el || reduceMotion) return;
        el.classList.add('relay-hit');
        setTimeout(() => el.classList.remove('relay-hit'), 320);
      }
      /* the real hero boot — LED steps, gauge calibration sweep, readout BOOT/CHECK/NOMINAL,
         odometer roll. Idempotent-ish; safe to call once. */
      let __bootRan = false;
      function runBootSequence() {
        if (__bootRan) return;
        __bootRan = true;
        // #1 gauge needle calibration sweep, then hand off to scroll control
        const needleEl = document.getElementById('gauge-needle');
        if (needleEl && !reduceMotion) {
          needleEl.classList.add('calibrating');
          needleEl.addEventListener('animationend', () => needleEl.classList.remove('calibrating'), { once: true });
        }
        if (reduceMotion) { powerOn(); return; }
        statusReadout.textContent = 'BOOT…';
        setTimeout(() => { powerLed.classList.add('lit-ok'); relayHit(eyebrowSpans[0]); }, 350);
        setTimeout(() => { statusReadout.textContent = 'CHECK…'; relayHit(eyebrowSpans[1]); }, 650);
        setTimeout(() => { relayHit(eyebrowSpans[2]); }, 900);
        setTimeout(() => { powerOn(); }, 1100);
      }
      /* The COLD START gate calls window.__runBoot() at its power-surge beat so the hero is
         already powered before the wipe. If the intro isn't playing (repeat visit within the
         tab / reduced-motion / no-JS-module), boot right away so the page is never dead. */
      window.__runBoot = runBootSequence;
      if (!window.__introActive) runBootSequence();

      /* ─── scroll gauge + progress fill ─── */
      const needle = document.getElementById('gauge-needle');
      const progressBar = document.createElement('span');
      progressBar.className = 'tb-progress';
      progressBar.setAttribute('aria-hidden', 'true');
      document.querySelector('.titleblock').appendChild(progressBar);
      let gaugeTick = false;
      window.addEventListener('scroll', () => {
        if (gaugeTick) return;
        gaugeTick = true;
        requestAnimationFrame(() => {
          const pct = window.scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight);
          needle.style.transform = `rotate(${-80 + pct * 160}deg)`;
          progressBar.style.transform = `scaleX(${pct})`;
          gaugeTick = false;
        });
      }, { passive: true });

      /* ─── HIRE guarded button ─── */
      const assembly = document.getElementById('hire-assembly');
      document.getElementById('hire-cover').addEventListener('click', () => {
        assembly.classList.add('armed');
        toast('▲ COVER LIFTED — button armed');
      });
      document.getElementById('hire-btn').addEventListener('click', () => {
        navigator.clipboard && navigator.clipboard.writeText(BIO.email).catch(() => { });
        toast('✓ WORK REQUEST RAISED — email copied, opening mail app');
        window.location.href = `mailto:${BIO.email}?subject=Work request — via portfolio`;
      });

      /* ─── copy email cell ─── */
      document.getElementById('email-copy').addEventListener('click', () => {
        navigator.clipboard.writeText(BIO.email).then(() => toast('✓ EMAIL COPIED — ' + BIO.email));
      });

      /* ─── SMILES ticker ─── */
      const SMILES = [
        'CC(=O)OC1=CC=CC=C1C(=O)O',
        'CN1C=NC2=C1C(=O)N(C)C(=O)N2C',
        'CC(C)CC1=CC=C(C=C1)C(C)C(=O)O',
        'C1=CC=C2C(=C1)C=CN2',
      ];
      let smi = 0;
      const smilesEl = document.getElementById('smiles-ticker');
      if (!reduceMotion) {
        setInterval(() => {
          smi = (smi + 1) % SMILES.length;
          smilesEl.textContent = SMILES[smi];
        }, 2600);
      }

      /* ─── interactive molecule graph (hover to repel) ─── */
      (function initMolecule() {
        const canvas = document.getElementById('mol-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const W = canvas.width, H = canvas.height;
        // crisp on hi-dpi: scale the backing buffer, keep the coordinate space at W×H
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = W * dpr; canvas.height = H * dpr;
        ctx.scale(dpr, dpr);

        let mouseX = -999, mouseY = -999;
        canvas.addEventListener('pointermove', e => {
          const r = canvas.getBoundingClientRect();
          mouseX = (e.clientX - r.left) * (W / r.width);
          mouseY = (e.clientY - r.top) * (H / r.height);
        });
        canvas.addEventListener('pointerleave', () => { mouseX = -999; mouseY = -999; });

        const NODES = [
          { x: 110, y: 100, vx: 0.3, vy: 0.2, r: 14, label: 'C', color: '#00F5FF' },
          { x: 200, y: 80, vx: -0.2, vy: 0.35, r: 11, label: 'N', color: '#39FF14' },
          { x: 290, y: 115, vx: 0.1, vy: -0.3, r: 13, label: 'O', color: '#FF6B6B' },
          { x: 260, y: 200, vx: -0.35, vy: 0.15, r: 10, label: 'H', color: '#FFB800' },
          { x: 160, y: 195, vx: 0.25, vy: -0.4, r: 12, label: 'C', color: '#00F5FF' },
          { x: 75, y: 185, vx: -0.15, vy: 0.3, r: 9, label: 'F', color: '#B36BFF' },
          { x: 195, y: 250, vx: 0.4, vy: 0.1, r: 11, label: 'C', color: '#00F5FF' },
          { x: 320, y: 230, vx: -0.25, vy: -0.2, r: 8, label: 'S', color: '#FFB800' },
        ];
        const BONDS = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [4, 5], [3, 7], [4, 6], [1, 4]];
        const ox = NODES.map(n => n.x), oy = NODES.map(n => n.y);
        const rgb = hex => {
          const h = hex.slice(1);
          return parseInt(h.slice(0, 2), 16) + ',' + parseInt(h.slice(2, 4), 16) + ',' + parseInt(h.slice(4, 6), 16);
        };

        function step() {
          NODES.forEach((n, i) => {
            const dx = n.x - mouseX, dy = n.y - mouseY;
            const dist = Math.hypot(dx, dy);
            if (dist < 80 && dist > 0) {
              const force = (80 - dist) / 80 * 1.5;
              n.x += (dx / dist) * force;
              n.y += (dy / dist) * force;
            }
            n.x += (ox[i] - n.x) * 0.04;
            n.y += (oy[i] - n.y) * 0.04;
            n.x += n.vx * 0.4; n.y += n.vy * 0.4;
            if (n.x < n.r || n.x > W - n.r) n.vx *= -1;
            if (n.y < n.r || n.y > H - n.r) n.vy *= -1;
          });
        }

        function render() {
          ctx.clearRect(0, 0, W, H);
          BONDS.forEach(([a, b]) => {
            const na = NODES[a], nb = NODES[b];
            ctx.beginPath(); ctx.moveTo(na.x, na.y); ctx.lineTo(nb.x, nb.y);
            ctx.strokeStyle = 'rgba(232,73,15,0.35)'; ctx.lineWidth = 1.5; ctx.stroke();
          });
          NODES.forEach(n => {
            const c = rgb(n.color);
            ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${c},0.13)`; ctx.fill();
            ctx.strokeStyle = n.color; ctx.lineWidth = 1.5; ctx.stroke();
            ctx.fillStyle = n.color;
            ctx.font = `bold ${Math.max(8, n.r - 1)}px 'IBM Plex Mono', monospace`;
            ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText(n.label, n.x, n.y);
            ctx.beginPath(); ctx.arc(n.x, n.y, n.r + 4, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(${c},0.18)`; ctx.lineWidth = 3; ctx.stroke();
          });
        }

        let running = false;
        function loop() { if (!running) return; step(); render(); requestAnimationFrame(loop); }

        const molObs = new IntersectionObserver(([e]) => {
          if (e.isIntersecting) {
            if (reduceMotion) { render(); }                 // static frame, no animation
            else if (!running) { running = true; loop(); }
          } else { running = false; }                        // pause off-screen, resume on return
        }, { threshold: 0.15 });
        molObs.observe(canvas);
      })();

      /* ════════ MOTION v2 — mechanical enhancements ════════ */

      /* ─── hero name: split into embossing letters ─── */
      (() => {
        const hn = document.querySelector('.hero h1 .hn');
        if (!hn) return;
        [...hn.textContent].forEach((ch, i) => {
          const s = document.createElement('span');
          s.className = 'ltr';
          s.textContent = ch;
          s.style.setProperty('--i', i);
          hn.appendChild(s);
        });
        hn.firstChild.remove();          // drop the original text node, keep the spans
        hn.classList.add('on');
      })();

      /* ─── panel: index cells for staggered power-on + surge sweep (load + #6 scroll re-trigger) ─── */
      (() => {
        const panel = document.querySelector('.panel');
        if (!panel) return;
        [...panel.querySelectorAll('.pm')].forEach((pm, i) => pm.style.setProperty('--i', i));
        if (reduceMotion) return;

        function fireSweep() {
          const sweep = document.createElement('span');
          sweep.className = 'panel-sweep';
          sweep.setAttribute('aria-hidden', 'true');
          panel.appendChild(sweep);
          setTimeout(() => sweep.remove(), 1300);
        }
        fireSweep(); // initial load

        // #6 re-trigger the surge sweep whenever the panel re-enters view (with a cooldown)
        let lastSweep = Date.now();
        const sweepObs = new IntersectionObserver(([entry]) => {
          if (entry.isIntersecting && Date.now() - lastSweep > 2500) {
            lastSweep = Date.now();
            fireSweep();
          }
        }, { threshold: 0.6 });
        sweepObs.observe(panel);
      })();

      /* ─── staggered stamps: hand selected .rv blocks over to their children ─── */
      [
        { sel: '.loop-head', child: ':scope > *' },
        { sel: '.nameplate', child: '.np-row' },
        { sel: '.index-table', child: '.ix-row' },
        { sel: '.log', child: '.log-row' },
        { sel: '.contact-cells', child: '.cc' },
      ].forEach(cfg => {
        document.querySelectorAll(cfg.sel).forEach(container => {
          container.classList.remove('rv');          // the children now carry the reveal
          container.classList.add('seq');
          [...container.querySelectorAll(cfg.child)].forEach((k, i) => {
            k.classList.add('seq-item');
            k.style.setProperty('--i', i);
          });
          const obs = new IntersectionObserver(([e]) => {
            if (e.isIntersecting) { container.classList.add('seq-on'); obs.disconnect(); }
          }, { threshold: 0.12 });
          obs.observe(container);
        });
      });

      /* ─── active nav: light the sheet you're currently reading ─── */
      const navLinks = new Map();
      document.querySelectorAll('.tb-nav a').forEach(a => navLinks.set(a.getAttribute('href').slice(1), a));
      const spy = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (!e.isIntersecting) return;
          const link = navLinks.get(e.target.id);
          if (link && !link.classList.contains('active')) {
            navLinks.forEach(a => a.classList.remove('active', 'relay-flash'));
            link.classList.add('active');
            // #13 quick relay-click flash marking the handoff to the new active sheet
            if (!reduceMotion) {
              link.classList.add('relay-flash');
              setTimeout(() => link.classList.remove('relay-flash'), 320);
            }
          }
          if (window.__mascot) window.__mascot.setSection(e.target.id);
        });
      }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
      ['operator', 'service', 'instruments', 'rnd', 'log', 'contact'].forEach(id => {
        const s = document.getElementById(id);
        if (s) spy.observe(s);
      });
      /* ─── SOLVED odometer: click to re-roll the count ─── */
      (() => {
        const odo = document.getElementById('odo');
        if (!odo) return;
        const strips = [...odo.querySelectorAll('.odo-strip')];
        function reroll() {
          if (!reduceMotion) {
            strips.forEach(s => { s.style.transition = 'none'; s.style.transform = 'translateY(0)'; });
            void odo.offsetWidth;
            strips.forEach(s => { s.style.transition = ''; s.style.transform = `translateY(-${parseInt(s.dataset.digit) * 22}px)`; });
          }
          toast('↻ RE-COUNT — 148 solved · 63 E · 72 M · 13 H');
        }
        odo.setAttribute('role', 'button');
        odo.setAttribute('tabindex', '0');
        odo.addEventListener('click', reroll);
        odo.addEventListener('keydown', e => {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); reroll(); }
        });
      })();

      /* ─── scroll reveal (mechanical) ─── */
      document.querySelectorAll('.rv').forEach(el => {
        const obs = new IntersectionObserver(([e]) => {
          if (e.isIntersecting) { el.classList.add('on'); obs.disconnect(); }
        }, { threshold: 0.12 });
        obs.observe(el);
      });

      /* #12 cursor-aware oscilloscope grid glow */
      if (window.matchMedia('(hover: hover)').matches && !reduceMotion) {
        let glowTick = false;
        document.addEventListener('pointermove', e => {
          document.body.classList.add('glow-on');
          if (glowTick) return;
          glowTick = true;
          requestAnimationFrame(() => {
            document.body.style.setProperty('--mx', e.clientX + 'px');
            document.body.style.setProperty('--my', e.clientY + 'px');
            glowTick = false;
          });
        }, { passive: true });
        document.addEventListener('pointerleave', () => document.body.classList.remove('glow-on'));
      }

      /* #9 magnetic hover tilt on jobcards + instrument index rows */
      if (window.matchMedia('(hover: hover)').matches && !reduceMotion) {
        const tiltEls = [...document.querySelectorAll('.jobcard, .ix-main')];
        tiltEls.forEach(el => {
          el.classList.add('tilt-target');
          el.addEventListener('mousemove', e => {
            el.classList.remove('tilt-reset');
            const r = el.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width - 0.5;
            const py = (e.clientY - r.top) / r.height - 0.5;
            el.style.setProperty('--tiltY', (px * 3).toFixed(2) + 'deg');
            el.style.setProperty('--tiltX', (py * -3).toFixed(2) + 'deg');
          });
          el.addEventListener('mouseleave', () => {
            el.classList.add('tilt-reset');
            el.style.setProperty('--tiltX', '0deg');
            el.style.setProperty('--tiltY', '0deg');
          });
        });
      }

      /* ═══════ MASCOT ENGINE — the corner engineer ═══════ */
      const MASCOT = (() => {
        const root = document.getElementById('mascot');
        if (!root || reduceMotion) return null;
        const stage = root.querySelector('.m-stage');
        const fxRoot = root.querySelector('.m-fx');
        const frames = {};
        root.querySelectorAll('.m-frame').forEach(f => { frames[f.dataset.pose] = f; });

        let current = null;
        function setFrame(name) {
          if (!frames[name] || name === current) return;
          if (current) frames[current].classList.remove('on');
          frames[name].classList.add('on');
          current = name;
          /* re-roll the breath so no two holds ever tick alike */
          root.style.setProperty('--breathe', (3.1 + Math.random() * 0.8).toFixed(2) + 's');
        }
        setFrame('neutral');

        /* ── section base poses ── */
        const BASE = {
          top: 'neutral', operator: 'crossed', service: 'walking',
          instruments: 'pointing', rnd: 'neutral', log: 'neutral', contact: 'waving',
        };
        const onSection = [];            // overlay / idle layers subscribe here
        let section = 'top';
        let interrupting = false;        // true while an event act owns the stage
        function setSection(id) {
          if (!BASE[id] || id === section) return;
          root.classList.remove('sec-' + section);
          section = id;
          root.classList.add('sec-' + id);
          if (!interrupting) setFrame(BASE[id]);
          onSection.forEach(fn => fn(id));
        }
        root.classList.add('sec-top');
        const hero = document.getElementById('top');
        if (hero) new IntersectionObserver(([e]) => {
          if (e.isIntersecting) setSection('top');
        }, { threshold: 0.4 }).observe(hero);

        /* blink — human cadence 2.8–5.5 s, occasionally a double blink */
        (function blink() {
          setTimeout(() => {
            root.classList.add('blink');
            setTimeout(() => {
              root.classList.remove('blink');
              if (Math.random() < 0.25) {
                setTimeout(() => {
                  root.classList.add('blink');
                  setTimeout(() => root.classList.remove('blink'), 120);
                }, 160);
              }
              blink();
            }, 140);
          }, 2800 + Math.random() * 2700);
        })();

        /* ── overlay layer ── */
        function el(cls, html) {
          const d = document.createElement('div');
          d.className = cls;
          if (html) d.innerHTML = html;
          fxRoot.appendChild(d);
          return d;
        }
        let sayEl = null, sayTimer;
        function say(text, ms = 3500) {
          if (sayEl) sayEl.remove();
          sayEl = el('m-say');
          sayEl.textContent = text;
          clearTimeout(sayTimer);
          sayTimer = setTimeout(() => { if (sayEl) sayEl.remove(); sayEl = null; }, ms);
        }
        const MOL_SVG = '<svg viewBox="0 0 14 14"><polygon points="7,1 12.2,4 12.2,10 7,13 1.8,10 1.8,4" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="7" cy="7" r="1.6" fill="currentColor"/></svg>';
        const fx = {
          confetti() {
            const c = el('m-confetti');
            const cols = ['var(--accent)', 'var(--ok)', 'var(--warn)', 'var(--ink)'];
            for (let i = 0; i < 12; i++) {
              const s = document.createElement('span');
              s.style.background = cols[i % 4];
              s.style.setProperty('--dx', (Math.random() * 140 - 70).toFixed(0) + 'px');
              s.style.setProperty('--dy', (Math.random() * 60 + 30).toFixed(0) + 'px');
              s.style.setProperty('--rot', (Math.random() * 540 - 270).toFixed(0) + 'deg');
              c.appendChild(s);
            }
            setTimeout(() => c.remove(), 1000);
          },
          molecule() { const g = el('m-mol', MOL_SVG); setTimeout(() => g.remove(), 2500); },
          tick() { const t = el('m-tick'); t.textContent = '✓'; setTimeout(() => t.remove(), 800); },
          stamp() { const s = el('m-stampfx'); s.textContent = 'LOGGED ✓'; setTimeout(() => s.remove(), 1700); },
          sign(show) {
            if (!show) { if (fx._sign) { fx._sign.remove(); fx._sign = null; } return; }
            if (fx._sign) return;
            fx._sign = el('m-sign');
            fx._sign.textContent = 'HIRE?';
          },
          zzz(show) {
            if (!show) { if (fx._zzz) { fx._zzz.remove(); fx._zzz = null; } return; }
            if (fx._zzz) return;
            fx._zzz = el('m-zzz', '<span>z</span><span>z</span><span>z</span>');
          },
        };

        /* ── section hooks: quips + ambient fx ── */
        const QUIPS = {
          service: 'this one shipped to a real plant floor',
          instruments: 'everything’s tagged — filter by status',
          rnd: 'current obsession: molecules that don’t exist yet',
          contact: 'he responds same-day. usually faster.',
        };
        const quipFired = {};
        let molTimer = null, signTimer = null, quipTimer = null;
        onSection.push(id => {
          clearInterval(molTimer); molTimer = null;
          clearTimeout(signTimer); signTimer = null;
          clearTimeout(quipTimer); quipTimer = null;
          fx.sign(false);
          if (id === 'rnd') molTimer = setInterval(() => fx.molecule(), 5000);
          if (id === 'log' && !quipFired._logStamp) { quipFired._logStamp = true; fx.stamp(); }
          if (id === 'contact') signTimer = setTimeout(() => fx.sign(true), 4000);
          if (QUIPS[id] && !quipFired[id]) {
            quipTimer = setTimeout(() => { quipFired[id] = true; say(QUIPS[id]); }, 900);
          }
        });

        /* hero quip: nudge toward the LIGHTS switch */
        let themeTouched = false;
        lightsSwitch.addEventListener('click', () => { themeTouched = true; });
        setTimeout(() => {
          if (!themeTouched && section === 'top') say('psst — try the LIGHTS switch');
        }, 12000);

        /* ── event interrupts ── */
        let intTimer = null, intCls = '';
        function interrupt(o) {
          clearTimeout(intTimer);
          if (intCls) root.classList.remove(intCls);
          clearIdle(false);
          interrupting = true;
          if (o.frame) setFrame(o.frame);
          intCls = o.cls || '';
          if (intCls) root.classList.add(intCls);
          intTimer = setTimeout(() => {
            if (intCls) root.classList.remove(intCls);
            intCls = '';
            interrupting = false;
            setFrame(BASE[section]);
          }, o.ms || 800);
        }

        /* 8 — LIGHTS: yawn into night shift, stretch awake for day (glow is pure CSS) */
        lightsSwitch.addEventListener('click', () => {
          if (html.dataset.theme === 'night') interrupt({ cls: 'act-yawn', ms: 900 });
          else interrupt({ cls: 'act-stretch', ms: 700 });
        });

        /* 9 — HIRE cover lifted: lean in, eyes wide */
        document.getElementById('hire-cover').addEventListener('click', () => {
          interrupt({ cls: 'act-lean', ms: 5000 });
        });

        /* 10 — HIRE pressed: celebrate, jump, confetti at the apex */
        document.getElementById('hire-btn').addEventListener('click', () => {
          interrupt({ frame: 'celebrating', cls: 'act-jump', ms: 1400 });
          setTimeout(() => fx.confetti(), 250);
        });

        /* 11 — email copied: quick celebrate pop */
        document.getElementById('email-copy').addEventListener('click', () => {
          interrupt({ frame: 'celebrating', cls: 'act-pop', ms: 650 });
        });

        /* 12 — resume: point the way up */
        const resumeLink = document.querySelector('.tb-resume');
        if (resumeLink) resumeLink.addEventListener('click', () => {
          interrupt({ frame: 'pointing', cls: 'act-point-up', ms: 1000 });
        });

        /* 13 — fast scroll: dazed wobble */
        let dzY = window.scrollY, dzT = performance.now(), dzLock = false;
        window.addEventListener('scroll', () => {
          const now = performance.now(), y = window.scrollY;
          const speed = Math.abs(y - dzY) / (now - dzT || 16) * 1000;
          dzY = y; dzT = now;
          if (speed > 3200 && !dzLock) {
            dzLock = true;
            interrupt({ cls: 'act-wobble', ms: 600 });
            setTimeout(() => { dzLock = false; }, 900);
          }
        }, { passive: true });

        /* 14 — footer: take a bow (30 s cooldown) */
        let lastBow = 0;
        const foot = document.querySelector('footer');
        if (foot) new IntersectionObserver(([e]) => {
          if (e.isIntersecting && Date.now() - lastBow > 30000) {
            lastBow = Date.now();
            interrupt({ cls: 'act-bow', ms: 1100 });
          }
        }, { threshold: 0.5 }).observe(foot);

        /* 15 — welcome back after >10 s away */
        let hiddenAt = 0;
        document.addEventListener('visibilitychange', () => {
          if (document.hidden) hiddenAt = Date.now();
          else if (hiddenAt && Date.now() - hiddenAt > 10000) interrupt({ frame: 'waving', ms: 1300 });
        });

        /* 4b — index filters: tick + nod while pointing at the table */
        document.querySelectorAll('.filter-btn').forEach(b => b.addEventListener('click', () => {
          if (section === 'instruments') { fx.tick(); interrupt({ cls: 'act-pop', ms: 500 }); }
        }));

        /* ── idle & ambient layer (fine pointers only) ── */
        const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
        let IDLE1 = 30000, IDLE2 = 60000;
        let lastInput = Date.now(), idleStage = 0;
        function clearIdle(startle) {
          lastInput = Date.now();
          if (!idleStage) return;
          const wasAsleep = idleStage === 2;
          idleStage = 0;
          root.classList.remove('bored', 'sleeping', 'tap-foot');
          fx.zzz(false);
          if (startle && wasAsleep) {
            root.classList.add('act-startle');
            setTimeout(() => root.classList.remove('act-startle'), 450);
          }
        }
        if (fine) {
          ['scroll', 'pointermove', 'pointerdown', 'keydown'].forEach(ev =>
            window.addEventListener(ev, () => clearIdle(true), { passive: true }));

          /* 17 — boredom stages */
          setInterval(() => {
            if (interrupting) { lastInput = Date.now(); return; }
            const idle = Date.now() - lastInput;
            if (idle >= IDLE2 && idleStage < 2) {
              idleStage = 2;
              root.classList.remove('bored', 'tap-foot');
              root.classList.add('sleeping');
              fx.zzz(true);
            } else if (idle >= IDLE1 && idleStage < 1) {
              idleStage = 1;
              root.classList.add('bored', 'tap-foot');
              setTimeout(() => root.classList.remove('tap-foot'), 2200);
            }
          }, 5000);

          /* 16 — pupils track a nearby cursor */
          let proxTick = false;
          window.addEventListener('pointermove', e => {
            if (proxTick) return;
            proxTick = true;
            requestAnimationFrame(() => {
              proxTick = false;
              if (idleStage || interrupting) return;
              const r = root.getBoundingClientRect();
              const cx = r.left + r.width / 2, cy = r.top + r.height * 0.2;
              const dx = e.clientX - cx, dy = e.clientY - cy;
              const d = Math.hypot(dx, dy);
              if (d < 220 && d > 1) {
                root.style.setProperty('--px', (dx / d * 2.5).toFixed(2) + 'px');
                root.style.setProperty('--py', (dy / d * 2.5).toFixed(2) + 'px');
                root.classList.add('near');
              } else {
                root.style.removeProperty('--px');
                root.style.removeProperty('--py');
                root.classList.remove('near');
              }
            });
          }, { passive: true });

          /* 18 — micro-fidgets every 7–13 s while not bored ("look" weighted highest) */
          const FIDGETS = ['act-fidget-look', 'act-fidget-look', 'act-fidget-sway',
            'act-fidget-glance', 'act-fidget-badge', 'act-fidget-hop'];
          (function fidget() {
            setTimeout(() => {
              if (!idleStage && !interrupting && !document.hidden) {
                const f = FIDGETS[Math.floor(Math.random() * FIDGETS.length)];
                if (f === 'act-fidget-look') {
                  const dir = Math.random() < 0.5 ? -1 : 1;
                  root.style.setProperty('--lookx', (dir * 2.5) + 'px');
                  root.style.setProperty('--lookrot', (dir * 2.2) + 'deg');
                }
                root.classList.add(f);
                setTimeout(() => root.classList.remove(f), f === 'act-fidget-hop' ? 500 : 1600);
              }
              fidget();
            }, 7000 + Math.random() * 6000);
          })();
        }
        const _fast = () => { IDLE1 = 6000; IDLE2 = 12000; lastInput = Date.now(); return 'idle timers: 6s / 12s'; };

        /* pupils wander when nothing else claims them */
        (function wander() {
          setTimeout(() => {
            if (!interrupting && !idleStage && !root.classList.contains('near')) {
              root.style.setProperty('--px', (Math.random() * 3 - 1.5).toFixed(2) + 'px');
              root.style.setProperty('--py', (Math.random() * 2 - 0.8).toFixed(2) + 'px');
              setTimeout(() => {
                if (!root.classList.contains('near')) {
                  root.style.removeProperty('--px');
                  root.style.removeProperty('--py');
                }
              }, 1400);
            }
            wander();
          }, 3500 + Math.random() * 3000);
        })();

        /* ── direct interaction: tricks, drag, cheat code ── */
        const TRICKS = [
          { cls: 'act-spin', ms: 700, quip: 'OPERATOR AD-01 REPORTING' },
          { cls: 'act-backflip', ms: 900, quip: 'certified: 148 LeetCode reps' },
          { frame: 'walking', cls: 'act-moonwalk', ms: 1200, quip: 'no frameworks were harmed' },
        ];
        let trickI = 0;
        function trick() {
          const t = TRICKS[trickI % TRICKS.length];
          interrupt({ frame: t.frame, cls: t.cls, ms: t.ms });
          say(t.quip, 2200);
          trickI++;
        }

        /* 19 + 21 — click to perform, drag to relocate (he walks home) */
        let dragging = false, dragMoved = false, sx = 0, sy = 0, dx = 0, dy = 0, walkingHome = false;
        root.addEventListener('pointerdown', e => {
          if (walkingHome) return;
          dragging = true; dragMoved = false;
          sx = e.clientX - dx; sy = e.clientY - dy;
          root.setPointerCapture(e.pointerId);
          e.preventDefault();
        });
        root.addEventListener('pointermove', e => {
          if (!dragging) return;
          const nx = e.clientX - sx, ny = e.clientY - sy;
          if (!dragMoved && fine && Math.hypot(nx - dx, ny - dy) > 6) {
            dragMoved = true;
            interrupt({ frame: 'walking', cls: 'act-drag', ms: 600000 });
          }
          if (dragMoved) {
            dx = nx; dy = ny;
            root.style.transition = 'none';
            root.style.transform = 'translate(' + dx + 'px, ' + dy + 'px)';
          }
        });
        root.addEventListener('pointerup', () => {
          if (!dragging) return;
          dragging = false;
          if (!dragMoved) { trick(); return; }
          /* walk home: drop to the floor, then walk back along the bottom edge */
          walkingHome = true;
          clearTimeout(intTimer);
          root.classList.remove('act-drag');
          intCls = '';
          setFrame('walking');
          root.classList.add('act-walkhome');
          if (dx < -4) root.classList.add('walk-right');
          root.style.transition = 'transform 0.25s ease-in';
          root.style.transform = 'translate(' + dx + 'px, 0px)';
          setTimeout(() => {
            const dur = Math.max(0.4, Math.abs(dx) / 90);
            root.style.transition = 'transform ' + dur + 's linear';
            root.style.transform = 'translate(0px, 0px)';
            setTimeout(() => {
              root.style.transition = '';
              root.style.transform = '';
              root.classList.remove('act-walkhome', 'walk-right');
              dx = 0; dy = 0;
              walkingHome = false;
              interrupting = false;
              setFrame(BASE[section]);
            }, dur * 1000 + 60);
          }, 260);
        });

        /* 22 — type "hire": dance protocol */
        let keyBuf = '';
        window.addEventListener('keydown', e => {
          const t = e.target;
          if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
          if (e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey) return;
          keyBuf = (keyBuf + e.key.toLowerCase()).slice(-4);
          if (keyBuf !== 'hire') return;
          keyBuf = '';
          const panel = document.querySelector('.panel');
          if (panel) panel.classList.add('rave');
          interrupt({ frame: 'celebrating', cls: 'act-dance', ms: 2400 });
          let beat = 0;
          const dance = setInterval(() => { setFrame(++beat % 2 ? 'waving' : 'celebrating'); }, 300);
          setTimeout(() => {
            clearInterval(dance);
            if (panel) panel.classList.remove('rave');
          }, 2400);
          toast('♪ OPERATOR DANCE PROTOCOL ENGAGED');
        });

        /* entrance — he waddles in from beyond the right edge, then settles */
        walkingHome = true;
        setFrame('walking');
        root.classList.add('entering');
        root.style.transform = 'translate(150px, 0px)';
        requestAnimationFrame(() => {
          root.style.transition = 'transform 1.15s linear';
          root.style.transform = 'translate(0px, 0px)';
        });
        setTimeout(() => {
          root.style.transition = '';
          root.style.transform = '';
          root.classList.remove('entering');
          walkingHome = false;
          setFrame(BASE[section]);
          root.classList.add('act-pop');
          setTimeout(() => root.classList.remove('act-pop'), 500);
        }, 1250);

        return {
          root, stage, fxRoot, frames, setFrame, setSection, onSection, BASE, say, fx, interrupt, _fast,
          get current() { return current; },
          get section() { return section; },
          get _state() { return { idleStage, lastInput, interrupting, fine, IDLE1, IDLE2, intCls }; },
        };
      })();
      window.__mascot = MASCOT;

      /* ─── contact terminal (below footer) ─── */
      (function initTerminal() {
        const out = document.getElementById('ct-output');
        const input = document.getElementById('ct-input');
        const term = document.getElementById('ct-terminal');
        if (!out || !input) return;

        const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
        function print(html) {
          const d = document.createElement('div');
          d.innerHTML = html;
          out.appendChild(d);
          out.scrollTop = out.scrollHeight;
        }
        const line = (t, cls) => print(cls ? `<span class="${cls}">${t}</span>` : t);
        const gap = () => print('&nbsp;');

        const GH = 'https://github.com/Abhiramdadi17';
        const LI = 'https://www.linkedin.com/in/dadi-abhiram-0b582b293/';
        const link = (href, label) => `<a href="${href}" target="_blank" rel="noopener">${label}</a>`;

        const CMDS = {
          help() {
            line('Available commands:', 'ct-ok');
            line('  <span class="ct-cmd">about</span>     quick bio');
            line('  <span class="ct-cmd">contact</span>   email · phone · location');
            line('  <span class="ct-cmd">links</span>     GitHub · LinkedIn');
            line('  <span class="ct-cmd">skills</span>    core stack');
            line('  <span class="ct-cmd">resume</span>    download the PDF');
            line('  <span class="ct-cmd">clear</span>     wipe the screen');
            line('  <span class="ct-muted">easter eggs: whoami · ls · hire</span>');
            gap();
          },
          about() {
            line('Abhiram Dadi — Full-stack engineer', 'ct-ok');
            line('CS undergrad @ GITAM University · Visakhapatnam, IN');
            line('CGPA 8.28 / 10 (through 6th semester)');
            line('CarbyneTech intern — shipped TAG Health Monitor to LLPL Plant 1');
            line('1 patent filed · IEEE research in progress · LeetCode ' + BIO.leetcode + ' solved');
            gap();
          },
          contact() {
            line('EMAIL     ' + link('mailto:' + BIO.email, BIO.email));
            line('PHONE     ' + link('tel:+919247309527', '+91 92473 09527'));
            line('LOCATION  Visakhapatnam, IN · UTC+5:30');
            gap();
          },
          links() {
            line('GitHub    ' + link(GH, 'github.com/Abhiramdadi17'));
            line('LinkedIn  ' + link(LI, 'linkedin.com/in/dadi-abhiram'));
            gap();
          },
          skills() {
            line('Angular 17 · TypeScript · React · .NET 8 SignalR', 'ct-ok');
            line('PyTorch · ONNX · Python · AES-256 · OPC-UA · SQL Server');
            gap();
          },
          resume() {
            const r = document.querySelector('.tb-resume');
            line('fetching Abhiram_Dadi_Resume.pdf …');
            if (r) { r.click(); line('→ download started.', 'ct-ok'); }
            else line('resume link not found.', 'ct-err');
            gap();
          },
          whoami() {
            line('guest');
            line('…but you could fix that — type <span class="ct-cmd">hire</span>.', 'ct-muted');
            gap();
          },
          ls() {
            line('operator/  service/  instruments/  rnd/  log/  contact/', 'ct-ok');
            line('scroll up to browse the plant.', 'ct-muted');
            gap();
          },
          hire() {
            line('raising a work request…', 'ct-ok');
            window.location.href = 'mailto:' + BIO.email + '?subject=Work request — via portfolio terminal';
            if (typeof toast === 'function') toast('✓ WORK REQUEST — opening mail app');
            gap();
          },
          sudo() { line('nice try — you already have root here.', 'ct-err'); gap(); },
          clear() { out.innerHTML = ''; },
        };
        const ALIASES = {
          email: 'contact', phone: 'contact', github: 'links', linkedin: 'links',
          cls: 'clear', man: 'help', '?': 'help', bio: 'about'
        };

        /* boot banner (instant under reduced motion) */
        const BOOT = [
          ['<span class="ct-ok">$</span> <span class="ct-ok">./contact.sh</span>', 0],
          ['Welcome to Abhiram\'s contact terminal.', 260],
          ['Type <span class="ct-cmd">help</span> to see available commands.', 520],
          ['&nbsp;', 760],
        ];
        if (reduceMotion) BOOT.forEach(([h]) => print(h));
        else BOOT.forEach(([h, d]) => setTimeout(() => print(h), 450 + d));

        /* command history + execution */
        const history = [];
        let hIdx = 0;
        function run(raw) {
          const val = raw.trim();
          print('<span class="ct-cmd">▸</span> <span class="ct-ok">' + esc(val) + '</span>');
          if (!val) return;
          history.push(val); hIdx = history.length;
          const key = ALIASES[val.toLowerCase()] || val.toLowerCase();
          if (CMDS[key]) CMDS[key]();
          else { line('command not found: <span class="ct-err">' + esc(val) + '</span> — type <span class="ct-cmd">help</span>'); gap(); }
        }

        input.addEventListener('keydown', e => {
          if (e.key === 'Enter') {
            run(input.value); input.value = '';
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (history.length) {
              hIdx = Math.max(0, hIdx - 1); input.value = history[hIdx];
              requestAnimationFrame(() => input.setSelectionRange(input.value.length, input.value.length));
            }
          } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (hIdx < history.length - 1) { hIdx++; input.value = history[hIdx]; }
            else { hIdx = history.length; input.value = ''; }
          } else if (e.key === 'Tab') {
            e.preventDefault();
            const frag = input.value.trim().toLowerCase();
            if (!frag) return;
            const hits = Object.keys(CMDS).concat(Object.keys(ALIASES)).filter(c => c.startsWith(frag));
            if (hits.length === 1) input.value = hits[0];
            else if (hits.length > 1) line(hits.join('  '), 'ct-muted');
          }
        });

        /* clicking anywhere in the terminal focuses the prompt (links still work) */
        term.addEventListener('click', e => { if (e.target.tagName !== 'A') input.focus(); });
      })();

      /* ═══════ AMBIENT MOTION — blueprint dust + paper-plane flybys ═══════ */
      (function ambient() {
        if (reduceMotion) return;
        const layer = document.createElement('div');
        layer.id = 'ambient';
        layer.setAttribute('aria-hidden', 'true');
        document.body.appendChild(layer);
        const small = () => window.matchMedia('(max-width: 640px)').matches;

        /* ── drifting engineering dust (canvas, GPU-cheap single rAF) ── */
        const cv = document.createElement('canvas');
        cv.className = 'ambient-canvas';
        layer.appendChild(cv);
        const ctx = cv.getContext('2d');
        let W = 0, H = 0, parts = [], raf = null, running = false;
        const rnd = (a, b) => a + Math.random() * (b - a);

        /* keep the dust tinted to the live theme accent */
        let accent = '232,73,15';
        function readAccent() {
          const hex = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim().replace('#', '');
          if (hex.length >= 6) accent = parseInt(hex.slice(0, 2), 16) + ',' + parseInt(hex.slice(2, 4), 16) + ',' + parseInt(hex.slice(4, 6), 16);
        }
        readAccent();
        new MutationObserver(readAccent).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
        function seed() {
          return {
            x: Math.random() * W, y: Math.random() * H, r: rnd(0.6, 2),
            vx: rnd(-0.12, 0.12), vy: rnd(-0.22, -0.05), a: rnd(0.04, 0.16)
          };
        }
        function resize() {
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          W = window.innerWidth; H = window.innerHeight;
          cv.width = W * dpr; cv.height = H * dpr;
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          const n = small() ? 0 : Math.round(Math.min(46, W * H / 34000));
          parts = Array.from({ length: n }, seed);
        }
        function tick() {
          if (!running) return;
          ctx.clearRect(0, 0, W, H);
          for (const p of parts) {
            p.x += p.vx; p.y += p.vy;
            if (p.y < -6) { p.y = H + 6; p.x = Math.random() * W; }
            if (p.x < -6) p.x = W + 6; else if (p.x > W + 6) p.x = -6;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, 6.283);
            ctx.fillStyle = 'rgba(' + accent + ',' + p.a + ')';
            ctx.fill();
          }
          raf = requestAnimationFrame(tick);
        }
        const start = () => { if (!running) { running = true; tick(); } };
        const stop = () => { running = false; if (raf) cancelAnimationFrame(raf); };

        /* ── paper-plane flyby (Web Animations API — native framer-style tween) ── */
        const PLANE =
          '<svg viewBox="-44 -6 92 32">' +
          '<path class="pl-trail" d="M4,12 H-40"/>' +
          '<path class="pl-wing" d="M46,12 L4,3 L18,12 Z"/>' +
          '<path class="pl-wing" d="M46,12 L4,21 L18,12 Z" fill-opacity="0.12"/>' +
          '<path class="pl-fold" d="M46,12 L18,12"/>' +
          '</svg>';
        function flyPlane() {
          if (document.hidden) return;
          const el = document.createElement('div');
          el.className = 'plane';
          el.innerHTML = PLANE;
          el.style.width = rnd(26, 42) + 'px';
          layer.appendChild(el);

          const dir = Math.random() < 0.5 ? 1 : -1;                 // 1 = left→right
          const flip = dir;                                          // face travel direction
          const y0 = window.innerHeight * rnd(0.12, 0.62);
          const drift = window.innerHeight * rnd(-0.02, 0.12);
          const fromX = dir === 1 ? -90 : window.innerWidth + 90;
          const toX = dir === 1 ? window.innerWidth + 90 : -90;
          const midX = (fromX + toX) / 2;
          const T = t => 'translate(' + t.x + 'px,' + t.y + 'px) scaleX(' + flip + ') rotate(' + t.r + 'deg)';

          el.animate([
            { transform: T({ x: fromX, y: y0, r: 0 }), opacity: 0 },
            { opacity: 0.5, offset: 0.09 },
            { transform: T({ x: midX, y: y0 - 42, r: -6 * flip }), opacity: 0.5, offset: 0.5 },
            { opacity: 0.5, offset: 0.9 },
            { transform: T({ x: toX, y: y0 + drift, r: 0 }), opacity: 0 },
          ], { duration: rnd(9000, 14000), easing: 'cubic-bezier(.37,.01,.4,1)' })
            .onfinish = () => el.remove();
        }
        (function schedule() {
          setTimeout(() => { flyPlane(); schedule(); }, rnd(15000, 30000));
        })();

        window.addEventListener('resize', resize, { passive: true });
        document.addEventListener('visibilitychange', () => { document.hidden ? stop() : start(); });
        resize();
        start();
        setTimeout(flyPlane, 3500);   // an early flyby so the effect is discoverable
      })();

      /* ─── toast ─── */
      let toastTimer;
      function toast(msg) {
        const t = document.getElementById('toast');
        t.textContent = msg;
        t.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
      }

    
}
