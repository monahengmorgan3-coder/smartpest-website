/* ============ Payments — Smart Pest Solutions ============ */

/* =====================================================================
   OWNER SETUP — this is the ONLY place you need to edit.

   Replace every value that says 'ADD ...' with your real business
   payment details. Any detail left as 'ADD ...' is hidden from
   visitors and shown as "contact us for details" until you fill it in.
   ===================================================================== */
const PAYMENT_CONFIG = {
  whatsappNumber: '26663133336', // where proof-of-payment messages go (no +)
  currencySymbol: 'M',           // Lesotho Loti (Maloti)
  methods: [
    {
      icon: '🏦',
      name: 'Bank Transfer / EFT',
      tag: 'Best for invoices & contracts',
      details: [
        { label: 'Bank',           value: 'ADD YOUR BANK NAME' },
        { label: 'Account Name',   value: 'Smart Pest Solutions (PTY) LTD', copy: true },
        { label: 'Account Number', value: 'ADD YOUR ACCOUNT NUMBER', copy: true },
        { label: 'Branch Code',    value: 'ADD YOUR BRANCH CODE', copy: true }
      ],
      note: 'Please use your invoice number (or your name) as the payment reference.'
    },
    {
      icon: '📲',
      name: 'M-Pesa',
      tag: 'Vodacom Lesotho',
      details: [
        { label: 'Registered Name', value: 'Smart Pest Solutions' },
        { label: 'M-Pesa Number',   value: 'ADD YOUR M-PESA NUMBER', copy: true }
      ],
      note: 'Send the exact amount, then forward us the confirmation SMS as proof.'
    },
    {
      icon: '💸',
      name: 'EcoCash',
      tag: 'Econet Telecom Lesotho',
      details: [
        { label: 'Registered Name', value: 'Smart Pest Solutions' },
        { label: 'EcoCash Number',  value: 'ADD YOUR ECOCASH NUMBER', copy: true }
      ],
      note: 'Send the exact amount, then forward us the confirmation SMS as proof.'
    }
  ]
};

(function payments() {
  const grid = document.getElementById('payMethods');
  const methodSelect = document.getElementById('pMethod');
  if (!grid || !methodSelect) return;

  const isPlaceholder = v => !v || /^ADD\s/i.test(v);
  const missing = [];

  /* ---------- render method cards ---------- */
  PAYMENT_CONFIG.methods.forEach(m => {
    const card = document.createElement('article');
    card.className = 'pay-card tilt-card reveal';

    const rows = m.details.map(d => {
      if (isPlaceholder(d.value)) {
        missing.push(`${m.name} → ${d.label}`);
        return `<div class="pay-row"><b>${d.label}</b>` +
               `<span class="pay-val pay-pending">contact us for details</span></div>`;
      }
      const copyBtn = d.copy
        ? `<button type="button" class="copy-btn" data-copy="${d.value}">Copy</button>`
        : '';
      return `<div class="pay-row"><b>${d.label}</b>` +
             `<span class="pay-val-wrap"><span class="pay-val">${d.value}</span>${copyBtn}</span></div>`;
    }).join('');

    card.innerHTML =
      `<div class="pay-head"><span class="pay-icon">${m.icon}</span>` +
      `<div><h3>${m.name}</h3><small class="pay-tag">${m.tag}</small></div></div>` +
      rows +
      `<p class="pay-note">${m.note}</p>`;
    grid.appendChild(card);

    const opt = document.createElement('option');
    opt.textContent = m.name;
    methodSelect.appendChild(opt);
  });

  if (missing.length) {
    console.warn('[Smart Pest Solutions] Payment details still to be added in payments.js:\n• ' +
      missing.join('\n• '));
  }

  /* ---------- copy account numbers ---------- */
  grid.addEventListener('click', e => {
    const btn = e.target.closest('.copy-btn');
    if (!btn || !navigator.clipboard) return;
    navigator.clipboard.writeText(btn.dataset.copy).then(() => {
      btn.textContent = 'Copied ✓';
      setTimeout(() => { btn.textContent = 'Copy'; }, 1600);
    });
  });

  /* ---------- proof-of-payment form → WhatsApp ---------- */
  document.getElementById('payForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('pName').value.trim();
    const ref = document.getElementById('pRef').value.trim();
    const amount = document.getElementById('pAmount').value.trim();
    const method = methodSelect.value;
    const text =
      `Hello Smart Pest Solutions! I have made a payment. 🧾%0A` +
      `Name: ${encodeURIComponent(name)}%0A` +
      `Method: ${encodeURIComponent(method)}%0A` +
      `Amount: ${encodeURIComponent(PAYMENT_CONFIG.currencySymbol + ' ' + amount)}%0A` +
      (ref ? `Reference: ${encodeURIComponent(ref)}%0A` : '') +
      `I am attaching my proof of payment.`;
    window.open(`https://wa.me/${PAYMENT_CONFIG.whatsappNumber}?text=${text}`, '_blank');
  });
})();
