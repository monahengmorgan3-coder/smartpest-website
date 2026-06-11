/* ============ PestBot — Smart Pest Solutions chatbot ============ */
(function chatbot() {
  const fab = document.getElementById('chatFab');
  const win = document.getElementById('chatWindow');
  const closeBtn = document.getElementById('chatClose');
  const body = document.getElementById('chatBody');
  const chips = document.getElementById('chatChips');
  const form = document.getElementById('chatForm');
  const input = document.getElementById('chatText');

  const CONTACT =
    '📞 Call: +266 6914 1413\n' +
    '💬 WhatsApp: +266 6313 3336\n' +
    '✉️ Email: smartpestsolutions1413@gmail.com\n' +
    '📍 Ha Mabote, next to Spinning Wheel Complex, Maseru, Lesotho';

  /* knowledge base: [keywords[], reply, follow-up chips[]] */
  const KB = [
    {
      keys: ['hello', 'hi', 'hey', 'dumela', 'lumela', 'good morning', 'good afternoon', 'good evening'],
      reply: 'Lumela! 👋 Welcome to Smart Pest Solutions — Lesotho\'s proudly Basotho-owned pest control and hygiene company. How can I help you today?',
      chips: ['Our services', 'Get a quote', 'Pest problem', 'Contact info']
    },
    {
      keys: ['service', 'what do you do', 'offer', 'help with'],
      reply: 'We offer four main service lines:\n\n🐜 Pest Control — residential & commercial (rodents, cockroaches, termites, ants, flies, wasps, birds, mosquitoes)\n🌿 Weed Control — herbicides for lawns, pavements, farms & industrial sites\n🧼 Cleaning & Disinfection — offices, homes, post-construction, schools & clinics\n🧪 Chemical Products — rodenticides, herbicides, insecticides & toilet chemicals for sale\n\nWhich one interests you?',
      chips: ['Pest control', 'Weed control', 'Cleaning', 'Chemical products']
    },
    {
      keys: ['pest control', 'pest', 'infestation', 'exterminat'],
      reply: 'Our Pest Control covers:\n\n• Residential & commercial properties\n• Rodent, cockroach, termite & ant treatment\n• Fly, wasp, gull, bird & mosquito control\n• Seasonal programs: Summer (insects & rodents), Fall (prevention & baiting), Winter (indoor monitoring), Spring (lawn care & barriers)\n\nWe start with a free property assessment. Want to book one?',
      chips: ['Get a quote', 'Is it safe?', 'Contact info']
    },
    {
      keys: ['cockroach', 'roach', 'rodent', 'rat', 'mice', 'mouse', 'termite', 'ant', 'mosquito', 'fly', 'flies', 'wasp', 'bird', 'bedbug', 'bed bug'],
      reply: 'We treat that! 🎯 Our certified technicians handle rodents, cockroaches, termites, ants, flies, wasps, birds, mosquitoes and more — using safe, non-intrusive methods like baiting and fogging (no liquid chemicals indoors).\n\nFirst step is a free assessment of your property so we can identify sources and breeding areas.',
      chips: ['Get a quote', 'Is it safe?', 'How it works']
    },
    {
      keys: ['weed', 'herbicide', 'lawn', 'grass', 'tree destruction'],
      reply: 'Our Weed Control Services include:\n\n• Herbicide application for lawns, pavements & open grounds\n• Agricultural and industrial weed treatment\n• Tree destruction, broadleaf weeds, annual & perennial weeds\n\nWe also sell ready-to-use herbicides if you prefer DIY. 🌿',
      chips: ['Get a quote', 'Chemical products', 'Contact info']
    },
    {
      keys: ['clean', 'disinfect', 'sanitiz', 'covid', 'deep clean'],
      reply: 'Our Cleaning & Disinfection Services:\n\n• Office and residential cleaning\n• Post-construction cleaning\n• High-touch surface disinfection (COVID-19 protocols)\n• Deep cleaning & sanitization for schools, clinics and commercial premises 🧼',
      chips: ['Get a quote', 'Contact info']
    },
    {
      keys: ['chemical', 'product', 'buy', 'rodenticide', 'insecticide', 'toilet', 'pit', 'smell', 'blockage'],
      reply: 'We produce and sell ready-to-use chemical solutions:\n\n🧪 Rodenticides — ready-to-use bait packs\n🌿 Herbicides — for broadleaf & grass weeds\n🐜 Insecticides — indoor & outdoor use\n🚽 Full Pit Toilet Chemicals — breaks down waste & reduces smell\n🌬️ Bad Smell Toilet Chemicals — odor control & freshness boosters\n🔧 Toilet Blockage Solutions — de-blocking & flow enhancers\n\nContact us for pricing and availability!',
      chips: ['Contact info', 'Get a quote']
    },
    {
      keys: ['price', 'cost', 'quote', 'how much', 'charge', 'fee'],
      reply: 'Pricing depends on your property size and the type of treatment needed, so we start with a FREE on-site assessment — no obligation. 📋\n\nFor a fast quote, send us a message on WhatsApp (+266 6313 3336) or use the "Request a Free Quote" form on this page.',
      chips: ['Open WhatsApp', 'How to pay', 'Our services']
    },
    {
      keys: ['pay', 'payment', 'bank', 'eft', 'transfer', 'deposit', 'mpesa', 'm-pesa', 'ecocash', 'account number', 'banking', 'invoice'],
      reply: 'You can pay us in three easy ways: 💳\n\n🏦 Bank Transfer / EFT — directly into our business account\n📲 M-Pesa (Vodacom Lesotho)\n💸 EcoCash (Econet Telecom Lesotho)\n\nAll the account details are in the "Make a Payment" section of this page. After paying, please send your proof of payment to WhatsApp +266 6313 3336 so we can confirm it and issue your receipt. 🧾',
      chips: ['How to pay', 'Open WhatsApp', 'Get a quote']
    },
    {
      keys: ['book', 'appointment', 'schedule', 'visit', 'come', 'assessment'],
      reply: 'Great! To book a free assessment:\n\n1️⃣ Call us: +266 6914 1413\n2️⃣ WhatsApp: +266 6313 3336\n3️⃣ Or fill in the quote form on this page\n\nOur inspectors will assess your property, identify infestation sources, and give you a detailed report with a treatment plan. 📋',
      chips: ['Open WhatsApp', 'How it works']
    },
    {
      keys: ['safe', 'safety', 'child', 'kid', 'pet', 'dog', 'cat', 'danger', 'toxic', 'health'],
      reply: 'Safety is our highest priority. 🛡️\n\n• We avoid liquid chemicals indoors — we use safer baiting and fogging methods\n• Indoor bait stations keep rodenticides controlled and out of reach\n• Our team always wears full PPE\n• We provide Material Safety Data Sheets (MSDS) for every chemical used\n• Treated areas are clearly marked with safe re-entry times\n• Everything complies with national environmental & health regulations',
      chips: ['Our services', 'Get a quote']
    },
    {
      keys: ['how it works', 'process', 'approach', 'steps', 'work'],
      reply: 'Our 5-step quality approach:\n\n1️⃣ Service Assessment — we evaluate your property first\n2️⃣ In-Depth Inspection — finding sources, breeding areas & hygiene gaps\n3️⃣ Treatment — safe, targeted solutions\n4️⃣ Documentation — detailed report, safety guidelines & schedules\n5️⃣ Follow-up — periodic reviews and seasonal programs',
      chips: ['Get a quote', 'Is it safe?']
    },
    {
      keys: ['contact', 'phone', 'email', 'whatsapp', 'number', 'reach', 'call'],
      reply: 'Here\'s how to reach us:\n\n' + CONTACT + '\n\nFind us on LinkedIn, Facebook and X as "Smart Pest Solutions".',
      chips: ['Open WhatsApp', 'Get a quote']
    },
    {
      keys: ['where', 'location', 'address', 'maseru', 'based', 'area', 'lesotho'],
      reply: 'We\'re based at Ha Mabote, next to Spinning Wheel Complex, Maseru 🇱🇸 — and we serve households, businesses and government institutions across Lesotho.',
      chips: ['Contact info', 'Get a quote']
    },
    {
      keys: ['about', 'company', 'who are you', 'basotho', 'registered', 'history'],
      reply: 'Smart Pest Solutions (PTY) LTD is a proudly Basotho-owned company (Reg. No. A2025/24828) specializing in pest control, weed management, cleaning & disinfection, and ready-to-use chemical solutions.\n\nOur mission: effective, safe and sustainable pest control & hygiene solutions that improve the well-being of our clients and communities. 🇱🇸',
      chips: ['Our services', 'Contact info']
    },
    {
      keys: ['contract', 'partner', 'business', 'corporate', 'government', 'benefit', 'incentive'],
      reply: 'Contract clients enjoy exclusive partnership benefits:\n\n✅ Free pest control at homes of key personnel during active contracts\n⚡ Priority scheduling + dedicated support line\n🗂️ Customized service plans for your facilities\n🎓 On-site safety & hygiene training for your team\n📈 Monthly performance reviews\n\nLet\'s talk about a service contract for your organization!',
      chips: ['Contact info', 'Get a quote']
    },
    {
      keys: ['thank', 'thanks', 'great', 'awesome', 'kea leboha'],
      reply: 'Kea leboha! 😊 Happy to help. If you need anything else — services, quotes or bookings — just ask. Have a pest-free day! 🐜🚫',
      chips: ['Our services', 'Contact info']
    },
    {
      keys: ['bye', 'goodbye', 'sala hantle'],
      reply: 'Sala hantle! 👋 Remember — for a pest-free, healthier environment, Smart Pest Solutions is just a call away: +266 6914 1413.',
      chips: ['Contact info']
    }
  ];

  const FALLBACK = {
    reply: 'I\'m not 100% sure about that one 🤔 — but our team definitely is! You can:\n\n' + CONTACT + '\n\nOr try one of these topics:',
    chips: ['Our services', 'Get a quote', 'Is it safe?', 'Contact info']
  };

  /* chip shortcuts that map to KB triggers */
  const CHIP_MAP = {
    'Our services': 'services',
    'Get a quote': 'quote',
    'Pest problem': 'pest control',
    'Pest control': 'pest control',
    'Weed control': 'weed',
    'Cleaning': 'cleaning',
    'Chemical products': 'chemical products',
    'Contact info': 'contact',
    'Is it safe?': 'safety',
    'How it works': 'how it works',
    'Open WhatsApp': '__whatsapp__',
    'How to pay': '__payments__'
  };

  function addMsg(text, who) {
    const div = document.createElement('div');
    div.className = 'msg ' + who;
    div.textContent = text;
    body.appendChild(div);
    body.scrollTop = body.scrollHeight;
    return div;
  }

  function showTyping() {
    const div = document.createElement('div');
    div.className = 'msg bot';
    div.innerHTML = '<span class="typing"><i></i><i></i><i></i></span>';
    body.appendChild(div);
    body.scrollTop = body.scrollHeight;
    return div;
  }

  function setChips(list) {
    chips.innerHTML = '';
    (list || []).forEach(label => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = label;
      b.addEventListener('click', () => handleInput(label, true));
      chips.appendChild(b);
    });
  }

  function findAnswer(text) {
    const q = text.toLowerCase();
    let best = null, bestScore = 0;
    for (const item of KB) {
      let score = 0;
      for (const k of item.keys) {
        if (q.includes(k)) score += k.length; // longer keyword = stronger match
      }
      if (score > bestScore) { bestScore = score; best = item; }
    }
    return best || FALLBACK;
  }

  function handleInput(text, isChip) {
    const mapped = isChip ? (CHIP_MAP[text] || text) : text;
    if (mapped === '__whatsapp__') {
      addMsg(text, 'user');
      window.open('https://wa.me/26663133336?text=' +
        encodeURIComponent('Hello Smart Pest Solutions! I\'d like to enquire about your services.'), '_blank');
      const t = showTyping();
      setTimeout(() => {
        t.remove();
        addMsg('Opening WhatsApp for you… 💬 If it didn\'t open, message us directly at +266 6313 3336.', 'bot');
        setChips(['Our services', 'Contact info']);
      }, 600);
      return;
    }
    if (mapped === '__payments__') {
      addMsg(text, 'user');
      document.getElementById('payments').scrollIntoView({ behavior: 'smooth' });
      const t = showTyping();
      setTimeout(() => {
        t.remove();
        addMsg('Taking you to the "Make a Payment" section… 💳 You\'ll find our bank, M-Pesa and EcoCash details there, plus a form to send us your proof of payment.', 'bot');
        setChips(['Open WhatsApp', 'Get a quote']);
      }, 600);
      return;
    }
    addMsg(text, 'user');
    setChips([]);
    const t = showTyping();
    const ans = findAnswer(mapped);
    setTimeout(() => {
      t.remove();
      addMsg(ans.reply, 'bot');
      setChips(ans.chips);
    }, 650 + Math.random() * 500);
  }

  /* open / close */
  let greeted = false;
  function openChat() {
    win.classList.add('open');
    win.setAttribute('aria-hidden', 'false');
    if (!greeted) {
      greeted = true;
      const t = showTyping();
      setTimeout(() => {
        t.remove();
        addMsg('Lumela! 👋 I\'m PestBot, the Smart Pest Solutions assistant.\n\nI can tell you about our services, pricing, safety practices, or help you book a free assessment. What would you like to know?', 'bot');
        setChips(['Our services', 'Get a quote', 'Pest problem', 'Contact info']);
      }, 700);
    }
    input.focus();
  }
  fab.addEventListener('click', () => win.classList.contains('open')
    ? (win.classList.remove('open'), win.setAttribute('aria-hidden', 'true'))
    : openChat());
  closeBtn.addEventListener('click', () => {
    win.classList.remove('open');
    win.setAttribute('aria-hidden', 'true');
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const v = input.value.trim();
    if (!v) return;
    input.value = '';
    handleInput(v, false);
  });
})();
