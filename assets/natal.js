import { WHATSAPP } from './menu.js?v=202612090815';

const $ = (s, r = document) => r.querySelector(s);
const brl = n => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function track(ev, params) { try { if (typeof window.fbq === 'function') window.fbq('track', ev, params || {}); } catch {} }
function trackCustom(ev, params) { try { if (typeof window.fbq === 'function') window.fbq('trackCustom', ev, params || {}); } catch {} }

const ICON = {
  arrow: '<svg class="arrow" viewBox="0 0 12 12" aria-hidden="true"><path d="M1 6h8"/><path d="M4.5 2.5 8 6l-3.5 3.5"/></svg>',
  back: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10.5 3.5 6 8l4.5 4.5"/></svg>',
  minus: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10"/></svg>',
  plus: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M8 3v10"/></svg>',
  wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.2Z"/></svg>',
};

const NATAL_PRICE = 130;
const NATAL_WEIGHT = '1,750 kg';
const NATAL_SERVINGS = '12 a 14 porções';

const COLOMBAS = [
  {
    id: 'dois-amores',
    name: 'Dois Amores',
    img: 'assets/natal/colomba-dois-amores.webp',
    desc: 'Recheio cremoso de chocolate e creme de Leite Ninho, finalizada com granulé de chocolate nobre e decoração de morangos frescos.',
  },
  {
    id: 'ninho-morango',
    name: 'Ninho com Geleia de Morangos',
    img: 'assets/natal/colomba-ninho-morango.webp',
    desc: 'Recheio generoso de creme de Leite Ninho com nossa geleia artesanal de morangos, cobertura de chantilly cremoso e morangos frescos.',
  },
  {
    id: 'delicia-abacaxi',
    name: 'Delícia de Abacaxi',
    img: 'assets/natal/colomba-delicia-abacaxi.webp',
    desc: 'Combinação leve e irresistível de geleia artesanal de abacaxi com creme de Leite Ninho, finalizada com chantilly cremoso.',
  },
  {
    id: 'maracuja-chocolate',
    name: 'Maracujá com Chocolate',
    img: 'assets/natal/colomba-maracuja-chocolate.webp',
    desc: 'Equilíbrio perfeito entre o creme de chocolate e a geleia artesanal de maracujá, finalizada com decoração especial em creme de chocolate.',
  },
];

const byId = id => COLOMBAS.find(c => c.id === id) || null;

const todayIso = (() => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
})();

function fmtDate(iso) {
  const [y, m, dd] = iso.split('-').map(Number);
  return new Date(y, m - 1, dd).toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: '2-digit' });
}

const state = {
  selectedId: null,
  qty: 1,
  calYear: new Date().getFullYear(),
  calMonth: new Date().getMonth(),
  dateIso: '',
  rua: '',
  numero: '',
  bairro: '',
};

function buildCalendarHtml() {
  const { calYear: year, calMonth: month, dateIso: selectedIso } = state;
  const first = new Date(year, month, 1);
  const startDow = first.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthLabel = first.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
  const now = new Date();
  const minYm = now.getFullYear() * 12 + now.getMonth();
  const curYm = year * 12 + month;
  const maxYm = minYm + 2;

  let cells = '';
  for (let i = 0; i < startDow; i++) cells += '<span></span>';
  for (let d = 1; d <= daysInMonth; d++) {
    const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const past = iso < todayIso;
    const festive = month === 11 && (d === 24 || d === 25);
    const sel = iso === selectedIso;
    cells += `<button type="button" class="cal__day${festive ? ' cal__day--festive' : ''}${sel ? ' is-selected' : ''}" data-cal-date="${iso}"${past ? ' disabled' : ''} aria-pressed="${sel ? 'true' : 'false'}">${d}</button>`;
  }

  return `<div class="cal">
    <div class="cal__top">
      <span class="cal__month">${esc(monthLabel)}</span>
      <div class="cal__nav">
        <button type="button" data-cal-prev aria-label="Mês anterior"${curYm <= minYm ? ' disabled' : ''}>‹</button>
        <button type="button" data-cal-next aria-label="Próximo mês"${curYm >= maxYm ? ' disabled' : ''}>›</button>
      </div>
    </div>
    <div class="cal__wdays" aria-hidden="true"><span>D</span><span>S</span><span>T</span><span>Q</span><span>Q</span><span>S</span><span>S</span></div>
    <div class="cal__days">${cells}</div>
    <div class="cal__chosen${selectedIso ? '' : ' cal__chosen--empty'}">${selectedIso ? `Data de entrega selecionada: ${esc(fmtDate(selectedIso))}` : 'Toque em um dia do calendário para escolher a data de entrega'}</div>
  </div>`;
}

function isReady() {
  return Boolean(
    state.selectedId &&
    state.dateIso &&
    state.rua.trim() &&
    state.numero.trim() &&
    state.bairro.trim()
  );
}

function buildWaUrl() {
  const c = byId(state.selectedId);
  if (!c) return '#';
  const total = NATAL_PRICE * state.qty;
  const lines = [
    'Olá, Cariri Sucré! 🎄 Quero fazer uma *Encomenda de Natal*:',
    '',
    `*Colomba de Sobremesa:* ${c.name}`,
    `• Quantidade: ${state.qty} unidade${state.qty > 1 ? 's' : ''}`,
    `• Peso / Rendimento: ${NATAL_WEIGHT} (${NATAL_SERVINGS})`,
    `• Valor: ${brl(total)}`,
    '',
    `*Data de entrega:* ${fmtDate(state.dateIso)}`,
    `*Endereço:* ${state.rua.trim()}, nº ${state.numero.trim()} — Bairro ${state.bairro.trim()}`,
  ];
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join('\n'))}`;
}

function renderCta() {
  const slot = $('[data-natal-cta]');
  if (!slot) return;
  if (isReady()) {
    const total = NATAL_PRICE * state.qty;
    slot.innerHTML = `<div class="natal-wa-wrap">
      <a class="btn btn--wa" href="${buildWaUrl()}" target="_blank" rel="noopener" data-natal-send>
        ${ICON.wa}
        <span>Enviar encomenda no WhatsApp · ${brl(total)}</span>
      </a>
      <p class="natal-wa-note">Suas informações já vão preenchidas direto para o WhatsApp da Cariri Sucré.</p>
    </div>`;
  } else {
    const missing = [];
    if (!state.dateIso) missing.push('data de entrega');
    if (!state.rua.trim()) missing.push('nome da rua');
    if (!state.numero.trim()) missing.push('número');
    if (!state.bairro.trim()) missing.push('bairro');
    slot.innerHTML = `<p class="natal-pending">Preencha <b>${esc(missing.join(', '))}</b> acima para liberar o botão do WhatsApp.</p>`;
  }
}

function render() {
  const app = $('#natal-app');
  const sel = byId(state.selectedId);

  if (!sel) {
    app.innerHTML = `
      <section class="natal-hero">
        <div class="natal-wrap natal-hero__in">
          <div>
            <span class="natal-kicker">✦ Edição Especial de Natal · Cariri Sucré</span>
            <h1>Colombas de Sobremesa</h1>
            <p class="natal-hero__sub">Escolha o sabor da sua Colomba artesanal para a ceia. Toque no sabor desejado para agendar a entrega.</p>
          </div>
          <div class="natal-specs" aria-label="Informações das Colombas">
            <span class="natal-spec"><b>${brl(NATAL_PRICE)}</b> cada</span>
            <span class="natal-spec"><b>${NATAL_WEIGHT}</b></span>
            <span class="natal-spec">Serve <b>${NATAL_SERVINGS}</b></span>
          </div>
        </div>
      </section>

      <section class="natal-showcase" aria-label="Sabores de Colomba de Sobremesa">
        <div class="natal-wrap">
          <div class="natal-grid">
            ${COLOMBAS.map(c => `
              <article class="colomba" data-pick="${c.id}">
                <div class="colomba__photo">
                  <img src="${c.img}" alt="Colomba de Sobremesa ${esc(c.name)}" width="540" height="960">
                  <span class="colomba__price">${brl(NATAL_PRICE)}</span>
                </div>
                <div class="colomba__body">
                  <h2 class="colomba__name">${esc(c.name)}</h2>
                  <p class="colomba__desc">${esc(c.desc)}</p>
                  <span class="colomba__meta">${NATAL_WEIGHT} · Serve ${NATAL_SERVINGS}</span>
                  <div class="colomba__cta">
                    <button class="btn btn--red" type="button" data-pick="${c.id}">Escolher este sabor ${ICON.arrow}</button>
                  </div>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>
    `;
    return;
  }

  const total = NATAL_PRICE * state.qty;
  app.innerHTML = `
    <section class="order-section">
      <div class="natal-wrap">
        <div class="order-topbar">
          <button class="order-back" type="button" data-back-list>${ICON.back}<span>Ver todos os sabores</span></button>
          <span class="order-steps-pill">Sabor escolhido · Falta data e endereço</span>
        </div>

        <div class="order-layout">
          <aside class="summary-card">
            <div class="summary-card__photo">
              <img src="${sel.img}" alt="Colomba de Sobremesa ${esc(sel.name)}" width="540" height="960">
              <span class="summary-card__badge">Colomba de Natal</span>
            </div>
            <div class="summary-card__body">
              <h1 class="summary-card__name">${esc(sel.name)}</h1>
              <p class="summary-card__desc">${esc(sel.desc)}</p>
              <span class="summary-card__specs">${NATAL_WEIGHT} · Serve ${NATAL_SERVINGS}</span>
              <div class="summary-card__qty-row">
                <div>
                  <span class="summary-card__total-label">Valor total</span>
                  <div class="summary-card__total" data-natal-total>${brl(total)}</div>
                </div>
                <div class="stepper" role="group" aria-label="Quantidade de Colombas">
                  <button type="button" data-qty="-1" aria-label="Diminuir quantidade">${ICON.minus}</button>
                  <output aria-live="polite" data-qty-val>${state.qty}</output>
                  <button type="button" data-qty="1" aria-label="Aumentar quantidade">${ICON.plus}</button>
                </div>
              </div>
            </div>
          </aside>

          <div class="order-form-col">
            <div class="step-card">
              <div class="step-card__head"><span class="step-card__num">1</span><h2>Escolha a data de entrega</h2></div>
              <div data-natal-cal>${buildCalendarHtml()}</div>
            </div>

            <div class="step-card">
              <div class="step-card__head"><span class="step-card__num">2</span><h2>Endereço de entrega</h2></div>
              <div class="addr-grid">
                <div class="addr-row">
                  <div class="field">
                    <label for="natal-rua">Nome da rua *</label>
                    <input id="natal-rua" name="rua" type="text" autocomplete="street-address" placeholder="Ex.: Rua São Pedro" value="${esc(state.rua)}" required>
                  </div>
                  <div class="field">
                    <label for="natal-num">Número *</label>
                    <input id="natal-num" name="numero" type="text" placeholder="Ex.: 245" value="${esc(state.numero)}" required>
                  </div>
                </div>
                <div class="field">
                  <label for="natal-bairro">Bairro *</label>
                  <input id="natal-bairro" name="bairro" type="text" placeholder="Ex.: Lagoa Seca, Triângulo, Centro..." value="${esc(state.bairro)}" required>
                </div>
              </div>
            </div>

            <div data-natal-cta></div>
          </div>
        </div>
      </div>
    </section>
  `;
  renderCta();
}

function selectColomba(id, pushUrl = true) {
  const c = byId(id);
  if (!c) return;
  state.selectedId = c.id;
  state.qty = 1;
  track('AddToCart', { content_name: `Colomba ${c.name}`, content_category: 'Natal', content_ids: [c.id], content_type: 'product', value: NATAL_PRICE, currency: 'BRL', num_items: 1 });
  if (pushUrl) {
    const url = new URL(location.href);
    url.searchParams.set('sabor', c.id);
    history.pushState({ sabor: c.id }, '', url);
  }
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showList(pushUrl = true) {
  state.selectedId = null;
  if (pushUrl) {
    const url = new URL(location.href);
    url.searchParams.delete('sabor');
    history.pushState({}, '', url);
  }
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.addEventListener('click', e => {
  const backSite = e.target.closest('[data-back-site]');
  if (backSite) {
    try { sessionStorage.setItem('cs-gate', '1'); } catch {}
    return;
  }

  const pick = e.target.closest('[data-pick]');
  if (pick) {
    selectColomba(pick.dataset.pick, true);
    return;
  }

  const btn = e.target.closest('button, a');
  if (!btn) return;

  if (btn.matches('[data-back-list]')) {
    showList(true);
    return;
  }
  if (btn.matches('[data-qty]')) {
    state.qty = Math.max(1, Math.min(20, state.qty + Number(btn.dataset.qty)));
    const qOut = $('[data-qty-val]');
    const tot = $('[data-natal-total]');
    if (qOut) qOut.textContent = state.qty;
    if (tot) tot.textContent = brl(NATAL_PRICE * state.qty);
    renderCta();
    return;
  }
  if (btn.matches('[data-cal-prev]')) {
    state.calMonth -= 1;
    if (state.calMonth < 0) { state.calMonth = 11; state.calYear -= 1; }
    $('[data-natal-cal]').innerHTML = buildCalendarHtml();
    return;
  }
  if (btn.matches('[data-cal-next]')) {
    state.calMonth += 1;
    if (state.calMonth > 11) { state.calMonth = 0; state.calYear += 1; }
    $('[data-natal-cal]').innerHTML = buildCalendarHtml();
    return;
  }
  if (btn.matches('[data-cal-date]')) {
    state.dateIso = btn.dataset.calDate;
    $('[data-natal-cal]').innerHTML = buildCalendarHtml();
    renderCta();
    return;
  }
  if (btn.matches('[data-natal-send]')) {
    const c = byId(state.selectedId);
    const val = NATAL_PRICE * state.qty;
    track('Schedule', { value: val, currency: 'BRL', scheduled_date: state.dateIso, delivery_mode: 'Entrega' });
    track('Lead', { content_name: `Encomenda Natal - Colomba ${c ? c.name : ''}`, value: val, currency: 'BRL' });
    track('Purchase', { value: val, currency: 'BRL', content_type: 'product', num_items: state.qty });
    trackCustom('EncomendaNatalWhatsApp', { sabor: c ? c.name : '', qtd: state.qty, value: val, data: state.dateIso, bairro: state.bairro.trim() });
  }
});

document.addEventListener('input', e => {
  const el = e.target;
  if (el.id === 'natal-rua') state.rua = el.value;
  else if (el.id === 'natal-num') state.numero = el.value;
  else if (el.id === 'natal-bairro') state.bairro = el.value;
  else return;
  renderCta();
});

window.addEventListener('popstate', () => {
  const sabor = new URLSearchParams(location.search).get('sabor');
  state.selectedId = sabor && byId(sabor) ? sabor : null;
  render();
});

/* init */
track('ViewContent', { content_name: 'Encomendas de Natal - Colombas', content_category: 'Natal', content_type: 'product_group' });
const initialSabor = new URLSearchParams(location.search).get('sabor');
if (initialSabor && byId(initialSabor)) state.selectedId = initialSabor;
render();
