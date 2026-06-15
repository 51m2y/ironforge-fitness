const trainers = [
  { id: 'chisomo', name: 'Chisomo Mwila', role: 'Head Coach & Founder', specialty: 'Strength & Athletic Performance', experience: '14 years', certs: ['NASM-CPT', 'Zambia Athletics Level 3', 'TRX Certified'], bio: 'Former national athletics coach. Built IronForge to give Lusaka the training environment he always wished existed.', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80', availability: ['Mon','Tue','Thu','Fri','Sat'], type: 'strength' },
  { id: 'natasha', name: 'Natasha Banda', role: 'Senior Trainer', specialty: 'Weight Loss & Body Transformation', experience: '8 years', certs: ['ACE-CPT', 'Precision Nutrition L1', 'Les Mills BODYPUMP'], bio: 'Helped over 200 members hit transformation goals. Known for high-energy sessions and no-excuses nutrition coaching.', image: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&w=800&q=80', availability: ['Mon','Wed','Thu','Fri','Sun'], type: 'weightloss' },
  { id: 'brian', name: 'Brian Phiri', role: 'Strength & Conditioning Coach', specialty: 'Powerlifting & Muscle Building', experience: '6 years', certs: ['CSCS', 'IPF Powerlifting Coach', 'Kettlebell Instructor'], bio: 'Competed nationally in powerlifting. Coaches everyone from beginners to competitive lifters.', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80', availability: ['Tue','Wed','Thu','Sat'], type: 'strength' },
  { id: 'grace', name: 'Grace Mutale', role: 'Yoga & Mobility Coach', specialty: 'Yoga, Mobility & Recovery', experience: '7 years', certs: ['RYT-200', 'Functional Range Conditioning', 'Pre/Postnatal Fitness'], bio: 'Brings balance to the forge. Specialises in recovery, injury prevention, and movement quality.', image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80', availability: ['Mon','Wed','Fri','Sun'], type: 'yoga' },
  { id: 'kelvin', name: 'Kelvin Daka', role: 'HIIT & Boxing Coach', specialty: 'HIIT, Boxing Fitness & Conditioning', experience: '5 years', certs: ['BOXROX Certified', 'ACE Group Fitness', 'First Aid & CPR'], bio: 'Former amateur boxer. Runs the most brutal and most popular HIIT classes in Rhodespark.', image: 'https://images.unsplash.com/photo-1517438476312-10d79c077509?auto=format&fit=crop&w=800&q=80', availability: ['Mon','Tue','Thu','Fri','Sat'], type: 'hiit' },
];

const classes = [
  { id:1, name:'Powerlifting Foundations', trainer:'Brian Phiri', day:'Monday', time:'06:00', duration:60, type:'Strength', capacity:12, enrolled:9 },
  { id:2, name:'HIIT Inferno', trainer:'Kelvin Daka', day:'Monday', time:'07:00', duration:45, type:'HIIT', capacity:20, enrolled:17 },
  { id:3, name:'Morning Yoga Flow', trainer:'Grace Mutale', day:'Monday', time:'08:00', duration:60, type:'Yoga', capacity:15, enrolled:8 },
  { id:4, name:'Body Transformation', trainer:'Natasha Banda', day:'Tuesday', time:'06:30', duration:60, type:'Weight Loss', capacity:15, enrolled:14 },
  { id:5, name:'Boxing Conditioning', trainer:'Kelvin Daka', day:'Tuesday', time:'18:00', duration:45, type:'HIIT', capacity:20, enrolled:11 },
  { id:6, name:'Strength & Hypertrophy', trainer:'Chisomo Mwila', day:'Wednesday', time:'06:00', duration:75, type:'Strength', capacity:10, enrolled:10 },
  { id:7, name:'Mobility & Recovery', trainer:'Grace Mutale', day:'Wednesday', time:'09:00', duration:60, type:'Yoga', capacity:15, enrolled:6 },
  { id:8, name:'Fat Burn Circuit', trainer:'Natasha Banda', day:'Thursday', time:'07:00', duration:45, type:'Weight Loss', capacity:20, enrolled:16 },
  { id:9, name:'Athletic Performance', trainer:'Chisomo Mwila', day:'Thursday', time:'17:00', duration:75, type:'Strength', capacity:10, enrolled:7 },
  { id:10, name:'HIIT & Box', trainer:'Kelvin Daka', day:'Friday', time:'06:00', duration:45, type:'HIIT', capacity:20, enrolled:18 },
  { id:11, name:'Weekend Powerlifting', trainer:'Brian Phiri', day:'Saturday', time:'08:00', duration:90, type:'Strength', capacity:12, enrolled:8 },
  { id:12, name:'Sunday Restore', trainer:'Grace Mutale', day:'Sunday', time:'09:00', duration:60, type:'Yoga', capacity:15, enrolled:5 },
];

const plans = [
  { id: 'basic', name: 'Basic', monthly: 350, annual: 280, annualSaving: 840, badge: null, highlight: false, features: [
    { label: 'Gym floor access (all hours)', included: true }, { label: 'Locker room & showers', included: true }, { label: 'Free WiFi', included: true }, { label: 'Unlimited group classes', included: false }, { label: 'Dedicated personal coach', included: false }, { label: 'Custom nutrition plan', included: false }, { label: 'Guest passes', included: false }], cta: 'Start Basic' },
  { id: 'premium', name: 'Premium', monthly: 650, annual: 520, annualSaving: 1560, badge: 'Most Popular', highlight: true, features: [
    { label: 'Gym floor access (all hours)', included: true }, { label: 'Locker room & showers', included: true }, { label: 'Free WiFi', included: true }, { label: 'Unlimited group classes', included: true }, { label: 'Dedicated personal coach', included: false }, { label: 'Custom nutrition plan', included: false }, { label: 'Guest passes (2/month)', included: true }], cta: 'Go Premium' },
  { id: 'elite', name: 'Elite', monthly: 950, annual: 760, annualSaving: 2280, badge: 'Best Value', highlight: false, features: [
    { label: 'Gym floor access (all hours)', included: true }, { label: 'Locker room & showers', included: true }, { label: 'Free WiFi', included: true }, { label: 'Unlimited group classes', included: true }, { label: 'Dedicated personal coach', included: true }, { label: 'Custom nutrition plan', included: true }, { label: 'Guest passes (4/month)', included: true }], cta: 'Go Elite' },
];

const testimonials = [
  { name: 'Mutinta C.', location: 'Lusaka', plan: 'Premium', result: 'Lost 18kg in 6 months', quote: 'I tried three other gyms before IronForge. This is the only one where the trainers actually care whether you show up. Natasha completely changed how I think about food and training.', avatar: 'MC', stars: 5 },
  { name: 'Lemmy K.', location: 'Rhodespark', plan: 'Elite', result: 'First 100kg bench press', quote: 'Brian Phiri is the best strength coach in Lusaka. No debate. The programming is serious, the equipment is world-class, and the community keeps you accountable.', avatar: 'LK', stars: 5 },
  { name: 'Thandiwe M.', location: 'Kabulonga', plan: 'Premium', result: 'Completed first 10K run', quote: "Kelvin's HIIT sessions are brutal but Grace's Sunday restore class balances everything out perfectly. Best decision I made this year.", avatar: 'TM', stars: 5 },
];

const transformations = [
  { name: 'Mutinta C.', duration: '6 months', result: '-18kg', plan: 'Premium', quote: 'Natasha helped me train around work, nshima, and real life without giving up.', before: 'https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?auto=format&fit=crop&w=600&q=80', after: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=600&q=80' },
  { name: 'Lemmy K.', duration: '8 months', result: '+12kg muscle', plan: 'Elite', quote: 'Brian gave me structure, accountability, and numbers that kept climbing.', before: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=600&q=80', after: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80' },
  { name: 'Priya D.', duration: '4 months', result: '-10kg', plan: 'Premium', quote: 'The group classes made consistency feel normal, even in busy Lusaka traffic weeks.', before: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=600&q=80', after: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=600&q=80' },
];

const posts = [
  { title: 'How to Build Muscle on a Zambian Diet', category: 'Nutrition', readTime: '5 min' },
  { title: '5 Strength Benchmarks Every Member Should Hit', category: 'Training', readTime: '4 min' },
  { title: 'Why Most Lusaka Gym-Goers Plateau (And How to Fix)', category: 'Training', readTime: '6 min' },
  { title: "Sleep, Recovery and Performance in Lusaka's Heat", category: 'Lifestyle', readTime: '4 min' },
  { title: 'The IronForge Nutrition Framework', category: 'Nutrition', readTime: '7 min' },
  { title: "Beginner's Guide to the Gym Floor", category: 'Training', readTime: '5 min' },
];

const days = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const dayShort = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const storageMemory = { local: new Map(), session: new Map() };

function getStorageArea(type) {
  try {
    const storage = type === 'local' ? window.localStorage : window.sessionStorage;
    const testKey = 'if-storage-test';
    storage.setItem(testKey, '1');
    storage.removeItem(testKey);
    return storage;
  } catch (error) {
    return {
      getItem: key => storageMemory[type].get(key) || null,
      setItem: (key, value) => storageMemory[type].set(key, String(value)),
      removeItem: key => storageMemory[type].delete(key),
    };
  }
}

const localStore = getStorageArea('local');
const sessionStore = getStorageArea('session');

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function escapeAttr(value) {
  return escapeHtml(value).replaceAll('`', '&#96;');
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initHeader();
  initMobileNav();
  initScrollProgress();
  initAnimations();
  initCounters();
  initCountdown();
  initQuizOverlay();
  initExitPopup();
  initBeforeAfter();
  initAccordions();
  renderHomePreviews();
  renderSchedule();
  renderPlans();
  renderTrainers();
  renderTransformations();
  initTools();
  initJoinForm();
  initForms();
  initBlog();
  initDashboard();
  initModals();
});

function initTheme() {
  const themeToggle = document.querySelector('[data-theme-toggle]');
  const saved = localStore.getItem('if-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  if (!themeToggle) return;
  updateThemeBtn(themeToggle, saved);
  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStore.setItem('if-theme', next);
    updateThemeBtn(themeToggle, next);
  });
}

function updateThemeBtn(btn, theme) {
  btn.textContent = theme === 'dark' ? 'Light' : 'Dark';
  btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
}

function initHeader() {
  const header = document.querySelector('[data-header]');
  if (!header) return;
  const update = () => header.classList.toggle('scrolled', window.scrollY > 80);
  update();
  window.addEventListener('scroll', update, { passive: true });
}

function initMobileNav() {
  const toggle = document.querySelector('[data-menu-toggle]');
  const links = document.querySelector('[data-nav-links]');
  const overlay = document.querySelector('[data-nav-overlay]');
  if (!toggle || !links || !overlay) return;
  const close = () => {
    links.classList.remove('open');
    overlay.classList.remove('active');
    document.body.classList.remove('nav-open');
    toggle.setAttribute('aria-expanded', 'false');
  };
  toggle.addEventListener('click', () => {
    const open = !links.classList.contains('open');
    links.classList.toggle('open', open);
    overlay.classList.toggle('active', open);
    document.body.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  });
  overlay.addEventListener('click', close);
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
}

function initScrollProgress() {
  const bar = document.querySelector('[data-scroll-progress]');
  if (!bar) return;
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = max > 0 ? `${(window.scrollY / max) * 100}%` : '0';
  };
  update();
  window.addEventListener('scroll', update, { passive: true });
}

function initAnimations() {
  const items = document.querySelectorAll('.fade-in, .fade-in-left');
  if (!items.length) return;
  if (!('IntersectionObserver' in window)) {
    items.forEach(el => el.classList.add('visible'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  items.forEach(el => observer.observe(el));
}

function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;
  if (!('IntersectionObserver' in window)) {
    counters.forEach(el => {
      el.textContent = `${Number(el.dataset.counter) || 0}${el.dataset.suffix || ''}`;
    });
    return;
  }
  const animate = (el) => {
    const target = Number(el.dataset.counter);
    const suffix = el.dataset.suffix || '';
    const start = performance.now();
    const duration = 1500;
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animate(e.target);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.25 });
  counters.forEach(el => observer.observe(el));
}

function initCountdown() {
  let expiry = Number(localStore.getItem('if-trial-expiry'));
  if (!expiry) {
    expiry = Date.now() + 7 * 24 * 60 * 60 * 1000;
    localStore.setItem('if-trial-expiry', expiry);
  }
  const el = document.querySelector('[data-countdown]');
  if (!el) return;
  const tick = () => {
    const diff = expiry - Date.now();
    if (diff <= 0) { el.textContent = 'Offer expired'; return; }
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    el.textContent = `${d}d ${h}h ${m}m ${String(s).padStart(2,'0')}s`;
  };
  tick();
  setInterval(tick, 1000);
}

const headlines = {
  'Lose Weight': "Ready to lose the weight, Lusaka?<br>Let's build your plan.",
  'Build Muscle': 'Time to build serious muscle.<br>Your coach is waiting.',
  'Get Fit': 'A fitter, stronger you<br>starts this week.',
  'Performance': 'Train like an athlete.<br>Perform like one.',
};

function getRecommendedPlan(goal, level, frequency) {
  if (level === 'Beginner' && frequency === '2-3x') return 'basic';
  if (goal === 'Lose Weight' || goal === 'Get Fit') return 'premium';
  return 'elite';
}

function initQuizOverlay() {
  const overlay = document.querySelector('[data-quiz-overlay]');
  if (!overlay || sessionStore.getItem('if-quiz-done')) return;
  overlay.classList.add('active');
  runQuiz(overlay, true);
}

function runQuiz(root, isOverlay = false) {
  const steps = root.querySelectorAll('[data-step]');
  const progress = root.querySelector('[data-quiz-progress]');
  const closeBtn = root.querySelector('[data-quiz-close]');
  const answers = [];
  let current = 0;
  const showStep = () => {
    steps.forEach((step, index) => step.classList.toggle('active', index === current));
    if (progress) progress.style.width = `${((current + 1) / steps.length) * 100}%`;
  };
  const finish = () => {
    const plan = getRecommendedPlan(answers[0], answers[1], answers[2]);
    sessionStore.setItem('if-quiz-done', '1');
    sessionStore.setItem('if-quiz-answers', JSON.stringify(answers));
    sessionStore.setItem('if-recommended-plan', plan);
    const headline = document.querySelector('[data-hero-headline]');
    if (headline && headlines[answers[0]]) headline.innerHTML = headlines[answers[0]];
    const result = root.querySelector('[data-quiz-result]');
    if (result) {
      const trainer = plan === 'basic' ? 'Brian Phiri' : plan === 'premium' ? 'Natasha Banda' : 'Chisomo Mwila';
      const classType = answers[0] === 'Lose Weight' ? 'Body Transformation' : answers[0] === 'Build Muscle' ? 'Strength & Hypertrophy' : 'HIIT Inferno';
      result.innerHTML = `<div class="success-state"><h3>${titleCase(plan)} plan recommended</h3><p>Coach match: ${trainer}. Best class start: ${classType}. We saved this plan for your join form.</p><a class="btn btn-primary" href="join.html">Join with this plan</a></div>`;
    }
    if (isOverlay) fadeRemove(root);
  };
  root.querySelectorAll('.quiz-option').forEach(button => {
    button.addEventListener('click', () => {
      answers[current] = button.dataset.value;
      current += 1;
      if (current >= steps.length) finish();
      else showStep();
    });
  });
  if (closeBtn) closeBtn.addEventListener('click', () => {
    sessionStore.setItem('if-quiz-done', '1');
    fadeRemove(root);
  });
  showStep();
}

function fadeRemove(el) {
  el.classList.add('hiding');
  setTimeout(() => el.remove(), 300);
}

function initExitPopup() {
  const popup = document.querySelector('[data-exit-popup]');
  if (!popup) return;
  document.addEventListener('mouseleave', (e) => {
    if (e.clientY <= 0 && !sessionStore.getItem('if-exit-shown')) {
      popup.classList.add('active');
      sessionStore.setItem('if-exit-shown', '1');
    }
  });
  popup.querySelectorAll('[data-exit-close]').forEach(btn => btn.addEventListener('click', () => popup.classList.remove('active')));
  const submit = popup.querySelector('[data-exit-submit]');
  if (submit) submit.addEventListener('click', () => {
    popup.classList.remove('active');
    showToast("Free week held. We'll email the details shortly.");
  });
}

function getCapacityBadge(enrolled, capacity, classId) {
  const seed = (classId * 7 + new Date().getDay()) % 3 - 1;
  const count = Math.min(capacity, Math.max(0, enrolled + seed));
  const remaining = capacity - count;
  const pct = count / capacity;
  if (pct >= 1) return { text: 'Class Full', color: 'badge-red', action: 'Join Waitlist' };
  if (pct >= 0.9) return { text: `Only ${remaining} spot${remaining === 1 ? '' : 's'} left!`, color: 'badge-red', action: 'Reserve Now' };
  if (pct >= 0.7) return { text: `${remaining} spots remaining`, color: 'badge-amber', action: 'Reserve Now' };
  return { text: 'Spots available', color: 'badge-green', action: 'Reserve a Spot' };
}

function classCard(item) {
  const badge = getCapacityBadge(item.enrolled, item.capacity, item.id);
  return `<article class="class-card fade-in"><h3>${escapeHtml(item.name)}</h3><div class="class-meta"><span>${escapeHtml(item.time)} · ${escapeHtml(item.duration)} min</span><span>${escapeHtml(item.trainer)}</span><span>${escapeHtml(item.type)}</span></div><span class="badge ${escapeAttr(badge.color)}">${escapeHtml(badge.text)}</span><button class="btn btn-primary" style="width:100%;margin-top:1rem" data-open-class="${escapeAttr(item.id)}">${escapeHtml(badge.action)}</button></article>`;
}

function renderSchedule() {
  const root = document.querySelector('[data-schedule]');
  if (!root) return;
  const state = { day: 'All', type: 'All' };
  const render = () => {
    const filtered = classes.filter(c => (state.day === 'All' || c.day === state.day) && (state.type === 'All' || c.type === state.type));
    root.innerHTML = days.map(day => `<div class="day-column"><h3 class="day-title">${escapeHtml(day.slice(0,3))}</h3>${filtered.filter(c => c.day === day).map(classCard).join('') || '<p class="muted">No classes match this filter.</p>'}</div>`).join('');
    attachClassButtons();
    initAnimations();
  };
  document.querySelectorAll('[data-class-day]').forEach(btn => btn.addEventListener('click', () => {
    state.day = btn.dataset.classDay;
    setActive(btn);
    render();
  }));
  document.querySelectorAll('[data-class-type]').forEach(btn => btn.addEventListener('click', () => {
    state.type = btn.dataset.classType;
    setActive(btn);
    render();
  }));
  render();
}

function attachClassButtons() {
  document.querySelectorAll('[data-open-class]').forEach(btn => btn.addEventListener('click', () => {
    const item = classes.find(c => c.id === Number(btn.dataset.openClass));
    const modal = document.querySelector('[data-class-modal]');
    if (!item || !modal) return;
    modal.querySelector('[name="class"]').value = item.name;
    openModal(modal);
  }));
}

function renderPlans() {
  const root = document.querySelector('[data-plans]');
  if (!root) return;
  const billingButtons = document.querySelectorAll('[data-billing]');
  let billing = 'monthly';
  const render = () => {
    root.innerHTML = plans.map(plan => {
      const price = billing === 'monthly' ? plan.monthly : plan.annual;
      return `<article class="plan-card ${plan.highlight ? 'highlight' : ''} ${plan.id === 'elite' ? 'elite' : ''} fade-in">${plan.badge ? `<span class="badge ${plan.id === 'elite' ? 'badge-amber' : 'badge-red'}">${escapeHtml(plan.badge)}</span>` : ''}<h3>${escapeHtml(plan.name)}</h3><p class="price">K${escapeHtml(price)}<small>/month</small></p>${billing === 'annual' ? `<p class="muted">Save K${escapeHtml(plan.annualSaving)} per year.</p>` : ''}${plan.id === 'premium' ? '<p class="badge badge-red">Only 12 founding memberships at this price</p>' : ''}<ul class="feature-list">${plan.features.map(f => `<li><span class="${f.included ? 'tick' : 'cross'}">${f.included ? '✓' : '×'}</span><span>${escapeHtml(f.label)}</span></li>`).join('')}</ul><a class="btn btn-primary" style="width:100%" href="join.html" data-plan-link="${escapeAttr(plan.id)}">${escapeHtml(plan.cta)}</a></article>`;
    }).join('');
    document.querySelectorAll('[data-plan-link]').forEach(a => a.addEventListener('click', () => sessionStore.setItem('if-recommended-plan', a.dataset.planLink)));
    renderComparison();
    initAnimations();
  };
  billingButtons.forEach(btn => btn.addEventListener('click', () => {
    billing = btn.dataset.billing;
    setActive(btn);
    render();
  }));
  render();
}

function renderComparison() {
  const table = document.querySelector('[data-comparison]');
  if (!table) return;
  const features = plans[0].features.map(f => f.label);
  table.innerHTML = `<thead><tr><th>Feature</th>${plans.map(p => `<th>${escapeHtml(p.name)}</th>`).join('')}</tr></thead><tbody>${features.map((feature, i) => `<tr><td>${escapeHtml(feature)}</td>${plans.map(p => `<td><span class="${p.features[i].included ? 'tick' : 'cross'}">${p.features[i].included ? '✓' : '×'}</span></td>`).join('')}</tr>`).join('')}</tbody>`;
}

function trainerCard(t) {
  return `<article class="trainer-card fade-in"><img src="${escapeAttr(t.image)}" alt="${escapeAttr(t.name)}"><div class="trainer-body"><h3>${escapeHtml(t.name)}</h3><p class="muted">${escapeHtml(t.role)}</p><p>${escapeHtml(t.specialty)}</p><div class="pill-row">${t.certs.map(c => `<span class="pill">${escapeHtml(c)}</span>`).join('')}</div><p><strong>${escapeHtml(t.experience)}</strong> experience</p><div class="availability">${dayShort.map(d => `<span class="day-dot ${t.availability.includes(d) ? 'on' : ''}">${escapeHtml(d[0])}</span>`).join('')}</div><button class="btn btn-primary" style="width:100%;margin-top:1rem" data-open-trainer="${escapeAttr(t.id)}">Book a Session</button></div></article>`;
}

function renderTrainers() {
  document.querySelectorAll('[data-trainers]').forEach(root => {
    const limit = Number(root.dataset.limit || trainers.length);
    const render = (type = 'all') => {
      root.innerHTML = trainers.filter(t => type === 'all' || t.type === type).slice(0, limit).map(trainerCard).join('');
      attachTrainerButtons();
      initAnimations();
    };
    document.querySelectorAll('[data-trainer-filter]').forEach(btn => btn.addEventListener('click', () => {
      setActive(btn);
      render(btn.dataset.trainerFilter);
    }));
    render();
  });
}

function attachTrainerButtons() {
  document.querySelectorAll('[data-open-trainer]').forEach(btn => btn.addEventListener('click', () => {
    const trainer = trainers.find(t => t.id === btn.dataset.openTrainer);
    const modal = document.querySelector('[data-trainer-modal]');
    if (!trainer || !modal) return;
    modal.querySelector('[name="trainer"]').value = trainer.name;
    openModal(modal);
  }));
}

function renderHomePreviews() {
  const classPreview = document.querySelector('[data-class-preview]');
  if (classPreview) classPreview.innerHTML = classes.slice(0, 3).map(classCard).join('');
  const testimonialsRoot = document.querySelector('[data-testimonials]');
  if (testimonialsRoot) testimonialsRoot.innerHTML = testimonials.map(t => `<article class="card fade-in"><p class="eyebrow">${'★'.repeat(t.stars)} · ${escapeHtml(t.result)}</p><p>"${escapeHtml(t.quote)}"</p><h3>${escapeHtml(t.name)}</h3><p class="muted">${escapeHtml(t.location)} · ${escapeHtml(t.plan)}</p></article>`).join('');
  attachClassButtons();
}

function renderTransformations() {
  document.querySelectorAll('[data-transformations]').forEach(root => {
    const limit = Number(root.dataset.limit || transformations.length);
    root.innerHTML = transformations.slice(0, limit).map(t => `<article class="card fade-in"><div class="ba-slider" data-ba-slider><img class="ba-after" src="${escapeAttr(t.after)}" alt="After transformation"><div class="ba-before-wrap" data-ba-before><img class="ba-before" src="${escapeAttr(t.before)}" alt="Before transformation"></div><div class="ba-handle" data-ba-handle><div class="ba-line"></div><div class="ba-btn">⇔</div><div class="ba-line"></div></div><span class="ba-label ba-label-left">Before</span><span class="ba-label ba-label-right">After</span></div><h3 style="margin-top:1rem">${escapeHtml(t.name)}</h3><div class="pill-row"><span class="badge badge-green">${escapeHtml(t.result)}</span><span class="badge">${escapeHtml(t.duration)}</span><span class="badge badge-amber">${escapeHtml(t.plan)}</span></div><p>${escapeHtml(t.quote)}</p></article>`).join('');
    initBeforeAfter();
    initAnimations();
  });
}

function initBeforeAfter() {
  document.querySelectorAll('[data-ba-slider]').forEach(slider => {
    if (slider.dataset.ready) return;
    slider.dataset.ready = '1';
    const before = slider.querySelector('[data-ba-before]');
    const handle = slider.querySelector('[data-ba-handle]');
    let dragging = false;
    const setPos = (clientX) => {
      const rect = slider.getBoundingClientRect();
      let pct = ((clientX - rect.left) / rect.width) * 100;
      pct = Math.min(95, Math.max(5, pct));
      before.style.width = pct + '%';
      handle.style.left = pct + '%';
    };
    handle.addEventListener('mousedown', () => dragging = true);
    window.addEventListener('mouseup', () => dragging = false);
    window.addEventListener('mousemove', e => { if (dragging) setPos(e.clientX); });
    handle.addEventListener('touchstart', () => dragging = true, { passive: true });
    window.addEventListener('touchend', () => dragging = false);
    window.addEventListener('touchmove', e => { if (dragging) setPos(e.touches[0].clientX); }, { passive: true });
  });
}

function initTools() {
  const quiz = document.querySelector('[data-tool-quiz]');
  if (quiz) runQuiz(quiz, false);
  const bmiForm = document.querySelector('[data-bmi-form]');
  if (!bmiForm) return;
  bmiForm.addEventListener('submit', e => {
    e.preventDefault();
    const weight = Number(bmiForm.weight.value);
    const height = Number(bmiForm.height.value);
    const result = document.querySelector('[data-bmi-result]');
    if (!weight || !height) return showToast('Enter your height and weight first.', 'error');
    const bmi = weight / ((height / 100) ** 2);
    const categories = [
      { max: 18.5, label: 'Underweight', rec: 'Book with Natasha for a muscle-building nutrition plan.' },
      { max: 25, label: 'Normal', rec: "You're in great shape to start any programme." },
      { max: 30, label: 'Overweight', rec: 'Our Body Transformation programme was built for you.' },
      { max: 999, label: 'Obese', rec: 'Start with our beginner-friendly classes and personal coaching.' },
    ];
    const category = categories.find(c => bmi < c.max);
    result.innerHTML = `<div class="success-state"><h3>BMI ${escapeHtml(bmi.toFixed(1))} · ${escapeHtml(category.label)}</h3><p>${escapeHtml(category.rec)} For personalised advice, book a free consultation.</p><a class="btn btn-primary" href="free-trial.html">Book free consultation</a></div>`;
  });
}

function initJoinForm() {
  const form = document.querySelector('[data-join-form]');
  if (!form) return;
  const saved = sessionStore.getItem('if-recommended-plan');
  if (saved && form.plan) form.plan.value = saved;
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!validateCoreForm(form)) return;
    const name = form.fullname.value.trim().split(' ')[0];
    const plan = titleCase(form.plan.value);
    form.parentElement.innerHTML = `<div class="success-state"><h2>✓ Welcome to IronForge, ${escapeHtml(name)}!</h2><p>Your ${escapeHtml(plan)} membership is confirmed.</p><p>Chisomo will WhatsApp you within 2 hours to schedule your first session.</p><a class="btn btn-primary" href="https://wa.me/260974567890?text=Hi%2C%20I%20just%20joined%20IronForge%20Fitness." target="_blank" rel="noopener">Start Your Training WhatsApp</a></div>`;
  });
}

function initForms() {
  document.querySelectorAll('[data-toast-form]').forEach(form => form.addEventListener('submit', e => {
    e.preventDefault();
    if (!validateCoreForm(form, false)) return;
    if (form.dataset.successReplace) {
      form.parentElement.innerHTML = `<div class="success-state"><h2>Your first week is booked.</h2><p>We will WhatsApp you today with your trial start time and trainer intro session.</p><a class="btn btn-primary" href="https://wa.me/260974567890" target="_blank" rel="noopener">Message us on WhatsApp</a></div>`;
      return;
    }
    showToast(form.dataset.toast || 'Thanks. We will respond shortly.');
    const modal = form.closest('.modal');
    if (modal) closeModal(modal);
  }));
}

function validateCoreForm(form, strictPhone = true) {
  const required = Array.from(form.querySelectorAll('[required]'));
  const missing = required.find(input => !input.value.trim());
  if (missing) {
    showToast('Please complete all required fields.', 'error');
    missing.focus();
    return false;
  }
  const email = form.querySelector('input[type="email"]');
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    showToast('Enter a valid email address.', 'error');
    email.focus();
    return false;
  }
  const phone = form.querySelector('input[name="phone"]');
  if (strictPhone && phone && !/^(\+260|09)\d{8,9}$/.test(phone.value.replace(/\s/g, ''))) {
    showToast('Phone must start with +260 or 09.', 'error');
    phone.focus();
    return false;
  }
  return true;
}

function initBlog() {
  const root = document.querySelector('[data-blog]');
  if (!root) return;
  const render = (category = 'All') => {
    root.innerHTML = posts.filter(p => category === 'All' || p.category === category).map((p, i) => `<article class="article-card fade-in" data-post="${escapeAttr(i)}"><img class="article-img" src="https://images.unsplash.com/photo-1534258936925-c58bed479fcb?auto=format&fit=crop&w=700&q=80" alt="${escapeAttr(p.title)}"><div class="article-body"><span class="badge badge-amber">${escapeHtml(p.category)}</span><h3>${escapeHtml(p.title)}</h3><p class="muted">${escapeHtml(blogExcerpt(p.category))}</p><span class="pill">${escapeHtml(p.readTime)}</span></div></article>`).join('');
    root.querySelectorAll('[data-post]').forEach(card => card.addEventListener('click', () => openBlog(posts[Number(card.dataset.post)])));
    initAnimations();
  };
  document.querySelectorAll('[data-blog-filter]').forEach(btn => btn.addEventListener('click', () => {
    setActive(btn);
    render(btn.dataset.blogFilter);
  }));
  render();
}

function openBlog(post) {
  const modal = document.querySelector('[data-blog-modal]');
  if (!modal) return;
  modal.querySelector('[data-blog-title]').textContent = post.title;
  modal.querySelector('[data-blog-body]').innerHTML = `<p>${escapeHtml(blogExcerpt(post.category))} At IronForge, we teach members to make decisions that survive Lusaka workdays, school runs, weekend family meals, and hot afternoons when motivation is low.</p><p>Start with one measurable habit: show up for three sessions, eat protein at breakfast, and sleep before midnight at least four nights this week. Small standards compound. Our coaches review form, recovery, and food choices so progress comes from repeatable systems, not guesswork.</p><p>Whether your plate includes nshima, fish, eggs, beans, chicken, vegetables, or fruit from the market, the framework stays practical. Train hard, recover honestly, and keep your next rep clean.</p>`;
  openModal(modal);
}

function blogExcerpt(category) {
  if (category === 'Nutrition') return 'Practical food strategy for strength, energy, and consistency without pretending Lusaka meals are a problem.';
  if (category === 'Lifestyle') return 'Recovery advice for busy professionals training in Rhodespark heat and long work weeks.';
  return 'Clear coaching principles for getting stronger, avoiding plateaus, and training with purpose.';
}

function initDashboard() {
  const canvas = document.querySelector('[data-weight-chart]');
  const statsRoot = document.querySelector('[data-dash-stats]');
  if (statsRoot) {
    const dashStats = [
      { label: 'Sessions Completed', value: 87 }, { label: 'Kg Gained (Muscle)', value: 12 }, { label: 'Personal Records', value: 6 },
      { label: 'Classes Attended', value: 34 }, { label: 'Current Streak', value: 22, suffix: ' days' }, { label: 'Months Active', value: 8 },
    ];
    statsRoot.innerHTML = dashStats.map(s => `<article class="dash-card"><span class="dash-value" data-counter="${escapeAttr(s.value)}" data-suffix="${escapeAttr(s.suffix || '')}">0</span><span>${escapeHtml(s.label)}</span></article>`).join('');
    initCounters();
  }
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const data = [74, 76, 79, 82, 84, 86];
  const labels = ['Mar','Apr','May','Jun','Jul','Aug'];
  const ratio = window.devicePixelRatio || 1;
  const w = canvas.width = canvas.offsetWidth * ratio;
  const h = canvas.height = 320 * ratio;
  ctx.scale(ratio, ratio);
  const width = w / ratio;
  const height = h / ratio;
  ctx.clearRect(0,0,width,height);
  const pad = 36;
  const min = 70;
  const max = 90;
  const points = data.map((v, i) => ({ x: pad + i * ((width - pad * 2) / (data.length - 1)), y: height - pad - ((v - min) / (max - min)) * (height - pad * 2) }));
  ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--border');
  ctx.lineWidth = 1;
  for (let i = 0; i < 4; i++) {
    const y = pad + i * ((height - pad * 2) / 3);
    ctx.beginPath(); ctx.moveTo(pad, y); ctx.lineTo(width - pad, y); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(points[0].x, height - pad); points.forEach(p => ctx.lineTo(p.x, p.y)); ctx.lineTo(points[points.length - 1].x, height - pad); ctx.closePath(); ctx.fillStyle = 'rgba(255,77,0,0.15)'; ctx.fill();
  ctx.beginPath(); points.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.strokeStyle = '#FF4D00'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--white');
  ctx.font = '12px Inter';
  labels.forEach((label, i) => ctx.fillText(label, points[i].x - 10, height - 10));
}

function initAccordions() {
  document.querySelectorAll('[data-accordion] .faq-q').forEach(button => button.addEventListener('click', () => button.parentElement.classList.toggle('active')));
}

function initModals() {
  document.querySelectorAll('[data-modal-close]').forEach(btn => btn.addEventListener('click', () => closeModal(btn.closest('.modal'))));
  document.querySelectorAll('.modal').forEach(modal => modal.addEventListener('click', e => { if (e.target === modal) closeModal(modal); }));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') document.querySelectorAll('.modal.active, .exit-popup.active').forEach(closeModal);
  });
}

function openModal(modal) {
  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}
function closeModal(modal) {
  if (!modal) return;
  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
  if (!document.querySelector('.modal.active, .exit-popup.active, .quiz-overlay.active')) {
    document.body.classList.remove('modal-open');
  }
}
function setActive(btn) {
  btn.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}
function titleCase(value) { return value.charAt(0).toUpperCase() + value.slice(1); }
function showToast(message, type = 'success') {
  document.querySelectorAll('.toast').forEach(existing => existing.remove());
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.setAttribute('role', type === 'error' ? 'alert' : 'status');
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 300); }, 4000);
}
