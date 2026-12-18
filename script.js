let isAuthenticated = false;

// 1. Video 1 Style: Falling White Sparkles / Snow-like Particles on Login Background
function startFallingWhiteParticles() {
  const canvas = document.getElementById('falling-white-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const particles = Array.from({ length: 85 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2.8 + 1.2,
    speedY: Math.random() * 1.6 + 0.7,
    driftX: (Math.random() - 0.5) * 0.6,
    alpha: Math.random() * 0.65 + 0.35
  }));

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
      ctx.shadowBlur = 8;
      ctx.shadowColor = '#ffffff';
      ctx.fill();

      p.y += p.speedY;
      p.x += p.driftX;

      if (p.y > canvas.height) {
        p.y = -5;
        p.x = Math.random() * canvas.width;
      }
      if (p.x > canvas.width) p.x = 0;
      if (p.x < 0) p.x = canvas.width;
    });
    requestAnimationFrame(animate);
  }
  animate();
}

// 2. Video 2 Style: Circular Ring 0% -> 100% Reveal into Round Login Portal
function runCircularRevealIntro() {
  const ring = document.getElementById('ring-progress');
  const pctText = document.getElementById('ring-percent');
  const intro = document.getElementById('circle-intro');
  const portal = document.getElementById('circular-portal');
  const circumference = 326.7;

  let pct = 0;
  const timer = setInterval(() => {
    pct += 4;
    if (pct > 100) pct = 100;
    const offset = circumference - (pct / 100) * circumference;
    ring.style.strokeDashoffset = offset;
    pctText.textContent = pct + '%';

    if (pct === 100) {
      clearInterval(timer);
      setTimeout(() => {
        intro.classList.add('fade-out');
        portal.classList.add('revealed');
      }, 220);
    }
  }, 30);
}

// 3. Setup Jumping Letters Wave + Animations on Load
window.addEventListener('DOMContentLoaded', () => {
  startFallingWhiteParticles();
  runCircularRevealIntro();

  document.querySelectorAll('.jump-text').forEach(el => {
    const rawText = el.getAttribute('data-text') || el.textContent;
    el.innerHTML = '';
    [...rawText].forEach((ch, idx) => {
      const span = document.createElement('span');
      span.className = 'jump-char';
      span.textContent = ch === ' ' ? '\u00A0' : ch;
      span.style.animationDelay = `${idx * 0.07}s`;
      el.appendChild(span);
    });
  });

  renderQuiz();
});

// Prevent clicking top menu before login
function goToSection(id) {
  if (!isAuthenticated) {
    alert("Please Log in or Register first to enter SafeCheck!");
    return;
  }
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

// Switch between Login and Register cards
function toggleAuthCard(type) {
  document.getElementById('login-card').classList.toggle('hidden', type !== 'login');
  document.getElementById('register-card').classList.toggle('hidden', type !== 'register');
}

// 4. Smart Dodging Login Button
const emailIn = document.getElementById('login-email');
const passIn = document.getElementById('login-pass');
const shyBtn = document.getElementById('shy-btn');
const arena = document.getElementById('btn-arena');

function checkLoginFields() {
  const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailIn.value.trim());
  const okPass = passIn.value.trim().length >= 8;

  document.getElementById('email-tick').classList.toggle('show', okEmail);
  document.getElementById('email-box').classList.toggle('valid', okEmail);
  document.getElementById('pass-tick').classList.toggle('show', okPass);
  document.getElementById('pass-box').classList.toggle('valid', okPass);

  const score = (okEmail ? 1 : 0) + (okPass ? 1 : 0);
  document.getElementById('bar1').classList.toggle('filled', score >= 1);
  document.getElementById('bar2').classList.toggle('filled', score === 2);

  if (score === 0) {
    shyBtn.classList.remove('ready');
    document.getElementById('bar-text').textContent = "0/2 Fill the form. Until then, it runs.";
    document.getElementById('shy-msg').textContent = "The button is shy. Fill the form and it might stop running.";
  } else if (score === 1) {
    shyBtn.classList.remove('ready');
    document.getElementById('bar-text').textContent = "1/2 It's getting tired...";
    document.getElementById('shy-msg').textContent = "Halfway there! Complete the other field to catch it.";
  } else {
    shyBtn.classList.add('ready');
    shyBtn.style.left = "50%";
    shyBtn.style.top = "50%";
    document.getElementById('bar-text').textContent = "2/2 Fine. It stays put now.";
    document.getElementById('shy-msg').textContent = "You caught it! Click Log in to enter SafeCheck.";
  }
  return score === 2;
}

function runAwayButton() {
  if (checkLoginFields()) return;
  const aRect = arena.getBoundingClientRect();
  const bRect = shyBtn.getBoundingClientRect();
  const maxX = aRect.width - bRect.width - 14;
  const maxY = aRect.height - bRect.height - 10;
  shyBtn.style.left = Math.max(bRect.width / 2 + 8, Math.random() * maxX + bRect.width / 2) + "px";
  shyBtn.style.top = Math.max(bRect.height / 2 + 6, Math.random() * maxY + bRect.height / 2) + "px";
}

emailIn.addEventListener('input', checkLoginFields);
passIn.addEventListener('input', checkLoginFields);
shyBtn.addEventListener('mouseenter', runAwayButton);

// Enter website cleanly WITHOUT showing User ID at top
function enterWebsite() {
  isAuthenticated = true;
  document.getElementById('auth-screen').classList.add('hidden');
  document.getElementById('main-website').classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function submitLogin(e) {
  e.preventDefault();
  if (!checkLoginFields()) {
    runAwayButton();
    return;
  }
  shyBtn.textContent = "✓ Entering SafeCheck...";
  setTimeout(() => {
    enterWebsite();
  }, 600);
}

function submitRegister(e) {
  e.preventDefault();
  const p1 = document.getElementById('reg-pass').value;
  const p2 = document.getElementById('reg-confirm').value;

  if (p1 !== p2) {
    alert("Create Password and Confirm Password do not match!");
    return;
  }
  enterWebsite();
}

// 5. Quick Scam Check Tool (Phone Number + Keyword Detection)
const scamNumbersDB = {
  "923008492019": "International VoIP number impersonating Police/CBI in Digital Arrest scams.",
  "919876500000": "Reported fake KYC & bank account block scam number.",
  "18008899999": "Fake bank customer care number used in UPI refund traps."
};

function setPreset(text) {
  document.getElementById('scam-text').value = text;
  verifyScam();
}

function clearChecker() {
  document.getElementById('scam-text').value = '';
  document.getElementById('scam-result').classList.add('hidden');
}

function verifyScam() {
  const input = document.getElementById('scam-text').value.trim();
  const resBox = document.getElementById('scam-result');
  if (!input) return;

  const lower = input.toLowerCase();
  const digits = input.replace(/\D/g, '');
  const hasPhone = /(\+?\d[\d\s\-]{7,15}\d)/.test(input);

  let level = 'safe';
  let title = '✅ LOW RISK: Standard Informational Message';
  let msg = 'No immediate scam triggers found. Still remember: never share OTPs, UPI PINs, or click unknown links.';

  for (const num in scamNumbersDB) {
    if (digits.includes(num)) {
      level = 'danger';
      title = '🚨 HIGH RISK: Reported Scam Phone Number!';
      msg = `<strong>Alert:</strong> ${scamNumbersDB[num]}<br>Block this number immediately and do not respond.`;
      break;
    }
  }

  if (level === 'safe' && /^\+(92|880|234|855|84|62|44|1)\b/.test(input)) {
    level = 'danger';
    title = '🚨 HIGH RISK: Foreign VoIP Caller Impersonation!';
    msg = 'Indian Police, CBI, Customs, and Banks NEVER call from foreign country codes (+92, +880, +44, +1). Hang up immediately.';
  } else if (
    level === 'safe' &&
    (lower.includes('.apk') ||
      lower.includes('qr') ||
      lower.includes('upi pin') ||
      lower.includes('digital arrest') ||
      lower.includes('telegram') ||
      lower.includes('otp') ||
      lower.includes('kyc') ||
      lower.includes('disconnected'))
  ) {
    level = 'danger';
    title = '🚨 DANGER: High-Probability Online Scam!';
    msg = '• Never scan a QR code or enter UPI PIN to <strong>receive</strong> money.<br>• Never install <strong>.apk</strong> files sent on WhatsApp.<br>• Police never do "Digital Arrest" on video calls.';
  } else if (level === 'safe' && hasPhone && digits.length >= 10) {
    level = 'warn';
    title = '⚠️ CAUTION: Unverified Phone Number';
    msg = 'This number is not in our verified official directory. Official banks and courier agencies do not ask for OTPs or screen-sharing from personal 10-digit mobile numbers.';
  }

  resBox.className = `result-box result-${level}`;
  resBox.innerHTML = `<h4>${title}</h4><p style="margin-top:6px;">${msg}</p>`;
  resBox.classList.remove('hidden');
}

// 6. Auto-Redirect 5-Question Family Safety Quiz (No Next Button)
const easyQuiz = [
  {
    q: "1. Someone sends a QR code on WhatsApp and says 'Scan this to get ₹2,000'. What should you do?",
    opts: [
      "Scan the QR code and enter UPI PIN",
      "Say NO — You never scan a QR code or enter PIN to receive money"
    ],
    ans: 1,
    explain: "Simple Rule: QR code and UPI PIN are ONLY used to SEND money out of your account, never to receive money."
  },
  {
    q: "2. A stranger calls on WhatsApp video wearing a Police uniform and says you are under 'Digital Arrest'. Is this real?",
    opts: [
      "NO — Police never do 'Digital Arrest' on video calls. Cut the call!",
      "YES — Stay on video call and pay money"
    ],
    ans: 0,
    explain: "Simple Rule: There is NO law called 'Digital Arrest' in India. Real police never ask for money on WhatsApp video calls."
  },
  {
    q: "3. You receive a file named 'Wedding_Card.apk' or 'Bank_KYC.apk' on WhatsApp. Should you open it?",
    opts: [
      "Yes, open and install it",
      "No, delete it — .apk files are fake apps that steal bank OTPs"
    ],
    ans: 1,
    explain: "Simple Rule: Real wedding cards or bank notices are PDF/Images, never .apk files. Installing .apk files lets hackers read your SMS OTPs."
  },
  {
    q: "4. A Telegram message offers ₹200 for liking a video, then asks you to deposit ₹5,000 for bigger tasks. What is it?",
    opts: [
      "A Fake Task Scam — real jobs pay you, they never ask for your money",
      "An easy work-from-home job"
    ],
    ans: 0,
    explain: "Simple Rule: Scammers give small money first to gain trust, then steal large amounts in 'prepaid tasks'."
  },
  {
    q: "5. If someone loses money in an online scam, which helpline number should we call immediately?",
    opts: [
      "Call 1930 immediately (within 1 hour)",
      "Wait for one week"
    ],
    ans: 0,
    explain: "Simple Rule: Calling 1930 within the first 1 hour (Golden Hour) helps Cyber Police freeze the scammer's bank account."
  }
];

let qIdx = 0;
let qScore = 0;

function renderQuiz() {
  const box = document.getElementById('quiz-container');
  if (!box) return;

  if (qIdx >= easyQuiz.length) {
    box.innerHTML = `
      <div style="text-align:center; padding: 18px 0;">
        <div style="font-size:3rem; margin-bottom:10px;">🏆</div>
        <h3 style="font-size:1.55rem; color:#0B132B;">Your Family Safety Score: ${qScore} / ${easyQuiz.length}</h3>
        <p style="color:#475569; margin:10px 0 22px;">You now know all 5 Golden Rules to protect your parents, grandparents, and friends!</p>
        <button class="btn-trust" onclick="resetEasyQuiz()">🔄 Play Again</button>
      </div>
    `;
    return;
  }

  const item = easyQuiz[qIdx];
  document.getElementById('q-counter').textContent = `Question ${qIdx + 1} of ${easyQuiz.length}`;
  document.getElementById('q-score').textContent = `Score: ${qScore}`;
  document.getElementById('q-progress').style.width = `${((qIdx + 1) / easyQuiz.length) * 100}%`;
  document.getElementById('q-text').textContent = item.q;
  document.getElementById('q-feedback').classList.add('hidden');

  const letters = ['A', 'B'];
  const optBox = document.getElementById('q-options');
  optBox.innerHTML = '';

  item.opts.forEach((txt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.innerHTML = `<span class="opt-letter">${letters[i]}</span><span>${txt}</span>`;
    btn.onclick = () => selectQuizOpt(i);
    optBox.appendChild(btn);
  });
}

function selectQuizOpt(choice) {
  const item = easyQuiz[qIdx];
  const fb = document.getElementById('q-feedback');
  document.querySelectorAll('.option-btn').forEach(b => b.disabled = true);

  if (choice === item.ans) {
    qScore++;
    fb.style.background = '#ECFDF5';
    fb.style.border = '1px solid #059669';
    fb.style.color = '#065F46';
    fb.innerHTML = `<strong>✅ Correct!</strong> ${item.explain} <br><small style="color:#2563EB; font-weight:700;">Moving to next question automatically...</small>`;
  } else {
    fb.style.background = '#FEF2F2';
    fb.style.border = '1px solid #DC2626';
    fb.style.color = '#991B1B';
    fb.innerHTML = `<strong>❌ Not Quite!</strong> ${item.explain} <br><small style="color:#2563EB; font-weight:700;">Moving to next question automatically...</small>`;
  }
  fb.classList.remove('hidden');

  setTimeout(() => {
    qIdx++;
    renderQuiz();
  }, 1800);
}

function resetEasyQuiz() {
  qIdx = 0;
  qScore = 0;
  document.getElementById('quiz-container').innerHTML = `
    <div class="quiz-meta">
      <span id="q-counter">Question 1 of 5</span>
      <span id="q-score">Score: 0</span>
    </div>
    <div class="progress-track">
      <div class="progress-fill" id="q-progress" style="width: 20%;"></div>
    </div>
    <h3 id="q-text"></h3>
    <div id="q-options" class="options-list"></div>
    <div id="q-feedback" class="quiz-feedback hidden"></div>
  `;
  renderQuiz();
}
