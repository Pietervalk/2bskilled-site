/**
 * Winkelwagen in de browser (localStorage). Prijzen hier zijn alleen voor weergave:
 * de server berekent het te betalen bedrag altijd opnieuw uit de content.
 */
export type CartItem = { id: string; title: string; price: number; qty: number };
const KEY = '2bs-cart';
const BTW = 0.21;

export const fmt = (n: number) => new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' }).format(n);

export function readCart(): CartItem[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}
export function writeCart(items: CartItem[]) {
  try { localStorage.setItem(KEY, JSON.stringify(items)); } catch { /* opslag niet beschikbaar */ }
  document.dispatchEvent(new CustomEvent('cart:change'));
}
export function totals(items: CartItem[]) {
  const sub = items.reduce((a, i) => a + i.price * i.qty, 0);
  return { sub, btw: sub * BTW, total: sub * (1 + BTW) };
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, props: Partial<HTMLElementTagNameMap[K]> = {}, ...kids: (Node | string)[]) {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...kids);
  return e;
}
export function renderTotals(target: Element, items: CartItem[]) {
  const t = totals(items);
  const row = (label: string, v: number, cls = 'tot') => el('div', { className: cls }, el('span', {}, label), el('span', {}, fmt(v)));
  target.replaceChildren(...(items.length ? [row('Subtotaal', t.sub), row('Btw 21%', t.btw), row('Totaal', t.total, 'tot big')] : []));
}

function render() {
  const items = readCart();
  document.querySelectorAll('[data-cart-count]').forEach((n) => (n.textContent = String(items.length)));
  const lines = document.querySelector('[data-cart-lines]');
  if (lines) {
    lines.replaceChildren(
      ...(items.length
        ? items.map((i) => {
            const remove = el('button', { type: 'button', textContent: '×', ariaLabel: `${i.title} verwijderen` });
            remove.dataset.remove = i.id;
            return el('div', { className: 'line' }, el('span', {}, i.title), el('span', {}, `${fmt(i.price)} p.p.`), el('span', { className: 'qty' }, remove));
          })
        : [el('p', { className: 'note' }, 'Je winkelwagen is nog leeg.')]),
    );
  }
  const tot = document.querySelector('[data-cart-totals]');
  if (tot) renderTotals(tot, items);
  const co = document.querySelector<HTMLElement>('[data-cart-checkout]');
  if (co) co.hidden = !items.length;
}

const drawer = () => document.querySelector<HTMLElement>('[data-cart-drawer]');
const open = (o: boolean) => { const d = drawer(); if (d) d.hidden = !o; };

document.addEventListener('click', (e) => {
  const t = (e.target as HTMLElement).closest<HTMLElement>('button, a, [data-cart-close]');
  if (!t) return;
  if (t.dataset.add) {
    const items = readCart();
    // Elke training staat er één keer in; het aantal licenties = aantal deelnemers bij afrekenen.
    if (!items.some((i) => i.id === t.dataset.add)) {
      items.push({ id: t.dataset.add, title: t.dataset.title ?? t.dataset.add, price: Number(t.dataset.price), qty: 1 });
    }
    writeCart(items);
    open(true);
  }
  if (t.dataset.remove) writeCart(readCart().filter((i) => i.id !== t.dataset.remove));
  if (t.hasAttribute('data-cart-open')) open(true);
  if (t.hasAttribute('data-cart-close')) open(false);
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') open(false); });
document.addEventListener('cart:change', render);
render();
