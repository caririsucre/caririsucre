import { WHATSAPP, DELIVERY } from './menu.js?v=202612091215';

const $ = (s, r = document) => r.querySelector(s);
const brl = n => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();

const AREA_ALIASES = {
  'pio 12': 'Pio XII',
  'pio12': 'Pio XII',
  'leandro bezerra': 'Leandro Bezerra de Menezes',
  'cajuina': 'Cajuína São Geraldo',
  'jose geraldo': 'José Geraldo da Cruz',
  'monsenhor murilo': 'Monsenhor Francisco Murilo de Sá Barreto',
  'murilo': 'Monsenhor Francisco Murilo de Sá Barreto',
  'carlos alberto': 'Prefeito Carlos Alberto da Cruz',
  'maria geli': 'Professora Maria Geli Sá Barreto',
};

const DELIVERY_AREAS = DELIVERY.flatMap(g =>
  g.areas.map(([name, fee]) => ({ name, fee, group: g.group, norm: norm(name) }))
);

function findArea(raw) {
  const q = norm(raw);
  if (!q) return null;
  const aliasTarget = AREA_ALIASES[q];
  if (aliasTarget) return DELIVERY_AREAS.find(a => a.name === aliasTarget) || null;
  return DELIVERY_AREAS.find(a => a.norm === q) || null;
}

function filterAreas(raw) {
  const q = norm(raw);
  if (!q) return DELIVERY_AREAS;
  const aliasTarget = AREA_ALIASES[q];
  const starts = [];
  const includes = [];
  for (const a of DELIVERY_AREAS) {
    if (aliasTarget && a.name === aliasTarget) { starts.unshift(a); continue; }
    if (a.norm.startsWith(q)) starts.push(a);
    else if (a.norm.includes(q)) includes.push(a);
  }
  return [...starts, ...includes];
}

function feeLabel(fee) {
  if (fee === null || fee === undefined) return 'taxa a combinar';
  return fee === 0 ? 'Grátis' : brl(fee);
}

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
  modo: 'Entrega',
  rua: '',
  numero: '',
  bairro: '',
  comboOpen: false,
  comboIdx: -1,
};

function getDeliveryInfo() {
  if (state.modo !== 'Entrega') {
    return { isDelivery: false, area: null, fee: 0, known: true, typed: '' };
  }
  const typed = state.bairro.trim();
  const match = findArea(typed);
  if (match) {
    const known = match.fee !== null && match.fee !== undefined;
    return { isDelivery: true, area: match.name, fee: known ? match.fee : 0, known, typed, matched: true };
  }
  return { isDelivery: true, area: typed || null, fee: 0, known: false, typed, matched: false };
}

function getOrderTotals() {
  const subtotal = NATAL_PRICE * state.qty;
  const delivery = getDeliveryInfo();
  const total = subtotal + (delivery.isDelivery && delivery.known ? delivery.fee : 0);
  return { subtotal, total, delivery };
}

function buildCalendarHtml() {
  const { calYear: year, calMonth: month, dateIso: selectedIso, modo } = state;
  const dateKind = modo === 'Retirada' ? 'retirada' : 'entrega';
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
    <div class="cal__chosen${selectedIso ? '' : ' cal__chosen--empty'}">${selectedIso ? `Data de ${dateKind} selecionada: ${esc(fmtDate(selectedIso))}` : `Toque em um dia do calendário para escolher a data de ${dateKind}`}</div>
  </div>`;
}

function isReady() {
  if (!state.selectedId || !state.dateIso) return false;
  if (state.modo === 'Retirada') return true;
  return Boolean(
    state.rua.trim() &&
    state.numero.trim() &&
    state.bairro.trim()
  );
}

function buildWaUrl() {
  const c = byId(state.selectedId);
  if (!c) return '#';
  const { subtotal, total, delivery } = getOrderTotals();
  const lines = [
    'Olá, Cariri Sucré! 🎄 Quero fazer uma *Encomenda de Natal*:',
    '',
    `*Colomba de Sobremesa:* ${c.name}`,
    `• Quantidade: ${state.qty} unidade${state.qty > 1 ? 's' : ''}`,
    `• Peso / Rendimento: ${NATAL_WEIGHT} (${NATAL_SERVINGS})`,
  ];

  if (delivery.isDelivery) {
    lines.push(`• Subtotal: ${brl(subtotal)}`);
    const feeTxt = delivery.known
      ? (delivery.fee === 0 ? 'Grátis' : brl(delivery.fee))
      : 'taxa a combinar';
    lines.push(`• Entrega (${delivery.area}): ${feeTxt}`);
    lines.push(`• *Total: ${brl(total)}${delivery.known ? '' : ' + entrega'}*`);
    lines.push('');
    lines.push(`*Data de entrega:* ${fmtDate(state.dateIso)}`);
    lines.push(`*Endereço:* ${state.rua.trim()}, nº ${state.numero.trim()} — Bairro ${delivery.area}`);
  } else {
    lines.push(`• *Total: ${brl(subtotal)}*`);
    lines.push('');
    lines.push('*Recebimento:* Retirada na loja (Juazeiro do Norte)');
    lines.push(`*Data de retirada:* ${fmtDate(state.dateIso)}`);
  }

  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join('\n'))}`;
}

function renderPill() {
  const el = $('[data-natal-pill]');
  if (!el) return;
  if (isReady()) {
    el.textContent = 'Tudo pronto · Envie no WhatsApp';
    el.classList.add('is-ready');
    return;
  }
  el.classList.remove('is-ready');
  if (state.modo === 'Retirada') {
    el.textContent = 'Sabor escolhido · Falta escolher a data';
  } else if (!state.dateIso) {
    el.textContent = 'Sabor escolhido · Falta data e endereço';
  } else {
    el.textContent = 'Data escolhida · Falta endereço';
  }
}

function renderSummary() {
  const box = $('[data-natal-summary]');
  if (!box) return;
  const { subtotal, total, delivery } = getOrderTotals();
  let deliveryRow = '';
  if (!delivery.isDelivery) {
    deliveryRow = `<div class="summary-card__line"><span>Retirada na loja</span><span class="is-free">Grátis</span></div>`;
  } else if (!delivery.typed) {
    deliveryRow = `<div class="summary-card__line"><span>Entrega</span><span class="is-muted">digite o bairro</span></div>`;
  } else if (delivery.known) {
    deliveryRow = `<div class="summary-card__line"><span>Entrega (${esc(delivery.area)})</span><span class="${delivery.fee === 0 ? 'is-free' : ''}">${delivery.fee === 0 ? 'Grátis' : brl(delivery.fee)}</span></div>`;
  } else {
    deliveryRow = `<div class="summary-card__line"><span>Entrega (${esc(delivery.area)})</span><span class="is-muted">a combinar</span></div>`;
  }

  const totalLabel = delivery.isDelivery && !delivery.known ? 'Total sem entrega' : 'Valor total';
  box.innerHTML = `
    <div class="summary-card__breakdown">
      <div class="summary-card__line"><span>${state.qty} × Colomba</span><span>${brl(subtotal)}</span></div>
      ${deliveryRow}
    </div>
    <div class="summary-card__qty-row">
      <div>
        <span class="summary-card__total-label">${totalLabel}</span>
        <div class="summary-card__total" data-natal-total>${brl(total)}</div>
      </div>
      <div class="stepper" role="group" aria-label="Quantidade de Colombas">
        <button type="button" data-qty="-1" aria-label="Diminuir quantidade">${ICON.minus}</button>
        <output aria-live="polite" data-qty-val>${state.qty}</output>
        <button type="button" data-qty="1" aria-label="Aumentar quantidade">${ICON.plus}</button>
      </div>
    </div>
  `;
}

function renderBairroFee() {
  const slot = $('[data-bairro-fee]');
  if (!slot) return;
  const d = getDeliveryInfo();
  if (!d.isDelivery || !d.typed) {
    slot.innerHTML = '';
    return;
  }
  if (d.matched && d.known) {
    slot.innerHTML = d.fee === 0
      ? `<p class="fee-chip fee-chip--ok">✓ Entrega grátis para <b>${esc(d.area)}</b></p>`
      : `<p class="fee-chip fee-chip--ok">✓ Taxa de entrega para <b>${esc(d.area)}</b>: <b>${brl(d.fee)}</b></p>`;
  } else {
    slot.innerHTML = `<p class="fee-chip fee-chip--warn">Bairro fora da lista automática — taxa de entrega a combinar no WhatsApp.</p>`;
  }
}

function renderBairroList() {
  const list = $('[data-bairro-list]');
  const input = $('#natal-bairro');
  if (!list || !input) return;
  if (!state.comboOpen || state.modo !== 'Entrega') {
    list.hidden = true;
    list.innerHTML = '';
    input.setAttribute('aria-expanded', 'false');
    return;
  }
  const matches = filterAreas(state.bairro);
  if (!matches.length) {
    list.innerHTML = `<div class="combo__empty">Bairro não encontrado na lista. Você pode continuar digitando e combinaremos a taxa no WhatsApp.</div>`;
    list.hidden = false;
    input.setAttribute('aria-expanded', 'true');
    state.comboIdx = -1;
    return;
  }
  if (state.comboIdx >= matches.length) state.comboIdx = matches.length - 1;
  let lastGroup = '';
  let html = '';
  const showGroups = !norm(state.bairro);
  matches.forEach((a, i) => {
    if (showGroups && a.group !== lastGroup) {
      lastGroup = a.group;
      html += `<div class="combo__group">${esc(a.group)}</div>`;
    }
    const active = i === state.comboIdx ? ' is-active' : '';
    const freeCls = a.fee === 0 ? ' is-free' : '';
    html += `<button type="button" class="combo__opt${active}" role="option" aria-selected="${i === state.comboIdx ? 'true' : 'false'}" data-pick-area="${esc(a.name)}">
      <span>${esc(a.name)}</span>
      <span class="combo__fee${freeCls}">${esc(feeLabel(a.fee))}</span>
    </button>`;
  });
  list.innerHTML = html;
  list.hidden = false;
  input.setAttribute('aria-expanded', 'true');
}

function renderCta() {
  const slot = $('[data-natal-cta]');
  if (!slot) return;
  renderPill();
  if (isReady()) {
    const { total, delivery } = getOrderTotals();
    const totalSuffix = delivery.isDelivery && !delivery.known ? `${brl(total)} + entrega` : brl(total);
    slot.innerHTML = `<div class="natal-wa-wrap">
      <a class="btn btn--wa" href="${buildWaUrl()}" target="_blank" rel="noopener" data-natal-send>
        ${ICON.wa}
        <span>Enviar encomenda no WhatsApp · ${totalSuffix}</span>
      </a>
      <p class="natal-wa-note">Suas informações já vão preenchidas direto para o WhatsApp da Cariri Sucré.</p>
    </div>`;
  } else {
    const missing = [];
    if (!state.dateIso) missing.push(state.modo === 'Retirada' ? 'data de retirada' : 'data de entrega');
    if (state.modo === 'Entrega') {
      if (!state.bairro.trim()) missing.push('bairro');
      if (!state.rua.trim()) missing.push('nome da rua');
      if (!state.numero.trim()) missing.push('número');
    }
    slot.innerHTML = `<p class="natal-pending">Preencha <b>${esc(missing.join(', '))}</b> acima para liberar o botão do WhatsApp.</p>`;
  }
}

function syncDeliveryModeUi() {
  const isDelivery = state.modo === 'Entrega';
  const step1Title = $('[data-step1-title]');
  if (step1Title) step1Title.textContent = isDelivery ? 'Escolha a data de entrega' : 'Escolha a data de retirada';
  const calBox = $('[data-natal-cal]');
  if (calBox) calBox.innerHTML = buildCalendarHtml();
  const addrBox = $('[data-natal-addr]');
  const pickupBox = $('[data-natal-pickup]');
  if (addrBox) addrBox.hidden = !isDelivery;
  if (pickupBox) pickupBox.hidden = isDelivery;
  if (!isDelivery) {
    state.comboOpen = false;
    state.comboIdx = -1;
    renderBairroList();
  } else {
    renderBairroFee();
  }
  renderSummary();
  renderCta();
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
            <p class="natal-hero__sub">Escolha o sabor da sua Colomba artesanal para a ceia. Toque no sabor desejado para agendar a entrega ou retirada.</p>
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

  const isDelivery = state.modo === 'Entrega';
  app.innerHTML = `
    <section class="order-section">
      <div class="natal-wrap">
        <div class="order-topbar">
          <button class="order-back" type="button" data-back-list>${ICON.back}<span>Ver todos os sabores</span></button>
          <span class="order-steps-pill" data-natal-pill></span>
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
              <div data-natal-summary></div>
            </div>
          </aside>

          <div class="order-form-col">
            <div class="step-card">
              <div class="step-card__head"><span class="step-card__num">1</span><h2 data-step1-title>${isDelivery ? 'Escolha a data de entrega' : 'Escolha a data de retirada'}</h2></div>
              <div data-natal-cal>${buildCalendarHtml()}</div>
            </div>

            <div class="step-card">
              <div class="step-card__head"><span class="step-card__num">2</span><h2>Como vai receber</h2></div>
              <div class="seg" role="radiogroup" aria-label="Forma de recebimento">
                <label><input type="radio" name="natal-modo" value="Entrega"${isDelivery ? ' checked' : ''}>Entrega</label>
                <label><input type="radio" name="natal-modo" value="Retirada"${!isDelivery ? ' checked' : ''}>Retirar na loja</label>
              </div>

              <div class="pickup-note" data-natal-pickup${isDelivery ? ' hidden' : ''}>
                <strong>Retirada na loja · Grátis</strong>
                <p>Você retira sua Colomba na loja, em Juazeiro do Norte, sem precisar informar endereço. O horário é confirmado pelo WhatsApp.</p>
              </div>

              <div class="addr-grid" data-natal-addr${!isDelivery ? ' hidden' : ''}>
                <div class="field">
                  <label for="natal-bairro">Bairro ou cidade *</label>
                  <div class="combo">
                    <input
                      id="natal-bairro"
                      name="bairro"
                      type="text"
                      autocomplete="off"
                      role="combobox"
                      aria-autocomplete="list"
                      aria-expanded="false"
                      aria-controls="natal-bairro-list"
                      placeholder="Digite seu bairro (ex.: Lagoa Seca, Triângulo, Centro...)"
                      value="${esc(state.bairro)}"
                      required
                    >
                    <div class="combo__list" id="natal-bairro-list" role="listbox" data-bairro-list hidden></div>
                  </div>
                  <div data-bairro-fee></div>
                </div>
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
              </div>
            </div>

            <div data-natal-cta></div>
          </div>
        </div>
      </div>
    </section>
  `;
  renderSummary();
  renderBairroFee();
  renderCta();
}

function selectArea(name) {
  state.bairro = name;
  state.comboOpen = false;
  state.comboIdx = -1;
  const input = $('#natal-bairro');
  if (input) input.value = name;
  renderBairroList();
  renderBairroFee();
  renderSummary();
  renderCta();
}

function selectColomba(id, pushUrl = true) {
  const c = byId(id);
  if (!c) return;
  state.selectedId = c.id;
  state.qty = 1;
  state.comboOpen = false;
  state.comboIdx = -1;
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
  state.comboOpen = false;
  state.comboIdx = -1;
  if (pushUrl) {
    const url = new URL(location.href);
    url.searchParams.delete('sabor');
    history.pushState({}, '', url);
  }
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.addEventListener('mousedown', e => {
  if (e.target.closest('.combo__list')) e.preventDefault();
});

document.addEventListener('pointerdown', e => {
  if (state.comboOpen && !e.target.closest('.combo')) {
    state.comboOpen = false;
    state.comboIdx = -1;
    renderBairroList();
  }
});

document.addEventListener('click', e => {
  const areaOpt = e.target.closest('[data-pick-area]');
  if (areaOpt) {
    selectArea(areaOpt.dataset.pickArea);
    return;
  }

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
    renderSummary();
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
    const { total, delivery } = getOrderTotals();
    track('Schedule', { value: total, currency: 'BRL', scheduled_date: state.dateIso, delivery_mode: state.modo });
    track('Lead', { content_name: `Encomenda Natal - Colomba ${c ? c.name : ''}`, value: total, currency: 'BRL' });
    track('Purchase', { value: total, currency: 'BRL', content_type: 'product', num_items: state.qty });
    trackCustom('EncomendaNatalWhatsApp', {
      sabor: c ? c.name : '',
      qtd: state.qty,
      value: total,
      data: state.dateIso,
      modo: state.modo,
      bairro: delivery.isDelivery ? delivery.area : undefined,
      taxa_entrega: delivery.isDelivery && delivery.known ? delivery.fee : undefined,
    });
  }
});

document.addEventListener('change', e => {
  if (e.target.name === 'natal-modo') {
    state.modo = e.target.value;
    syncDeliveryModeUi();
  }
});

document.addEventListener('focusin', e => {
  if (e.target.id === 'natal-bairro') {
    state.comboOpen = true;
    state.comboIdx = -1;
    renderBairroList();
  }
});

document.addEventListener('keydown', e => {
  if (e.target.id !== 'natal-bairro') return;
  const matches = filterAreas(state.bairro);
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    state.comboOpen = true;
    if (matches.length) state.comboIdx = (state.comboIdx + 1) % matches.length;
    renderBairroList();
    $('.combo__opt.is-active')?.scrollIntoView({ block: 'nearest' });
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    if (matches.length) state.comboIdx = state.comboIdx <= 0 ? matches.length - 1 : state.comboIdx - 1;
    renderBairroList();
    $('.combo__opt.is-active')?.scrollIntoView({ block: 'nearest' });
  } else if (e.key === 'Enter' && state.comboOpen) {
    const chosen = state.comboIdx >= 0 ? matches[state.comboIdx] : (matches.length === 1 ? matches[0] : null);
    if (chosen) {
      e.preventDefault();
      selectArea(chosen.name);
    }
  } else if (e.key === 'Escape') {
    state.comboOpen = false;
    state.comboIdx = -1;
    renderBairroList();
  }
});

document.addEventListener('input', e => {
  const el = e.target;
  if (el.id === 'natal-rua') {
    state.rua = el.value;
    renderCta();
  } else if (el.id === 'natal-num') {
    state.numero = el.value;
    renderCta();
  } else if (el.id === 'natal-bairro') {
    state.bairro = el.value;
    state.comboOpen = true;
    state.comboIdx = -1;
    renderBairroList();
    renderBairroFee();
    renderSummary();
    renderCta();
  }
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
