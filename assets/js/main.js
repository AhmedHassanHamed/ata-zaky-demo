/* ============ مستر عطا زكي شحتو — حركة وتفاعل ============ */
(function () {
  'use strict';
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  document.body.appendChild(bar);

  const hdr = $('.site-header');
  const onScroll = () => {
    const y = window.scrollY || 0;
    if (hdr) hdr.classList.toggle('is-stuck', y > 12);
    const h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (h > 0 ? Math.min(100, (y / h) * 100) : 0) + '%';
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const burger = $('#burger');
  const mnav = $('#mobileNav');
  if (burger && mnav) {
    const close = () => { mnav.classList.remove('is-open'); document.body.classList.remove('nav-open'); };
    burger.addEventListener('click', () => { mnav.classList.add('is-open'); document.body.classList.add('nav-open'); });
    $$('a, #mobileClose', mnav).forEach(el => el.addEventListener('click', close));
    mnav.addEventListener('click', e => { if (e.target === mnav) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  }

  const revealEls = $$('.reveal, .reveal-zoom');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { threshold: 0.14, rootMargin: '0px 0px -60px 0px' });
    revealEls.forEach(el => io.observe(el));
  } else { revealEls.forEach(el => el.classList.add('is-in')); }

  const counters = $$('[data-count]');
  const runCount = (el) => {
    const target = parseFloat(el.dataset.count);
    const dec = parseInt(el.dataset.dec || '0', 10);
    const t0 = performance.now();
    const step = (t) => {
      const p = Math.min(1, (t - t0) / 1600);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(dec);
      if (p < 1) requestAnimationFrame(step); else el.textContent = target.toFixed(dec);
    };
    requestAnimationFrame(step);
  };
  if (counters.length) {
    if (reduce) counters.forEach(el => el.textContent = parseFloat(el.dataset.count).toFixed(parseInt(el.dataset.dec || '0', 10)));
    else if ('IntersectionObserver' in window) {
      const io2 = new IntersectionObserver((es) => {
        es.forEach(en => { if (en.isIntersecting) { runCount(en.target); io2.unobserve(en.target); } });
      }, { threshold: 0.5 });
      counters.forEach(el => io2.observe(el));
    } else counters.forEach(runCount);
  }

  const tw = $('#tw');
  if (tw && !reduce) {
    const words = JSON.parse(tw.dataset.words || '[]');
    let wi = 0, ci = 0, deleting = false;
    const tick = () => {
      const w = words[wi] || '';
      ci += deleting ? -1 : 1;
      tw.textContent = w.slice(0, ci);
      let delay = deleting ? 55 : 105;
      if (!deleting && ci === w.length) { deleting = true; delay = 1700; }
      else if (deleting && ci === 0) { deleting = false; wi = (wi + 1) % words.length; delay = 380; }
      setTimeout(tick, delay);
    };
    setTimeout(tick, 700);
  } else if (tw) { tw.textContent = (JSON.parse(tw.dataset.words || '[]')[0]) || ''; }

  const visual = $('[data-parallax]');
  if (visual && !reduce && window.matchMedia('(hover:hover)').matches) {
    const layers = $$('[data-depth]', visual);
    visual.addEventListener('mousemove', (e) => {
      const r = visual.getBoundingClientRect();
      const cx = (e.clientX - r.left) / r.width - 0.5;
      const cy = (e.clientY - r.top) / r.height - 0.5;
      layers.forEach(l => {
        const d = parseFloat(l.dataset.depth || '10');
        l.style.transform = `translate3d(${(-cx * d).toFixed(2)}px, ${(-cy * d).toFixed(2)}px, 0)`;
      });
    });
    visual.addEventListener('mouseleave', () => { layers.forEach(l => { l.style.transform = ''; }); });
  }

  const glow = document.createElement('div');
  glow.className = 'cursor-glow';
  document.body.appendChild(glow);
  if (window.matchMedia('(hover:hover) and (pointer:fine)').matches && !reduce) {
    let gx = 0, gy = 0, tx = 0, ty = 0, raf = null;
    const loop = () => {
      gx += (tx - gx) * 0.12; gy += (ty - gy) * 0.12;
      glow.style.transform = `translate(${gx}px, ${gy}px) translate(-50%,-50%)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener('mousemove', (e) => {
      tx = e.clientX; ty = e.clientY;
      if (!glow.classList.contains('is-on')) { glow.classList.add('is-on'); raf = requestAnimationFrame(loop); }
    });
    window.addEventListener('mouseout', (e) => {
      if (!e.relatedTarget) { glow.classList.remove('is-on'); if (raf) cancelAnimationFrame(raf); raf = null; }
    });
  }

  if (!reduce && window.matchMedia('(hover:hover)').matches) {
    $$('[data-tilt]').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateY(${(px * 5).toFixed(2)}deg) rotateX(${(-py * 5).toFixed(2)}deg) translateY(-6px)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
  }

  const tlTrack = $('.tl__track');
  const tlFill = $('.tl__fill');
  if (tlTrack && tlFill) {
    const upd = () => {
      const max = tlTrack.scrollWidth - tlTrack.clientWidth;
      const p = max > 0 ? Math.abs(tlTrack.scrollLeft) / max : 0;
      tlFill.style.width = (8 + p * 92) + '%';
    };
    tlTrack.addEventListener('scroll', upd, { passive: true });
    upd();
  }

  const MAP = {
    alex:     { name:'الإسكندرية', kicker:'البحر المتوسط', desc:'أكبر ميناء مصري على البحر المتوسط، أسّسها الإسكندر الأكبر سنة 331 ق.م، وكانت عاصمة مصر في العصر البطلمي.', meta:[['الدور','ميناء وعاصمة قديمة'],['الموقع','الساحل الشمالي']] },
    cairo:    { name:'القاهرة', kicker:'رأس الدلتا', desc:'العاصمة، على رأس الدلتا عند بداية وادي النيل، وفيها يبدأ فرعا النهر في التوزع قبل البحر.', meta:[['الدور','العاصمة'],['الموقع','وادي النيل']] },
    portsaid: { name:'بورسعيد', kicker:'قناة السويس', desc:'على مدخل قناة السويس الشمالي، وهي البوابة المصرية للملاحة العالمية بين البحرين.', meta:[['الدور','مدخل القناة'],['الموقع','شمال شرق الدلتا']] },
    sinai:    { name:'سيناء', kicker:'بين خليجين', desc:'شبه جزيرة بين خليجي السويس والعقبة، وفيها أعلى قمم مصر: جبل سانت كاترين.', meta:[['الدور','شبه جزيرة'],['الموقع','شمال شرق مصر']] },
    hurghada: { name:'الغردقة', kicker:'البحر الأحمر', desc:'منتجعات البحر الأحمر وشعابه المرجانية، ومن أهم مقاصد السياحة في مصر.', meta:[['الدور','سياحة'],['الموقع','الساحل الشرقي']] },
    luxor:    { name:'الأقصر', kicker:'طيبة القديمة', desc:'موقع طيبة القديمة، وفيها معبد الكرنك ووادي الملوك.', meta:[['الدور','آثار'],['الموقع','صعيد مصر']] },
    aswan:    { name:'أسوان', kicker:'أقصى الجنوب', desc:'أقصى جنوب مصر، وفيها السد العالي ومعابد أبو سمبل القريبة.', meta:[['الدور','سد ومعابد'],['الموقع','الحدود الجنوبية']] },
    siwa:     { name:'واحة سيوة', kicker:'الصحراء الغربية', desc:'واحة في الصحراء الغربية قرب الحدود الليبية، من أشهر واحات مصر.', meta:[['الدور','واحة'],['الموقع','غرب مصر']] }
  };
  const mapPanel = $('#mapPanel');
  const hotspots = $$('.hotspot');
  if (mapPanel && hotspots.length) {
    const render = (key) => {
      const p = MAP[key]; if (!p) return;
      mapPanel.innerHTML =
        '<div class="map-panel__kicker">' + p.kicker + '</div>' +
        '<h3>' + p.name + '</h3>' +
        '<p>' + p.desc + '</p>' +
        '<div class="map-panel__meta">' + p.meta.map(m => '<div><strong>' + m[1] + '</strong>' + m[0] + '</div>').join('') + '</div>';
    };
    hotspots.forEach(h => {
      h.addEventListener('click', () => {
        hotspots.forEach(x => x.classList.remove('is-active'));
        h.classList.add('is-active');
        render(h.dataset.place);
      });
      h.addEventListener('mouseenter', () => render(h.dataset.place));
    });
    hotspots[0].classList.add('is-active');
    render(hotspots[0].dataset.place);
  }

  $$('.acc__item').forEach(item => {
    const btn = $('.acc__btn', item);
    const panel = $('.acc__panel', item);
    if (!btn || !panel) return;
    btn.setAttribute('aria-expanded', 'false');
    btn.addEventListener('click', () => {
      const open = item.classList.contains('is-open');
      $$('.acc__item', item.parentElement).forEach(o => {
        o.classList.remove('is-open');
        const p = $('.acc__panel', o); if (p) p.style.height = '0px';
        const b = $('.acc__btn', o); if (b) b.setAttribute('aria-expanded', 'false');
      });
      if (!open) {
        item.classList.add('is-open');
        panel.style.height = panel.scrollHeight + 'px';
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  window.showToast = (msg) => {
    let t = $('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; t.innerHTML = '<div class="toast__inner"></div>'; document.body.appendChild(t); }
    $('.toast__inner', t).textContent = msg;
    requestAnimationFrame(() => t.classList.add('is-on'));
    clearTimeout(t._h);
    t._h = setTimeout(() => t.classList.remove('is-on'), 3200);
  };

  $$('[data-demo]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const href = btn.getAttribute('href');
      if (href && href !== '#' && !btn.dataset.demoOnly) return;
      e.preventDefault();
      window.showToast(btn.dataset.demo || 'ده نموذج تجريبي — التسجيل الحقيقي مش مفعّل هنا');
    });
  });
})();
