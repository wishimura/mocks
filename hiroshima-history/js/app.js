/* 広島旅行・歴史ガイド */
(function () {
  'use strict';

  /* ---------- アイコン（Lucide風・線画） ---------- */
  const ICONS = {
    torii: '<path d="M3 5c3 1 15 1 18 0"/><path d="M4 8h16"/><path d="M7 6v15M17 6v15"/><path d="M12 8v3"/><path d="M5 21h4M15 21h4"/>',
    momiji: '<path d="M12 21v-6" /><path d="M12 15 6.5 17l1-3-4-2 3-1-2-4 4 1.5L9 4l3 3 3-3 .5 4.5 4-1.5-2 4 3 1-4 2 1 3z" fill="currentColor" fill-opacity=".9"/>',
    stamp: '<path d="M5 22h14"/><path d="M19.27 13.73A2.5 2.5 0 0 0 17.5 13h-11A2.5 2.5 0 0 0 4 15.5V17a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-1.5c0-.66-.26-1.3-.73-1.77Z"/><path d="M14 13V8.5C14 7 15 7 15 5a3 3 0 0 0-6 0c0 2 1 2 1 3.5V13"/>',
    down: '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
    up: '<path d="M12 19V5"/><path d="m5 12 7-7 7 7"/>',
    wave: '<path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>',
    mountain: '<path d="m8 3 4 8 5-5 5 15H2L8 3z"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    ship: '<path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76"/><path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"/><path d="M12 10v4"/><path d="M12 2v3"/>',
    swap: '<path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/>',
    note: '<path d="M15.5 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V8.5L15.5 3Z"/><path d="M15 3v6h6"/>',
    arrows: '<path d="M3 21 21 3"/><path d="M15 3h6v6"/><path d="M3 15l6 6"/><path d="M7 21 3 21 3 17"/><path d="M12 21 21 12"/><path d="M16 12h5v5"/>',
    castle: '<path d="M22 20v-9H2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2Z"/><path d="M18 11V4H6v7"/><path d="M15 22v-4a3 3 0 0 0-3-3a3 3 0 0 0-3 3v4"/><path d="M22 11V9"/><path d="M2 11V9"/><path d="M6 4V2"/><path d="M18 4V2"/><path d="M10 4V2"/><path d="M14 4V2"/>',
    anchor: '<path d="M12 22V8"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/><circle cx="12" cy="5" r="3"/>',
    flower: '<circle cx="12" cy="12" r="3"/><path d="M12 9a3 3 0 1 1 0-6 3 3 0 0 1 0 6M15 12a3 3 0 1 1 6 0 3 3 0 0 1-6 0M12 15a3 3 0 1 1 0 6 3 3 0 0 1 0-6M9 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0"/>',
    building: '<rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13"/><path d="M3 6h.01M3 12h.01M3 18h.01"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'
  };
  const svg = (name) =>
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  document.querySelectorAll('[data-icon]').forEach((el) => { el.innerHTML = svg(el.dataset.icon); });

  /* ---------- 章データ（スタンプ用） ---------- */
  const CHAPTERS = [
    { id: 'ch1', short: '海と山', color: '#3f8fb8', icon: 'wave' },
    { id: 'ch2', short: 'たたら', color: '#d8732a', icon: 'flame' },
    { id: 'ch3', short: '交易', color: '#c4932a', icon: 'ship' },
    { id: 'ch4', short: '厳島', color: '#e2553a', icon: 'torii' },
    { id: 'ch5', short: '毛利', color: '#4f9668', icon: 'arrows' },
    { id: 'ch6', short: '広島城', color: '#4a68a8', icon: 'castle' },
    { id: 'ch7', short: '近代', color: '#5d6c84', icon: 'anchor' },
    { id: 'ch8', short: '原爆', color: '#8a86a6', icon: 'flower' }
  ];

  function stampSVG(ch, idx) {
    const c = ch.color;
    return '<svg viewBox="0 0 100 100" aria-hidden="true" style="transform:rotate(-12deg)">' +
      '<circle cx="50" cy="50" r="46" fill="' + c + '" fill-opacity=".1" stroke="' + c + '" stroke-width="4"/>' +
      '<circle cx="50" cy="50" r="38" fill="none" stroke="' + c + '" stroke-width="1.5" stroke-dasharray="3 3"/>' +
      '<g transform="translate(34 20) scale(1.35)" fill="none" stroke="' + c + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + ICONS[ch.icon] + '</g>' +
      '<text x="50" y="74" text-anchor="middle" font-size="15" font-weight="900" fill="' + c + '" font-family="Zen Maru Gothic, sans-serif">第' + (idx + 1) + '章</text>' +
      '</svg>';
  }

  /* ---------- 保存（使えない環境でも動くように） ---------- */
  const KEY = 'hiroshimaGuide.stamps';
  function load() {
    try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; }
  }
  function save(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) { /* noop */ }
  }
  let stamps = load();

  const $ = (s) => document.querySelector(s);
  const toastEl = $('#toast');
  let toastTimer;
  function toast(html) {
    toastEl.innerHTML = html;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  function renderStamps() {
    $('#stampNum').textContent = stamps.length;
    $('#stampBadge').textContent = stamps.length;
    document.querySelectorAll('[data-stamp-mark]').forEach((el) => {
      const i = CHAPTERS.findIndex((c) => c.id === el.dataset.stampMark);
      const on = stamps.includes(el.dataset.stampMark);
      if (on && !el.innerHTML) el.innerHTML = stampSVG(CHAPTERS[i], i);
      el.classList.toggle('on', on);
    });
    $('#stampGrid').innerHTML = CHAPTERS.map((ch, i) => {
      const on = stamps.includes(ch.id);
      return '<a class="stamp-cell' + (on ? ' on' : '') + '" href="#' + ch.id + '" data-close>' +
        (on ? stampSVG(ch, i) : String(i + 1).padStart(2, '0')) + '<span>' + ch.short + '</span></a>';
    }).join('');
    const n = stamps.length;
    $('#stampMsg').textContent = n === 8 ? 'ぜんぶ集まりました！ おつかれさまでした' : n ? 'あと ' + (8 - n) + ' こ' : 'まだスタンプはありません';
  }

  function addStamp(id) {
    if (stamps.includes(id)) return;
    stamps.push(id);
    save(stamps);
    renderStamps();
    const i = CHAPTERS.findIndex((c) => c.id === id);
    toast(stampSVG(CHAPTERS[i], i) + '<span>第' + (i + 1) + '章のスタンプをゲット！</span>');
  }

  /* 章の最後まで読んだらスタンプ */
  const doneIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const el = e.target;
      clearTimeout(el._t);
      // 目次ジャンプで通り過ぎただけの章は数えない（少しとどまったらスタンプ）
      if (e.isIntersecting) el._t = setTimeout(() => addStamp(el.dataset.done), 700);
    });
  }, { rootMargin: '0px 0px -15% 0px' });
  document.querySelectorAll('[data-done]').forEach((el) => doneIO.observe(el));

  $('#stampReset').addEventListener('click', () => {
    if (!confirm('スタンプをリセットしますか？')) return;
    stamps = []; save(stamps);
    document.querySelectorAll('[data-stamp-mark]').forEach((el) => { el.innerHTML = ''; });
    renderStamps();
  });

  /* ---------- シート・ライトボックス ---------- */
  function open(id) { const el = document.getElementById(id); el.hidden = false; document.body.style.overflow = 'hidden'; }
  function close(el) { el.hidden = true; document.body.style.overflow = ''; }
  document.querySelectorAll('[data-open]').forEach((b) => b.addEventListener('click', () => { renderStamps(); open(b.dataset.open); }));
  document.addEventListener('click', (e) => {
    const c = e.target.closest('[data-close]');
    if (c) { const box = c.closest('.sheet, .lightbox'); if (box) close(box); }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') document.querySelectorAll('.sheet:not([hidden]), .lightbox:not([hidden])').forEach(close);
  });

  const lb = $('#lightbox');
  document.querySelectorAll('[data-zoom]').forEach((fig) => {
    fig.addEventListener('click', () => {
      const img = fig.querySelector('img');
      lb.querySelector('img').src = img.src;
      lb.querySelector('img').alt = img.alt;
      lb.querySelector('figcaption').textContent = (fig.querySelector('figcaption') || {}).textContent || '';
      open('lightbox');
    });
  });
  lb.addEventListener('click', () => close(lb));

  /* ---------- 炉の図解ステップ ---------- */
  const stage = document.querySelector('.furnace-stage');
  const fsteps = document.querySelectorAll('[data-fstep]');
  let fTimer;
  function setStep(n) {
    stage.dataset.step = n;
    fsteps.forEach((b) => b.classList.toggle('is-on', b.dataset.fstep === String(n)));
  }
  fsteps.forEach((b) => b.addEventListener('click', () => { clearInterval(fTimer); setStep(+b.dataset.fstep); }));
  // 画面に入ったら自動で 1→4 を再生（タップしたら止まる）
  const fIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      clearInterval(fTimer);
      if (e.isIntersecting) {
        fTimer = setInterval(() => setStep((+stage.dataset.step % 4) + 1), 3200);
      }
    });
  }, { threshold: .5 });
  fIO.observe(stage);

  /* ---------- スクロール：進捗バー・ヘッダー・現在の章 ---------- */
  const bar = $('#progressBar');
  const topbar = $('#topbar');
  function onScroll() {
    const h = document.documentElement;
    const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
    bar.style.width = (p * 100).toFixed(2) + '%';
    topbar.classList.toggle('scrolled', h.scrollTop > 10);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const navLinks = document.querySelectorAll('[data-nav]');
  const chIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      navLinks.forEach((a) => a.classList.toggle('is-active', a.dataset.nav === e.target.id));
      // ヘッダーの章リンクだけを横にずらす（scrollIntoView はページのスクロールを止めてしまうので使わない）
      const nav = document.querySelector('.topnav');
      const active = nav && nav.querySelector('a.is-active');
      if (active && nav.scrollWidth > nav.clientWidth) {
        nav.scrollLeft = active.offsetLeft - (nav.clientWidth - active.offsetWidth) / 2;
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('[data-chapter]').forEach((s) => chIO.observe(s));

  /* ---------- ふわっと出現 ---------- */
  const targets = document.querySelectorAll('.ch-head, .topic, .toc-card, .about-card, .tl li');
  targets.forEach((el) => el.classList.add('reveal'));
  const rIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); rIO.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  targets.forEach((el) => rIO.observe(el));

  renderStamps();
})();
