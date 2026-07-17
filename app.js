/* ============================================================
   ILMERA — neural canvas + interactions
   ============================================================ */
(function () {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* -------- NAV scroll state -------- */
  const nav = document.querySelector('.nav');
  const onScroll = () => {
    if (window.scrollY > 24) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* -------- mobile menu -------- */
  const toggle = document.querySelector('.nav-toggle');
  if (toggle) {
    toggle.addEventListener('click', () => nav.classList.toggle('open'));
    document.querySelectorAll('.mobile-menu a').forEach(a =>
      a.addEventListener('click', () => nav.classList.remove('open')));
  }

  /* -------- cookie banner -------- */
  const cookie = document.getElementById('cookie-banner');
  if (cookie) {
    let choice = null;
    try { choice = localStorage.getItem('ilmera-cookie'); } catch (e) {}
    if (!choice) cookie.hidden = false;
    cookie.addEventListener('click', (e) => {
      const a = e.target.closest('[data-cookie-action]');
      if (!a) return;
      try { localStorage.setItem('ilmera-cookie', a.getAttribute('data-cookie-action')); } catch (e) {}
      cookie.hidden = true;
    });
  }

  /* -------- reveal on scroll -------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  /* -------- magnetic buttons -------- */
  if (!reduce && matchMedia('(pointer:fine)').matches) {
    document.querySelectorAll('.btn').forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        btn.style.transform = `translate(${x * 0.12}px, ${y * 0.2}px)`;
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });
  }

  /* -------- CTA icons : calendrier (réservation) + checklist -------- */
  const CAL_SVG = '<svg class="cta-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>';
  const LIST_SVG = '<svg class="cta-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="m9 14 2 2 4-4"/></svg>';
  document.querySelectorAll('a.btn[data-booking], button.btn[data-booking]').forEach(b => {
    if (!b.querySelector('.cta-ico')) b.insertAdjacentHTML('afterbegin', CAL_SVG);
  });
  document.querySelectorAll('a.btn[href*="checklist"]').forEach(b => {
    if (!b.querySelector('.cta-ico')) b.insertAdjacentHTML('afterbegin', LIST_SVG);
  });

  /* -------- legal modal (mentions légales / confidentialité) -------- */
  const legalTriggers = document.querySelectorAll('[data-legal]');
  if (legalTriggers.length) {
    const LEGAL = {
      privacy: {
        title: 'Politique de confidentialité',
        html: `<p>Cette page décrit comment ILMERA collecte et utilise vos données lorsque vous demandez la checklist ou réservez un entretien-conseil.</p>
<h4>Responsable de traitement</h4>
<p>ILMERA, représentée par Safae Chguar.<br>SIRET 83854313000010 · Contact : <a href="mailto:bonjour@ilmera.fr">bonjour@ilmera.fr</a></p>
<h4>Données collectées</h4>
<ul><li>Prénom, si vous choisissez de le renseigner</li><li>Email professionnel</li><li>Données de prise de rendez-vous (via notre outil d'agenda Calendly)</li><li>Choix de consentement produit et marketing</li><li>Date et heure de soumission</li></ul>
<h4>Finalités et bases légales</h4>
<ul><li>Envoi de la checklist demandée : consentement explicite</li><li>Organisation de l'entretien-conseil : exécution de votre demande</li><li>Envoi de contenus marketing : consentement explicite séparé et facultatif</li><li>Mesure d'audience : uniquement après acceptation du bandeau cookies</li></ul>
<h4>Durée de conservation</h4>
<p>Les données liées à la relation sont conservées le temps nécessaire au suivi et à la preuve du consentement. Les données marketing sont conservées jusqu'au retrait du consentement, ou à défaut de contact actif pendant 3 ans.</p>
<h4>Destinataires</h4>
<p>Les données sont destinées à ILMERA, à Brevo (inscriptions et emails), à Calendly (prise de rendez-vous) et à Vercel (hébergement technique du site).</p>
<h4>Vos droits</h4>
<p>Vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation, d'opposition et de retrait de votre consentement à tout moment. Pour les exercer, écrivez à <a href="mailto:bonjour@ilmera.fr">bonjour@ilmera.fr</a>. Vous pouvez aussi introduire une réclamation auprès de la CNIL.</p>
<h4>Cookies</h4>
<p>Aucun cookie marketing ou de mesure d'audience n'est déposé avant consentement. Le bandeau mémorise uniquement votre choix, localement.</p>`
      },
      terms: {
        title: 'Mentions légales',
        html: `<p>Informations relatives à l'éditeur et à l'hébergeur du site ILMERA.</p>
<h4>Éditeur du site</h4>
<p>ILMERA — représentée par Safae Chguar.<br>SIRET 83854313000010<br>Email : <a href="mailto:bonjour@ilmera.fr">bonjour@ilmera.fr</a></p>
<h4>Directrice de la publication</h4>
<p>Safae Chguar.</p>
<h4>Hébergement</h4>
<p>Ce site est hébergé par Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis — <a href="https://vercel.com" target="_blank" rel="noopener">vercel.com</a>.</p>
<h4>Propriété intellectuelle</h4>
<p>L'ensemble des contenus présents sur ce site, sauf mention contraire, est la propriété exclusive d'ILMERA. Toute reproduction totale ou partielle sans autorisation préalable est interdite.</p>
<h4>Crédits</h4>
<p>Typographies : Fraunces, Hanken Grotesk et JetBrains Mono.</p>`
      }
    };

    const modal = document.createElement('div');
    modal.className = 'legal-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.innerHTML = '<div class="legal-dialog" role="document">'
      + '<button class="legal-close" type="button" aria-label="Fermer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>'
      + '<div class="legal-content"></div>'
      + '<div class="legal-foot">Mise à jour : avril 2026 · ILMERA — L\'IA sans approximation.</div>'
      + '</div>';
    document.body.appendChild(modal);
    const content = modal.querySelector('.legal-content');
    let lastFocus = null;

    const openLegal = (key) => {
      const data = LEGAL[key];
      if (!data) return;
      content.innerHTML = '<h3>' + data.title + '</h3>' + data.html;
      lastFocus = document.activeElement;
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
      modal.querySelector('.legal-close').focus();
    };
    const closeLegal = () => {
      modal.classList.remove('open');
      document.body.style.overflow = '';
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    };

    legalTriggers.forEach(t => t.addEventListener('click', (e) => {
      e.preventDefault();
      openLegal(t.getAttribute('data-legal'));
    }));
    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.closest('.legal-close')) closeLegal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) closeLegal();
    });
  }

  /* -------- checklist capture forms → Brevo (/api/brevo-subscribe) -------- */
  const FORM_ENDPOINT = '/api/brevo-subscribe';
  const setFeedback = (form, msg, isError) => {
    const fb = form.querySelector('.form-feedback');
    if (!fb) return;
    fb.textContent = msg || '';
    fb.classList.toggle('is-error', !!isError);
  };
  const validateCapture = (form) => {
    const email = form.elements.email;
    const consent = form.elements.consentProduct;
    email.setAttribute('aria-invalid', 'false');
    if (!email.value.trim()) { email.setAttribute('aria-invalid', 'true'); email.focus(); return 'Veuillez renseigner votre email professionnel.'; }
    if (!email.validity.valid) { email.setAttribute('aria-invalid', 'true'); email.focus(); return 'Veuillez saisir une adresse email valide.'; }
    if (!consent.checked) { consent.focus(); return "Le consentement pour l'envoi de la checklist est obligatoire."; }
    return '';
  };
  const submitCapture = async (form) => {
    const err = validateCapture(form);
    if (err) { setFeedback(form, err, true); return; }
    const btn = form.querySelector('button[type="submit"]');
    const label = btn.textContent;
    const fd = new FormData(form);
    const payload = {
      firstName: `${fd.get('firstName') || ''}`.trim(),
      email: `${fd.get('email') || ''}`.trim(),
      consentProduct: fd.get('consentProduct') === 'on',
      consentMarketing: fd.get('consentMarketing') === 'on',
      context: form.dataset.formContext || 'unknown',
      pageUrl: window.location.href
    };
    btn.disabled = true; btn.textContent = 'Envoi en cours…'; setFeedback(form, '');
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error('submit_failed');
      const params = new URLSearchParams({ firstName: payload.firstName, marketing: payload.consentMarketing ? 'yes' : 'no' });
      window.location.href = `/merci.html?${params.toString()}`;
    } catch (e) {
      setFeedback(form, "L'envoi n'a pas abouti. Vérifiez votre connexion et réessayez.", true);
      btn.disabled = false; btn.textContent = label;
    }
  };
  document.querySelectorAll('.capture-form').forEach(form => {
    form.addEventListener('submit', (e) => { e.preventDefault(); submitCapture(form); });
  });

  /* -------- page merci : message personnalisé -------- */
  const thanks = document.querySelector('[data-thank-you]');
  if (thanks) {
    const params = new URLSearchParams(window.location.search);
    const firstName = (params.get('firstName') || '').trim();
    const marketing = params.get('marketing');
    const greeting = document.getElementById('thank-you-greeting');
    const followUp = document.getElementById('thank-you-follow-up');
    if (greeting && firstName) greeting.textContent = `${firstName}, merci. Vérifiez votre boîte mail dans les 2 minutes.`;
    if (followUp) followUp.textContent = marketing === 'yes'
      ? "Vous recevrez aussi mes prochains contenus sur l'IA pour dirigeants de PME. Le lien de désinscription est présent dans chaque email."
      : "Vous ne recevrez aucune communication marketing tant que vous ne l'aurez pas demandée.";
  }

  /* ============================================================
     NEURAL CANVAS — warm synapse field
     drifting nodes, proximity links, occasional firing pulses
     ============================================================ */
  const canvas = document.getElementById('neural');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const COL = {
    node: '126,43,34',     // clay
    node2: '130,114,86',   // warm ink-3
    line: '34,28,20',      // ink
  };

  let W, H, DPR, nodes = [], pulses = [], raf = null, mouse = { x: -9999, y: -9999 };

  function size() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    const r = canvas.getBoundingClientRect();
    W = r.width; H = r.height;
    canvas.width = W * DPR; canvas.height = H * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    build();
  }

  function build() {
    const density = Math.min(130, Math.max(54, Math.floor((W * H) / 11000)));
    nodes = [];
    for (let i = 0; i < density; i++) {
      const big = Math.random() < 0.16;
      nodes.push({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        r: big ? 2.6 + Math.random() * 1.8 : 1 + Math.random() * 1.2,
        big,
        ph: Math.random() * Math.PI * 2,
      });
    }
  }

  const LINK = 165;       // link distance
  const LINK2 = LINK * LINK;

  function fire() {
    if (nodes.length < 2) return;
    // pick a node, send a pulse to a nearby connected node
    const a = nodes[Math.floor(Math.random() * nodes.length)];
    let best = null, bd = LINK2;
    for (const b of nodes) {
      if (b === a) continue;
      const d = (a.x - b.x) ** 2 + (a.y - b.y) ** 2;
      if (d < bd && d > 100) { bd = d; best = b; }
    }
    if (best) pulses.push({ a, b: best, t: 0, sp: 0.012 + Math.random() * 0.012 });
  }

  let last = 0, fireAcc = 0;
  function frame(ts) {
    const dt = Math.min(40, ts - last); last = ts;
    ctx.clearRect(0, 0, W, H);

    // move
    for (const n of nodes) {
      n.x += n.vx; n.y += n.vy; n.ph += 0.01;
      if (n.x < -20) n.x = W + 20; if (n.x > W + 20) n.x = -20;
      if (n.y < -20) n.y = H + 20; if (n.y > H + 20) n.y = -20;
      // gentle mouse repel
      const mdx = n.x - mouse.x, mdy = n.y - mouse.y;
      const md = mdx * mdx + mdy * mdy;
      if (md < 14000) {
        const f = (14000 - md) / 14000 * 0.6;
        n.x += (mdx) * 0.0006 * f * 60;
        n.y += (mdy) * 0.0006 * f * 60;
      }
    }

    // links
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < LINK2) {
          const o = (1 - d2 / LINK2) * 0.26;
          ctx.strokeStyle = `rgba(${COL.line},${o})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    // nodes
    for (const n of nodes) {
      const tw = 0.5 + 0.5 * Math.sin(n.ph);
      if (n.big) {
        const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r * 6);
        g.addColorStop(0, `rgba(${COL.node},${0.16 + tw * 0.12})`);
        g.addColorStop(1, 'rgba(126,43,34,0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r * 6, 0, 7); ctx.fill();
      }
      ctx.fillStyle = n.big
        ? `rgba(${COL.node},${0.7 + tw * 0.3})`
        : `rgba(${COL.node2},${0.55 + tw * 0.3})`;
      ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, 7); ctx.fill();
    }

    // pulses (firing synapses)
    fireAcc += dt;
    if (fireAcc > 900) { fireAcc = 0; if (Math.random() < 0.85) fire(); }
    for (let i = pulses.length - 1; i >= 0; i--) {
      const p = pulses[i];
      p.t += p.sp;
      if (p.t >= 1) { pulses.splice(i, 1); continue; }
      const x = p.a.x + (p.b.x - p.a.x) * p.t;
      const y = p.a.y + (p.b.y - p.a.y) * p.t;
      // trail
      ctx.strokeStyle = `rgba(${COL.node},${0.5 * (1 - Math.abs(p.t - 0.5) * 2)})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(p.a.x + (p.b.x - p.a.x) * Math.max(0, p.t - 0.12),
                 p.a.y + (p.b.y - p.a.y) * Math.max(0, p.t - 0.12));
      ctx.lineTo(x, y); ctx.stroke();
      // head
      const g = ctx.createRadialGradient(x, y, 0, x, y, 5);
      g.addColorStop(0, 'rgba(181,89,74,0.95)');
      g.addColorStop(1, 'rgba(181,89,74,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, 5, 0, 7); ctx.fill();
    }

    raf = requestAnimationFrame(frame);
  }

  function start() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  function stop() { if (raf) { cancelAnimationFrame(raf); raf = null; } }

  size();
  window.addEventListener('resize', size);
  const hero = document.querySelector('.hero');
  hero.addEventListener('mousemove', (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
  });
  hero.addEventListener('mouseleave', () => { mouse.x = -9999; mouse.y = -9999; });

  if (reduce) {
    // draw a single static frame
    frame(0); stop();
  } else {
    start();
    // pause when hero off-screen
    const heroIo = new IntersectionObserver((es) => {
      es.forEach(e => e.isIntersecting ? start() : stop());
    }, { threshold: 0 });
    heroIo.observe(hero);
  }
})();
