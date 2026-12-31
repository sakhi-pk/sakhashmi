/* SAKHASHMI site script: mobile menu + join form. */
{
  /* ---- Settings you can change ---------------------------------------------
     LEADS_ENDPOINT: the /exec URL of your Lead Register Apps Script web app.
       When it's set, every form entry lands as a row in your Lead Register sheet.
     GOOGLE_FORM_URL: optional stopgap. If LEADS_ENDPOINT is empty and this is set,
       the thank-you screen also links to your Google Form.
     With both empty, the form still works: it opens WhatsApp with the details filled in. */
  const CONFIG = {
    LEADS_ENDPOINT: '',
    GOOGLE_FORM_URL: ''
  };

  const menu = document.querySelector('.menu');
  const nav = document.getElementById('nav');
  if (menu && nav) {
    menu.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(open));
    });
  }

  const form = document.getElementById('join-form');
  if (form) {
    const $ = id => document.getElementById(id);
    const params = new URLSearchParams(location.search);
    const source = (params.get('src') || document.referrer.replace(/^https?:\/\/([^/]+).*$/, '$1') || 'direct').slice(0, 40);
    const wa = (window.SAK_SITE && window.SAK_SITE.whatsapp) || '923132246946';

    const TEXT = {
      run:     { label: 'Your goal for the 90 days', title: 'Your application is in', done: 'One last step. Send me the ready message on WhatsApp, and I\'ll reply with the payment details.', intro: 'I applied for the Q1 2027 90-Day Run.', ask: 'Please send me the payment details.', field: 'My goal' },
      partner: { label: 'What would you bring to a venture?', title: 'Thanks for reaching out', done: 'Send me the ready message on WhatsApp, and we\'ll find a time to talk.', intro: 'I\'d like to talk about partnering in the 50 Ventures Initiative.', ask: 'When can we talk?', field: 'What I bring' },
      learn:   { label: 'What do you want to learn?', title: 'Thanks for reaching out', done: 'Send me the ready message on WhatsApp, and I\'ll suggest where to start.', intro: 'I want to learn a skill or join a class.', ask: 'Where should I start?', field: 'What I want to learn' },
      project: { label: 'What do you need built?', title: 'Thanks for reaching out', done: 'Send me the ready message on WhatsApp, and we\'ll talk about your project.', intro: 'I need a software or AI project built.', ask: 'Can we discuss it?', field: 'Project' },
      hello:   { label: 'Your message', title: 'Thanks for saying hello', done: 'Send me the ready message on WhatsApp.', intro: 'I found your website.', ask: '', field: 'Message' }
    };

    const want = params.get('interest');
    if (want && TEXT[want] && $('i-' + want)) $('i-' + want).checked = true;
    const interest = () => (form.querySelector('input[name=interest]:checked') || {}).value || 'hello';
    const relabel = () => { $('msg-label').textContent = TEXT[interest()].label; };
    form.addEventListener('change', e => { if (e.target.name === 'interest') relabel(); });
    relabel();

    const clean = s => String(s || '').trim();
    const digits = s => clean(s).replace(/[^\d]/g, '');

    form.addEventListener('submit', async e => {
      e.preventDefault();
      const err = $('form-err');
      err.textContent = '';
      const d = {
        kind: interest(),
        name: clean($('f-name').value),
        whatsapp: clean($('f-whatsapp').value),
        email: clean($('f-email').value),
        linkedin: clean($('f-linkedin').value),
        message: clean($('f-message').value),
        website: clean($('f-website').value),
        source: source,
        page: location.pathname
      };
      if (d.name.length < 2) { err.textContent = 'Please add your name.'; $('f-name').focus(); return; }
      if (digits(d.whatsapp).length < 10) { err.textContent = 'Please add your WhatsApp number with country code.'; $('f-whatsapp').focus(); return; }
      if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) { err.textContent = 'That email doesn\'t look right. You can leave it empty.'; $('f-email').focus(); return; }
      if (d.linkedin && !/^https:\/\/(www\.)?linkedin\.com\/(in|company)\/[^\s]+$/i.test(d.linkedin)) { err.textContent = 'Please paste your full LinkedIn link, or leave it empty.'; $('f-linkedin').focus(); return; }

      const btn = $('f-submit');
      btn.disabled = true; btn.textContent = 'Sending…';
      let saved = false;
      if (CONFIG.LEADS_ENDPOINT && !d.website) {
        try {
          const res = await fetch(CONFIG.LEADS_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(d) });
          const out = await res.json().catch(() => ({}));
          saved = !!out.ok;
        } catch (x) { saved = false; }
      }

      const t = TEXT[d.kind];
      const lines = ['Assalam o Alaikum SAK, ' + t.intro, 'Name: ' + d.name];
      if (d.message) lines.push(t.field + ': ' + d.message);
      if (d.linkedin) lines.push('LinkedIn: ' + d.linkedin);
      if (d.email) lines.push('Email: ' + d.email);
      if (t.ask) lines.push(t.ask);
      $('done-wa').href = 'https://wa.me/' + wa + '?text=' + encodeURIComponent(lines.join('\n'));
      $('done-title').textContent = t.title;
      $('done-text').textContent = t.done;
      if (!CONFIG.LEADS_ENDPOINT && CONFIG.GOOGLE_FORM_URL && !$('done-gf')) {
        const p = document.createElement('p');
        const a = document.createElement('a');
        a.id = 'done-gf'; a.className = 'btn'; a.href = CONFIG.GOOGLE_FORM_URL; a.textContent = 'Also fill the short Google Form';
        p.appendChild(a); $('done-wa').parentNode.after(p);
      }
      form.dataset.saved = String(saved);
      form.reset(); relabel();
      btn.disabled = false; btn.textContent = 'Send';
      form.hidden = true;
      const done = $('form-done');
      done.hidden = false; done.focus();
    });
  }
}

// 2026 recap: auto-sliding, pausable
(function () {
  var track = document.querySelector('.recap-track');
  if (!track) return;
  var play = document.querySelector('[data-recap="play"]');
  var playing = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var holding = false;
  function step(dir) {
    var card = track.children[0].getBoundingClientRect().width + 18;
    var max = track.scrollWidth - track.clientWidth;
    var to = track.scrollLeft + dir * card;
    if (dir > 0 && track.scrollLeft >= max - 4) to = 0;
    if (dir < 0 && track.scrollLeft <= 4) to = max;
    track.scrollTo({ left: to, behavior: 'smooth' });
  }
  function label() { play.textContent = playing ? 'Pause' : 'Play'; }
  play.addEventListener('click', function () { playing = !playing; label(); });
  document.querySelector('[data-recap="prev"]').addEventListener('click', function () { step(-1); });
  document.querySelector('[data-recap="next"]').addEventListener('click', function () { step(1); });
  ['mouseenter', 'touchstart', 'focus'].forEach(function (e) { track.addEventListener(e, function () { holding = true; }, { passive: true }); });
  ['mouseleave', 'touchend', 'blur'].forEach(function (e) { track.addEventListener(e, function () { holding = false; }, { passive: true }); });
  label();
  setInterval(function () { if (playing && !holding && !document.hidden) step(1); }, 3500);
})();
