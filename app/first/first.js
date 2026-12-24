// The first thing a guest sees after scanning a table's QR code: the menu, in the page itself, while the
// app is still on its way. The app then draws the same page underneath and takes over, with the basket,
// the code that was typed and the place on the page (lib/Services/first_screen.dart).
//
// Nothing here is a second menu. The demo's dishes, all Arabic words and the colours come from the app
// (made.js and made.css, written by test/first_screen_test.dart), what this visitor changed comes from the
// app's own storage, and a real restaurant's menu from its document. When anything is missing or unusual,
// this shows nothing and the page opens the way every other page does.
(() => {
  const made = window.foodHallMade;
  const root = document.getElementById('first');
  const link = new URLSearchParams(location.search);
  if (link.get('screen') !== 'table') return;
  // Counted here, for a guest who doesn't wait for the app. Nobody reads the list in a build without a counter.
  const count = (...what) => (window.siteCounts ??= []).push(what);
  count('page', '/table');
  count('click', 'table-menu');
  if (!made || !root) return;

  const rid = link.get('r'), printed = link.get('t'), linkCode = link.get('code') ?? '';
  const live = rid !== null && !/^r\d+$/.test(rid);
  // No splash picture for a menu that is there in a moment. A real restaurant's has to be asked for first.
  root.classList.toggle('soon', !live);
  // The same question Flutter asks, to give a mouse smaller buttons than a finger.
  const device = navigator.platform;
  const phone = /^mac/i.test(device) ? navigator.maxTouchPoints > 2 : /iphone|ipad|ipod/i.test(device) || /android/i.test(navigator.userAgent);
  root.classList.toggle('mouse', !phone);
  const clean = (code) => code.trim().toUpperCase();
  let ar, view, sheet, touching = 0, moved = 0, changes = 0, search = false, sending = false, trouble = false, late;
  // The code that was typed, whether its answer is still on the way, and whether it waits for a connection.
  let typed = null, opening = false, waiting = false;
  // The app can't be fetched, or it has taken over (or was there first).
  let broken = false, gone = false;
  const basket = new Map();
  let note = '';

  // Words

  const t = (en) => (ar ? (made.words[en] ?? en) : en);
  const dish = (item, text) => (ar ? (made.dishes[item.id]?.[text] ?? text) : text);
  const hasArabic = (text) => /[\u0600-\u06FF]/.test(text);
  const safe = (text) => String(text).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const egp = (v) => `EGP ${(Number.isInteger(v) ? String(v) : v.toFixed(2)).replace(/\B(?=(\d{3})+(\.|$))/g, ',')}`;
  const times = (n, name) =>
    ar ? `${hasArabic(name) ? '\u2067' : '\u2066'}${n}× ${name}\u2069` : `${n}× ${hasArabic(name) ? `\u2067${name}\u2069` : name}`;
  const tableName = (label) => (ar ? label.replace(/^Table (\d+)$/, 'طاولة $1') : label);

  // Pictures

  const icon = (size, path) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
  const plus = 'M18 13h-5v5q0 1-1 1t-1-1v-5H6q-1 0-1-1t1-1h5V6q0-1 1-1t1 1v5h5q1 0 1 1t-1 1';
  const minus = 'M18 13H6q-1 0-1-1t1-1h12q1 0 1 1t-1 1';
  const bin = 'M6 19a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2zM9 9h6q1 0 1 1v8q0 1-1 1H9q-1 0-1-1v-8q0-1 1-1m6.500-5-1-1h-5l-1 1H6q-1 0-1 1t1 1h12q1 0 1-1t-1-1z';
  const glass = 'M15.500 14h-.800l-.300-.300A6.500 6.500 0 1 0 13.700 14.400l.300.300v.800l4.300 4.300q.700.600 1.400 0t0-1.400zM9.500 14a4.500 4.500 0 1 1 0-9 4.500 4.500 0 0 1 0 9';
  const closed = 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20m0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16m-4-9h8q1 0 1 1t-1 1H8q-1 0-1-1t1-1';
  const whole = (url) => (url.includes('themealdb.com/images/') ? url.replace(/\/(small|medium|large)$/, '') : url);
  const sized = (url, size) => (url.includes('themealdb.com/images/') ? `${whole(url)}/${size}` : url);
  const photo = (url, style = '') =>
    `<span class="photo"${style}><img src="${safe(url)}" alt="" crossorigin="anonymous" decoding="async" onerror="this.className='off'"></span>`;
  const later = (url) => photo(url).replace(' src=', ' loading="lazy" src=');

  /** Several dishes side by side, as `Spread` lays them. */
  function spread() {
    const photos = [...new Set([view.restaurant.image, ...view.menu.map((m) => m.image)].filter(Boolean).map(whole))];
    if (!photos.length) return '';
    const w = innerWidth, width = w > 800 ? 760 : w - (w >= 700 ? 64 : 32), height = w >= 720 ? 220 : 148;
    const shape = width / height;
    const pairs = Math.min((photos.length - 1) >> 1, shape >= 3.4 ? 3 : shape >= 2.5 ? 2 : 1);
    if (pairs < 1) return `<div class="spread">${photo(photos[0])}</div>`;
    const small = Math.min(((height - 3) / 2) * 1.3, (width * 0.55) / pairs);
    let out = photo(width > 700 ? photos[0] : sized(photos[0], 'large'));
    for (let i = 0; i < pairs; i++) {
      out += `<span class="pair" style="width:${small}px">${photo(sized(photos[1 + i * 2], 'medium'))}${photo(sized(photos[2 + i * 2], 'medium'))}</span>`;
    }
    return `<div class="spread">${out}</div>`;
  }

  // The page

  const logo = () => `<div class="logo" role="img" aria-label="${t('The Food Hall')}"><i></i>${t('The Food Hall')}</div>`;

  function tableHead() {
    const { restaurant: r, table, orders } = view;
    const mark = /(\d+)\s*$/.exec(table.label)?.[1] ?? [...table.label.trim()][0];
    const fits = mark.length > 2 ? ` style="font-size:${28 / (mark.length * 0.62)}px"` : '';
    return `<header>${logo()}${spread()}
      <div class="who"><span class="mark" aria-hidden="true"${fits}>${safe(mark)}</span><div>
        <h1>${safe(t(r.name))}</h1><p>${safe(tableName(table.label))}${ar ? '،' : ','} ${safe(table.seats)} ${t('seats')}</p></div></div>
      <p class="code">${t("Your table's code, for everyone sitting with you:")} <b>${safe(table.code)}</b></p>
      <p>${t('Order from your table. Nothing to install, and you pay at the table when you leave.')}</p>
      ${r.isOpen ? '' : `<div class="panel closed">${icon(24, closed)}<p>${t("The kitchen isn't taking orders right now. Please ask the staff.")}</p></div>`}
      ${orders.length ? `<h2>${t("Your table's orders")}</h2>${orders.map(order).join('')}` : ''}</header>`;
  }

  const order = (o) => {
    const [label, colour] = made.statuses[o.status];
    const names = o.lines.map((l) => times(l.quantity, dish({ id: l.itemId }, l.name))).join(ar ? '، ' : ', ');
    return `<div class="panel order"><p><b>${safe(o.id.length > 12 ? o.id.slice(0, 8) : o.id)}</b><span class="tag" style="color:var(--${colour})">${t(label)}</span></p>
      <p>${safe(names)}</p><small>${egp(o.lines.reduce((s, l) => s + l.price * l.quantity, 0))}</small></div>`;
  };

  function askHead() {
    return `<header class="ask">${logo()}<h1>${safe(t(view.restaurant.name))}</h1>
      <h2>${printed ? t("Type your table's code to order") : t('This table code has changed')}</h2>
      <p>${printed
        ? t('The staff give it to you when you sit down. Each seating has its own, so only your table can order and see its orders.')
        : t('Each seating has its own code. Ask the staff for the new one and type it here.')}</p>
      <form><label class="field"><span>${t("Your table's code")}</span><input name="code" placeholder=" " autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" enterkeyhint="go"></label>
      <p class="problem" role="alert">${view.problem ?? ''}</p><button class="go">${t('Open my table')}</button></form></header>`;
  }

  const canOrder = (m) => view.table && m.available && view.restaurant.isOpen;

  function row(m) {
    const name = safe(dish(m, m.name)), about = m.available ? dish(m, m.description) : t('Sold out today');
    return `<li class="dish${m.image ? ' pic' : ''}${m.available ? '' : ' gone'}" data-id="${safe(m.id)}">
      <button class="open"${m.available ? '' : ' disabled'}><span class="name">${name}</span>
      ${about ? `<span class="about" dir="${hasArabic(about) ? 'rtl' : 'ltr'}">${safe(about)}</span>` : ''}<span class="price">${egp(m.price)}</span></button>
      ${m.image || view.table ? `<span class="at">${m.image ? later(m.image) : ''}${view.table ? '<span class="control"></span>' : ''}</span>` : ''}</li>`;
  }

  function control(m) {
    const at = root.querySelector(`[data-id="${CSS.escape(m.id)}"] .control`);
    if (!at) return;
    const n = basket.get(m.id) ?? 0, held = root.contains(document.activeElement) && at.contains(document.activeElement) && document.activeElement.className;
    at.classList.toggle('some', n > 0);
    at.innerHTML = n
      ? `<button class="less" aria-label="${t('One less')}">${icon(18, n === 1 ? bin : minus)}</button><span aria-label="${n} ${t('in your basket')}" role="img">${n}</span><button class="more" aria-label="${t('One more')}">${icon(18, plus)}</button>`
      : `<button class="more" aria-label="${t('Add')} ${safe(dish(m, m.name))}"${canOrder(m) ? '' : ' disabled'}>${icon(20, plus)}</button>`;
    // Someone using a keyboard or a screen reader stays on the button they pressed.
    if (held) (at.querySelector(`.${held}`) ?? at.querySelector('.more')).focus();
  }

  const lines = () => view.menu.filter((m) => basket.get(m.id));
  const total = () => lines().reduce((s, m) => s + basket.get(m.id) * m.price, 0);

  function bottom() {
    const mine = lines(), count = mine.reduce((s, m) => s + basket.get(m.id), 0);
    const [list, bar] = [root.querySelector('aside'), root.querySelector('footer')];
    if (!count) return void (list.innerHTML = bar.innerHTML = '');
    if (!list.firstChild) {
      list.innerHTML = `<h2>${t('Your basket')}</h2><div class="panel"><ul></ul>
        <label class="note"><span class="hidden">${t('Note for the kitchen')}</span><input name="note" maxlength="200" autocomplete="off" placeholder="${t('Note for the kitchen')}"><small aria-hidden="true">${note.length}/200</small></label></div>`;
      list.querySelector('input').value = note;
    }
    list.querySelector('ul').innerHTML = mine
      .map((m) => `<li><span>${safe(times(basket.get(m.id), dish(m, m.name)))}</span><span>${egp(m.price * basket.get(m.id))}</span></li>`).join('');
    bar.innerHTML = `${trouble ? `<p class="trouble" role="alert">${t("Your order wasn't sent, because there's no connection. Your basket is still here: try again in a moment.")}</p>` : ''}
      <button class="send"${sending || !view.restaurant.isOpen ? ' disabled' : ''}>${sending ? '<i class="spin"></i>' : `<b>${count}</b>`}<span>${sending ? t('Sending…') : t('Send to the kitchen')}</span>${egp(total())}</button>`;
  }

  function draw() {
    if (gone) return;
    const sections = [...new Set(view.menu.map((m) => m.section))];
    root.lang = ar ? 'ar' : 'en';
    root.dir = ar ? 'rtl' : 'ltr';
    root.innerHTML = `<main tabindex="-1">${view.table ? tableHead() : askHead()}
      <nav><button class="search" aria-label="${t('Search this menu')}"${broken ? ' disabled' : ''}>${icon(24, glass)}</button><div>${sections.map((s) => `<button>${safe(t(s))}</button>`).join('')}</div></nav>
      ${sections.map((s) => `<section><h2>${safe(t(s))}</h2><ul class="dishes">${view.menu.filter((m) => m.section === s).map(row).join('')}</ul></section>`).join('')}
      <aside></aside><div class="end"></div></main><footer></footer>`;
    if (view.table) view.menu.forEach(control);
    bottom();
    follow();
    root.querySelector('main').addEventListener('scroll', () => { moved = performance.now(); follow(); }, { passive: true });
  }

  // The tabs, as MenuScrollView moves them

  const scroller = () => root.querySelector('main');
  const tops = () => {
    const bar = root.querySelector('nav').offsetHeight;
    return [...root.querySelectorAll('section')].map((s) => s.offsetTop - bar);
  };
  function follow() {
    const at = scroller(), top = tops(), end = at.scrollHeight - at.clientHeight;
    let on = Math.max(0, top.findLastIndex((y) => y <= at.scrollTop + 8));
    if (end > 0 && at.scrollTop >= end - 2 && top.at(-1) > at.scrollTop) on = top.length - 1;
    root.querySelectorAll('nav div button').forEach((b, i) => {
      if ((b.getAttribute('aria-current') === 'true') === (i === on)) return;
      b.setAttribute('aria-current', i === on);
      if (i === on) b.parentNode.scrollTo({ left: b.offsetLeft - b.parentNode.offsetLeft - (b.parentNode.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' });
    });
  }

  // What can be done here. None of it waits for the app.

  function put(m, n) {
    // The same limits as the app: 20 of a dish, 30 dishes.
    if (n > 20 || (n > 0 && !basket.get(m.id) && basket.size >= 30)) return;
    if (n > 0 && !basket.get(m.id)) count('click', 'basket');
    n > 0 ? basket.set(m.id, n) : basket.delete(m.id);
    sending = trouble = false;
    control(m);
    changed();
    bottom();
  }

  /** Kept in this tab too, for when the page is opened again before the app is there. */
  function changed() {
    changes++;
    try { sessionStorage.setItem('food-hall-first', JSON.stringify({ at: location.search, code: view.table?.code, typed, items: [...basket], note })); } catch {}
  }

  function open(m) {
    let n = 1;
    const order = canOrder(m), text = m.description && dish(m, m.description);
    sheet = document.createElement('dialog');
    sheet.setAttribute('aria-label', dish(m, m.name));
    const show = () => {
      sheet.innerHTML = `${m.image ? photo(whole(m.image)) : ''}<div><h2>${safe(dish(m, m.name))}</h2>
        ${text ? `<p class="about" dir="${hasArabic(text) ? 'rtl' : 'ltr'}">${safe(text)}</p>` : ''}<p class="price">${egp(m.price)}</p>
        ${order ? `<div class="put"><span class="count"><button class="fewer" aria-label="${t('One less')}">${icon(18, minus)}</button><span aria-live="polite">1</span><button class="further" aria-label="${t('One more')}">${icon(18, plus)}</button></span><button class="go"></button></div>` : ''}</div>`;
      count(0);
    };
    const count = (by) => {
      if (!order) return;
      n = Math.max(1, n + by);
      sheet.querySelector('.count span').textContent = n;
      sheet.querySelector('.fewer').disabled = n === 1;
      sheet.querySelector('.go').textContent = `${t('Add')} ${n} · ${egp(m.price * n)}`;
    };
    show();
    sheet.addEventListener('click', (e) => {
      if (e.target === sheet) return sheet.close();
      const b = e.target.closest('button');
      if (b?.className === 'go') { put(m, Math.min(20, (basket.get(m.id) ?? 0) + n)); sheet.close(); }
      else if (b) count(b.className === 'fewer' ? -1 : 1);
    });
    sheet.addEventListener('close', () => { sheet.remove(); sheet = null; });
    root.append(sheet);
    sheet.showModal();
  }

  root.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b || sheet) return;
    const item = view.menu.find((m) => m.id === b.closest('.dish')?.dataset.id);
    if (item) {
      const n = basket.get(item.id) ?? 0;
      if (b.className === 'open') open(item);
      else put(item, n + (b.className === 'more' ? 1 : -1));
    } else if (b.className === 'search') {
      // The search is the app's. It opens there as soon as it can.
      search = true;
      b.innerHTML = '<i class="spin"></i>';
    } else if (b.className === 'send') {
      // The app sends it, with everything that keeps an order from getting lost or arriving twice.
      if (broken && trouble && navigator.onLine) return location.reload();
      trouble = broken;
      sending = !broken;
      changes++;
      // Not much later by itself: they may have asked a waiter by then.
      clearTimeout(late);
      late = setTimeout(notSent, 120_000);
      bottom();
    } else if (b.closest('nav')) {
      const i = [...b.parentNode.children].indexOf(b);
      scroller().scrollTo({ top: tops()[i], behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
  });
  root.addEventListener('input', (e) => {
    if (e.target.name !== 'note') return;
    note = e.target.value;
    e.target.nextSibling.textContent = `${note.length}/200`;
    changed();
  });
  root.addEventListener('submit', async (e) => {
    e.preventDefault();
    // Small letters, spaces and Arabic digits are fine, as in typedTableCode.
    const field = e.target.code, code = clean(field.value.replace(/[٠-٩]/g, (d) => d.charCodeAt(0) - 0x660).replace(/[\s-]/g, ''));
    // The app tries the same code, whether it takes over before the answer is here or after.
    typed = code;
    changed();
    opening = /^[A-HJKMNP-Z2-9]{6}$/.test(code);
    waiting = false;
    let problem = t('A code is six letters and numbers.');
    if (opening) {
      // Nothing more to type, so the keyboard goes and the app may come.
      field.blur();
      e.target.querySelector('.go').innerHTML = '<i class="spin"></i>';
      const found = await at(code).catch(() => null);
      if (gone || typed !== code) return;
      // The app asks again, if it's on its way.
      if (!found) return void ((broken || !navigator.onLine) && unanswered());
      opening = false;
      view = found;
      problem = found.table ? null : found.problem ?? t("That isn't this table's code. Check it with the staff.");
    }
    view.problem = problem;
    changed();
    ask(field.value);
    if (view.table) scroller().focus();
  });
  /** Draws the page again, with what the field for the code said. */
  function ask(text) {
    draw();
    const field = root.querySelector('input[name=code]');
    if (field) field.value = text;
  }
  function unanswered() {
    if (!opening || !root.querySelector('form')) return;
    opening = false;
    waiting = true;
    view.problem = t("Your table opens as soon as you're back online.");
    ask(root.querySelector('input[name=code]').value);
  }
  addEventListener('online', () => { if (waiting && !root.querySelector('input:focus')) root.querySelector('form')?.requestSubmit(); });
  for (const name of ['touchstart', 'touchend', 'touchcancel']) {
    addEventListener(name, (e) => { touching = e.touches.length; moved = performance.now(); }, { passive: true, capture: true });
  }
  // A click and a key press have an end too, a moment later.
  for (const name of ['mousedown', 'keydown']) addEventListener(name, () => { moved = performance.now() + 500; }, true);
  // The app underneath listens to the window's keys as well, and would keep Tab and the arrows for itself.
  for (const name of ['keydown', 'keyup']) addEventListener(name, (e) => { if (root.firstChild) e.stopImmediatePropagation(); }, true);
  let last = innerWidth;
  addEventListener('resize', () => {
    if (!view?.table || !root.firstChild || innerWidth === last) return;
    last = innerWidth;
    const old = root.querySelector('.spread');
    if (old) old.outerHTML = spread();
  });

  // Where the menu comes from

  /** The app's own storage on this device, or nothing on a first visit. Looking must not create it. */
  const stored = () => new Promise((done) => {
    const ask = indexedDB.open('preferences');
    ask.onupgradeneeded = () => ask.transaction.abort();
    ask.onerror = () => done({});
    ask.onsuccess = () => {
      const db = ask.result, found = {};
      try {
        const read = db.transaction('box').objectStore('box');
        for (const name of ['FOOD_STATE', 'TABLE_CODE', 'TABLE_BASKET']) {
          read.get(name).onsuccess = (e) => { if (typeof e.target.result === 'string') found[name] = JSON.parse(e.target.result); };
        }
        read.transaction.oncomplete = read.transaction.onabort = () => { db.close(); done(found); };
      } catch { db.close(); done({}); }
    };
  });
  let saved = {};

  /** The page for [code], as DemoTable and LiveTable find it, or null when the app should say what's wrong. */
  async function at(code) {
    return live ? atRestaurant(clean(code)) : inDemo(clean(code));
  }

  function inDemo(code) {
    const food = saved.FOOD_STATE ?? made.seed;
    const tables = food.tables ?? made.seed.tables, orders = food.tables ? (food.tableOrders ?? []) : made.seed.tableOrders;
    const table = tables.find((x) => x.code === code) ?? null;
    const restaurant = food.restaurants.find((x) => x.id === (table?.restaurantId ?? rid ?? 'r1'));
    // The other restaurants' Arabic isn't in made.js, and none of them has tables.
    if (!restaurant || restaurant.status !== 'approved' || !made.seed.restaurants.some((x) => x.id === restaurant.id)) return null;
    const menu = food.menu.filter((m) => m.restaurantId === restaurant.id);
    return page(restaurant, menu, table, orders.filter((o) => table && o.seating === code).sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1)));
  }

  const server = window.foodHallServer ?? `https://firestore.googleapis.com/v1/projects/${made.project}/databases/(default)/documents`;
  const read = async (path) => {
    const answer = await fetch(`${server}/restaurants/${path}?key=${made.key}`);
    if (answer.status === 404) return null;
    if (!answer.ok) throw answer.status;
    return plain({ mapValue: await answer.json() });
  };
  function plain(v) {
    if (v.mapValue) return Object.fromEntries(Object.entries(v.mapValue.fields ?? {}).map(([k, x]) => [k, plain(x)]));
    if (v.arrayValue) return (v.arrayValue.values ?? []).map(plain);
    const [kind, value] = Object.entries(v)[0];
    return kind === 'integerValue' || kind === 'doubleValue' ? Number(value) : value;
  }
  let place;
  async function atRestaurant(code) {
    if (!/^[a-z0-9][a-z0-9-]{1,39}$/.test(rid)) return null;
    place ??= read(rid);
    const [r, found] = await Promise.all([place, /^[A-HJKMNP-Z2-9]{6}$/.test(code) ? read(`${rid}/tables/${code}`) : null]);
    if (!r) return null;
    const soldOut = r.soldOut ?? [];
    const menu = Object.entries(r.menu ?? {}).sort((a, b) => (a[1].n ?? 0) - (b[1].n ?? 0)).map(([id, m]) => ({
      id, name: m.name ?? '', description: m.description ?? '', price: m.price ?? 0, image: m.image ?? '', section: m.section ?? 'Mains', available: !soldOut.includes(id),
    }));
    // The table's orders wait for the app, which listens to the kitchen's answers.
    return page({ name: r.name ?? '', image: r.image ?? '', isOpen: r.isOpen === true }, menu, found && { ...found, code }, []);
  }

  function page(restaurant, menu, table, orders) {
    if (!menu.length) return null;
    const wrong = table && printed && table.id !== printed;
    return { restaurant, menu, table: wrong ? null : table, orders, problem: wrong ? t('That code is for another table. Check it with the staff.') : null };
  }

  // Handing over

  // A finger that was on a button while the button was drawn again never says that it left, hence the 5 seconds.
  const idle = () => performance.now() - moved > (touching ? 5000 : 200) && !sheet && !root.querySelector('input:focus');
  const done = () => {
    const y = scroller().scrollTop, top = tops(), i = top.findLastIndex((x) => x <= y);
    const seen = [...root.querySelectorAll('.photo img')].filter((p) => {
      const box = p.getBoundingClientRect();
      return p.complete && p.naturalWidth && box.bottom > 0 && box.top < innerHeight;
    });
    return JSON.stringify({ code: typed, field: root.querySelector('input[name=code]')?.value ?? '', items: changes ? Object.fromEntries(basket) : null, total: total(), note: changes ? note : null, section: i, by: i < 0 ? y : y - top[i], photos: seen.map((p) => p.src), search, send: sending });
  };

  /** The app is there, so the pot under it isn't needed either. */
  const leave = () => {
    gone = true;
    root.replaceChildren();
    document.getElementById('splash')?.remove();
  };
  window.foodHallFirst = {
    /** Whether the first screen is there for the app to take over. */
    showing: () => !!root.firstChild,
    /** Takes the first screen away, for a page the app shows instead, or keeps it from coming. */
    remove: leave,
    /**
     * The app's page is ready underneath. [take] does there what was done here and answers once that is
     * drawn, and [finish] gets what only makes sense afterwards. Nobody is interrupted: this waits until no
     * finger is on the page, nothing moves and nobody is typing, and starts again when something changed.
     */
    async handOver(take, finish) {
      for (;;) {
        while (!idle()) await new Promise((r) => setTimeout(r, 60));
        const before = changes, y = scroller().scrollTop;
        // Whatever goes wrong there, the app's page is better than one that nothing answers.
        try { await take(done()); } catch (e) { console.error(e); break; }
        if (before === changes && idle() && Math.abs(scroller().scrollTop - y) < 1) break;
      }
      const on = root.contains(document.activeElement) ? document.activeElement.getAttribute('aria-label') ?? document.activeElement.textContent : null;
      const last = done();
      leave();
      try { sessionStorage.removeItem('food-hall-first'); } catch {}
      finish(last);
      if (on) [...document.querySelectorAll('flt-semantics[role=button], flt-semantics[flt-tappable]')].find((e) => (e.getAttribute('aria-label') ?? e.textContent) === on.trim())?.focus();
    },
  };

  // Without a connection the menu still works. Sending says what's wrong, and then tries again.
  function notSent() {
    if (!sending || !root.firstChild) return;
    trouble = true;
    sending = false;
    bottom();
  }
  addEventListener('offline', () => { notSent(); unanswered(); });

  /** The app won't come. What waits for it says so, and the search, which is the app's, is off. */
  function lost() {
    if (broken || gone || document.querySelector('flt-semantics')) return;
    broken = true;
    if (!root.firstChild) return;
    const button = root.querySelector('.search');
    button.innerHTML = icon(24, glass);
    button.disabled = true;
    search = false;
    notSent();
    unanswered();
  }
  addEventListener('error', (e) => { if (e.target?.tagName === 'SCRIPT') lost(); }, true);
  // Its engine is a module and a file of its own, which say it like this.
  addEventListener('unhandledrejection', lost);

  (async () => {
    const wanted = link.get('lang');
    let kept = null;
    try { kept = localStorage.getItem('food-hall-language'); } catch {}
    const known = (code) => (['ar', 'en'].includes(code) ? code : null);
    ar = (known(wanted) ?? known(kept) ?? navigator.language.slice(0, 2)) === 'ar';
    if (live) place = read(rid).catch(() => null);
    // Prices and sold-out dishes that changed on this device are in there: rather no menu than an old one.
    saved = await Promise.race([stored().catch(() => ({})), new Promise((r) => setTimeout(r, 2000, null))]);
    if (!saved) return void root.classList.remove('soon');
    const { TABLE_CODE: k, TABLE_BASKET: b } = saved;
    const again = k && k.restaurant === rid && k.link === (printed ?? linkCode) ? k.code : null;
    let old = null;
    try { old = JSON.parse(sessionStorage.getItem('food-hall-first')); } catch {}
    if (old?.at !== location.search) old = null;
    typed = old?.typed ?? null;
    view = await at(typed ?? again ?? linkCode);
    root.classList.remove('soon');
    if (!view || gone || document.querySelector('flt-semantics')) return void (view = null);
    if (!view.table) typed = null;
    // An order was on its way when the page closed. What became of it is for the app to find out.
    if (live && b?.order) return void (view = null);
    if (view.table && old?.code === view.table.code) {
      old.items.forEach(([id, n]) => basket.set(id, n));
      note = old.note ?? '';
      changes++;
    } else if (live && view.table && b && b.restaurant === rid && b.code === view.table.code) {
      Object.entries(b.items).forEach(([id, n]) => basket.set(id, n));
      note = b.note ?? '';
    }
    draw();
  })().catch(() => { root.classList.remove('soon'); root.replaceChildren(); });
})();
