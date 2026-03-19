// ── SKIN QUIZ ──
const quizQuestions = [
  {
    question: 'What\'s your main skin concern?',
    options: [
      { emoji: '🔴', label: 'Acne & breakouts',    value: 'acne' },
      { emoji: '💧', label: 'Dryness & flakiness', value: 'dry' },
      { emoji: '✨', label: 'Dullness & dark spots',value: 'glow' },
      { emoji: '🛡️', label: 'Sensitivity & redness',value: 'sensitive' },
    ]
  },
  {
    question: 'How would you describe your skin type?',
    options: [
      { emoji: '🫧', label: 'Oily — shiny by noon',    value: 'oily' },
      { emoji: '🌵', label: 'Dry — tight & flaky',     value: 'dry' },
      { emoji: '⚖️', label: 'Combination — oily T-zone',value: 'combo' },
      { emoji: '🌸', label: 'Normal — pretty balanced', value: 'normal' },
    ]
  },
  {
    question: 'What\'s your current routine like?',
    options: [
      { emoji: '🆕', label: 'Starting from scratch',      value: 'beginner' },
      { emoji: '🧴', label: 'Cleanser + moisturizer only', value: 'basic' },
      { emoji: '💪', label: 'Full routine already',        value: 'advanced' },
    ]
  }
];

// All products pool — swap href values for real TikTok Shop / affiliate links
const allProducts = [
  { id: 'niacinamide', emoji: '🧴', bg: 'p1', name: 'Niacinamide 10% + Zinc', why: 'Targets acne + oiliness', tags: ['acne','oily','combo'], href: '#' },
  { id: 'cerave-foam', emoji: '🫧', bg: 'p2', name: 'CeraVe Foaming Cleanser', why: 'Gentle daily cleanse', tags: ['acne','oily','beginner','basic'], href: '#' },
  { id: 'hydro-boost', emoji: '💧', bg: 'p3', name: 'Neutrogena Hydro Boost', why: 'Lightweight hydration', tags: ['dry','combo','normal','basic'], href: '#' },
  { id: 'vitc-serum',  emoji: '✨', bg: 'p4', name: 'TruSkin Vitamin C Serum', why: 'Brightens dark spots fast', tags: ['glow','advanced','normal'], href: '#' },
  { id: 'spf-clear',  emoji: '☀️', bg: 'p5', name: 'EltaMD UV Clear SPF 46', why: 'SPF that doesn\'t break you out', tags: ['acne','sensitive','beginner'], href: '#' },
  { id: 'barrier-toner', emoji: '🌿', bg: 'p2', name: 'Barrier Repair Toner', why: 'Calms redness & sensitivity', tags: ['sensitive','dry','basic'], href: '#' },
  { id: 'retinol',    emoji: '🌙', bg: 'p6', name: 'The Ordinary Retinol 0.5%', why: 'Smooths texture overnight', tags: ['glow','advanced'], href: '#' },
  { id: 'eye-cream',  emoji: '👁️', bg: 'p5', name: 'Kiehl\'s Creamy Eye Treatment', why: 'Reduces dark circles', tags: ['advanced','glow'], href: '#' },
  { id: 'aloe-gel',   emoji: '🌱', bg: 'p2', name: 'Pure Aloe Vera Gel', why: 'Soothing sensitive skin', tags: ['sensitive','beginner'], href: '#' },
  { id: 'cerave-cream', emoji: '🫙', bg: 'p3', name: 'CeraVe Moisturizing Cream', why: 'Rich moisture barrier repair', tags: ['dry','sensitive','beginner','basic'], href: '#' },
];

let quizStep = 0;
let quizAnswers = [];

function startQuiz() {
  document.getElementById('quiz-intro').style.display = 'none';
  document.getElementById('quiz-questions').style.display = 'block';
  renderQuestion();
}

function renderQuestion() {
  const q = quizQuestions[quizStep];
  document.getElementById('quiz-question-text').textContent = q.question;
  document.getElementById('quiz-progress-label').textContent = `${quizStep + 1} of ${quizQuestions.length}`;
  document.getElementById('quiz-progress-fill').style.width = `${((quizStep + 1) / quizQuestions.length) * 100}%`;
  document.getElementById('quiz-back-btn').style.visibility = quizStep === 0 ? 'hidden' : 'visible';
  document.getElementById('quiz-next-btn').disabled = !quizAnswers[quizStep];
  document.getElementById('quiz-next-btn').textContent = quizStep === quizQuestions.length - 1 ? 'See My Products ✨' : 'Next →';

  const container = document.getElementById('quiz-options');
  container.innerHTML = q.options.map(o => `
    <button class="quiz-option ${quizAnswers[quizStep] === o.value ? 'selected' : ''}"
            onclick="selectOption('${o.value}')">
      <span class="quiz-option-emoji">${o.emoji}</span>
      ${o.label}
    </button>
  `).join('');
}

function selectOption(value) {
  quizAnswers[quizStep] = value;
  renderQuestion();
}

function quizNext() {
  if (quizStep < quizQuestions.length - 1) {
    quizStep++;
    renderQuestion();
  } else {
    showQuizResults();
  }
}

function quizBack() {
  if (quizStep > 0) { quizStep--; renderQuestion(); }
}

function showQuizResults() {
  document.getElementById('quiz-questions').style.display = 'none';
  const resultsEl = document.getElementById('quiz-results');
  resultsEl.style.display = 'block';

  // Score products by how many answer tags they match
  const scored = allProducts.map(p => ({
    ...p,
    score: quizAnswers.filter(a => p.tags.includes(a)).length
  })).filter(p => p.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);

  // Fallback if nothing matched
  const picks = scored.length >= 2 ? scored : allProducts.slice(0, 3);

  const concern = quizAnswers[0];
  const labels = { acne: 'acne-prone', dry: 'dry', glow: 'dull', sensitive: 'sensitive' };
  document.getElementById('quiz-results-sub').textContent =
    `Based on your ${labels[concern] || ''} skin — ${picks.length} products picked for you`;

  document.getElementById('quiz-result-cards').innerHTML = picks.map(p => `
    <a href="${p.href}" class="quiz-result-card">
      <div class="quiz-result-img product-img ${p.bg}">${p.emoji}</div>
      <div class="quiz-result-info">
        <div class="quiz-result-name">${p.name}</div>
        <div class="quiz-result-why">${p.why}</div>
      </div>
      <div class="quiz-result-arrow">→</div>
    </a>
  `).join('');
}

function resetQuiz() {
  quizStep = 0;
  quizAnswers = [];
  document.getElementById('quiz-results').style.display = 'none';
  document.getElementById('quiz-intro').style.display = 'block';
}

function smoothScrollProducts() {
  document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}


const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0, rootMargin: '0px 0px -40px 0px' });
reveals.forEach(el => observer.observe(el));

// ── EMAIL CAPTURE ──
async function handleHeroEmailSubmit() {
  const input = document.getElementById('hero-email-input');
  const btn   = document.querySelector('#hero-email-form .btn-lead');

  if (!input.value || !input.value.includes('@')) {
    input.style.borderColor = '#e07070';
    return;
  }

  // Loading state
  btn.textContent = 'Sending...';
  btn.disabled = true;

  try {
    const res = await fetch('/api/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: input.value.trim() })
    });

    const data = await res.json();

    if (res.ok && data.success) {
      document.getElementById('hero-email-form').style.display = 'none';
      document.getElementById('hero-success-msg').style.display = 'block';
    } else {
      btn.textContent = 'Try again';
      btn.disabled = false;
      input.style.borderColor = '#e07070';
    }
  } catch (err) {
    btn.textContent = 'Try again';
    btn.disabled = false;
    input.style.borderColor = '#e07070';
  }
}

// ── ROUTINE DATA ──
const routines = {
  morning: {
    emoji: '☀️',
    title: 'Morning Routine',
    sub: '5 simple steps · ~4 minutes',
    steps: [
      { num: 1, name: 'Rinse with cold water',    product: 'No cleanser needed in the AM — protect that skin barrier!', shop: null },
      { num: 2, name: 'Vitamin C Serum',           product: 'TruSkin Vitamin C Serum',                                   shop: '#' },
      { num: 3, name: 'Oil-Free Moisturizer',      product: 'Neutrogena Hydro Boost',                                    shop: '#' },
      { num: 4, name: 'SPF 50 Tinted Sunscreen',   product: 'EltaMD UV Clear — my #1 pick',                              shop: '#' },
      { num: 5, name: 'Lip balm (always!)',         product: 'Aquaphor or Laneige Lip Mask',                              shop: '#' },
    ]
  },
  night: {
    emoji: '🌙',
    title: 'Night Routine',
    sub: '6 steps · ~7 minutes',
    steps: [
      { num: 1, name: 'Double Cleanse',            product: 'Cleansing balm first, then gentle foaming cleanser',        shop: '#' },
      { num: 2, name: 'Exfoliate (2–3x/week)',     product: "Paula's Choice BHA — don't overdo it",                      shop: '#' },
      { num: 3, name: 'Barrier Repair Toner',      product: 'Some By Mi Yuja Niacin Toner',                              shop: '#' },
      { num: 4, name: 'Retinol Serum',             product: 'The Ordinary Retinol 0.5% — start slow!',                   shop: '#' },
      { num: 5, name: 'Eye Cream',                 product: "Kiehl's Creamy Eye Treatment",                              shop: '#' },
      { num: 6, name: 'Rich Moisturizer',          product: 'CeraVe Moisturizing Cream — slug it in',                   shop: '#' },
    ]
  },
  acne: {
    emoji: '⚡',
    title: 'Acne Fix Routine',
    sub: 'For breakout days · be consistent!',
    steps: [
      { num: 1, name: 'Gentle Cleanser',           product: 'CeraVe Foaming — twice daily, no skipping',                shop: '#' },
      { num: 2, name: 'Acne Clearing Serum',       product: 'The Ordinary Niacinamide 10% + Zinc',                      shop: '#' },
      { num: 3, name: 'Spot Treatment (PM only)',  product: 'Mario Badescu Drying Lotion — overnight magic',            shop: '#' },
      { num: 4, name: 'Oil-Free Moisturizer',      product: 'Neutrogena Hydroboost Water Gel',                          shop: '#' },
      { num: 5, name: 'Pimple Patch',              product: 'COSRX Master Patch — leave on overnight',                  shop: '#' },
    ]
  }
};

// ── MODAL ──
function openModal(type) {
  const r = routines[type];
  const stepsHTML = r.steps.map(s => `
    <div class="routine-step">
      <div class="step-num">${s.num}</div>
      <div class="step-info">
        <div class="step-name">${s.name}</div>
        <div class="step-product">${s.product}</div>
        ${s.shop ? `<a href="${s.shop}" class="step-shop">Shop →</a>` : ''}
      </div>
    </div>
  `).join('');

  document.getElementById('modal-body').innerHTML = `
    <h2 class="modal-title">${r.emoji} ${r.title}</h2>
    <p class="modal-sub">${r.sub}</p>
    ${stepsHTML}
  `;

  document.getElementById('modal-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(event) {
  // Close only when clicking the dark overlay, not the card itself
  if (!event || event.target === document.getElementById('modal-overlay')) {
    document.getElementById('modal-overlay').classList.remove('open');
    document.body.style.overflow = '';
  }
}

// Close on Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.getElementById('modal-overlay').classList.remove('open');
    document.body.style.overflow = '';
  }
});