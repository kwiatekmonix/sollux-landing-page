/*
 * PRÓBKA: fragment checka sekcji slidera (pełny plik ma ponad 700 linii).
 *
 * Checki to zwykłe skrypty JS, bez frameworka. Pisze je tester PRZED kodem sekcji (muszą wtedy świecić na czerwono),
 * a uruchamia się je w otwartej stronie (konsola przeglądarki albo narzędzie przeglądarki agenta). Plik jest wyrażeniem,
 * które zwraca JSON: { summary, failing[], results[{ name, pass, details }] }.
 * pass === null oznacza "nie dotyczy tej szerokości albo pomiar niewiarygodny", a brakujący element to FAIL z opisem,
 * nigdy wyjątek przerywający przebieg.
 *
 * Poniżej: kilka narzędzi pomocniczych i cztery przykładowe sprawdzenia (struktura, układ, kolor, ruch).
 */
(async () => {
  const out = [];
  const html = document.documentElement;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const cs = (e, p) => getComputedStyle(e)[p];
  const rect = e => e.getBoundingClientRect();
  const near = (a, b, t = 1) => Math.abs(a - b) <= t;
  const EASE = 'cubic-bezier(0.4, 0, 0.2, 1)';                       // token @ease z variables.less
  const add = (name, pass, details) => out.push({ name, pass, details: details === undefined ? '' : details });
  const t = async (name, fn) => {                                    // jeden check: wynik albo FAIL z opisem
    try {
      const r = await fn();
      add(name, r.pass === null ? null : !!r.pass, r.details);
    } catch (e) { add(name, false, /^(missing|expected):?/.test(e.message) ? e.message : 'exception: ' + e.message); }
  };
  const need = (sel, all) => {
    const els = $$(sel);
    if (!els.length) throw new Error('missing: ' + sel);
    return all ? els : els[0];
  };
  const slides = () => { const s = need('.hero .hero__slide', true); if (s.length !== 2) throw new Error(`expected 2 x .hero__slide, found ${s.length}`); return s; };
  const activeIdx = () => { const a = slides().map((x, i) => (!x.hasAttribute('inert') ? i : -1)).filter(i => i >= 0); return a.length === 1 ? a[0] : -1; };

  // Struktura: jeden <h1>, w pierwszym slajdzie; drugi slajd bez nagłówków
  await t('A4  jedno <h1> w dokumencie, w slajdzie 1; slajd 2 bez nagłówków', () => {
    const s = slides(), h1 = $$('h1');
    return { pass: h1.length === 1 && s[0].contains(h1[0]) && !$('h1,h2,h3,h4', s[1]), details: `h1 ${h1.length}` };
  });

  // Układ: brak poziomego przewijania
  await t('B0  brak poziomego przewijania: scrollWidth <= innerWidth', () => ({
    pass: html.scrollWidth <= window.innerWidth && document.body.scrollWidth <= window.innerWidth,
    details: `scrollWidth ${html.scrollWidth} innerWidth ${window.innerWidth}` }));

  // Kolor: koło strzałki z tokenu @c-overlay-20, ikona 24 x 24
  await t('C1  koło strzałki: tło rgba(16, 16, 17, 0.2), ikona rgb(231, 231, 231), svg 24 x 24', () => {
    const bad = [];
    [need('.slider__btn--prev'), need('.slider__btn--next')].forEach(b => {
      const svg = $('svg', b), r = rect(svg);
      if (cs(b, 'backgroundColor') !== 'rgba(16, 16, 17, 0.2)') bad.push('bg ' + cs(b, 'backgroundColor'));
      if (cs(svg, 'color') !== 'rgb(231, 231, 231)') bad.push('icon ' + cs(svg, 'color'));
      if (!near(r.width, 24, 0.6) || !near(r.height, 24, 0.6)) bad.push(`svg ${r.width.toFixed(0)}x${r.height.toFixed(0)}`);
    });
    return { pass: bad.length === 0, details: bad.join(' ; ') || 'ok' };
  });

  // Ruch: cross-fade animuje tylko opacity, 0,6 s, ease-in-out; nieaktywny slajd znika z opóźnieniem
  await t('D1  slajdy: transition tylko opacity, 0.6s, @ease; nieaktywny z opóźnieniem 0.6s, aktywny bez', () => {
    const s = slides(), a = activeIdx() < 0 ? 0 : activeIdx(), act = s[a], ina = s[1 - a];
    const okAll = s.every(x => cs(x, 'transitionProperty') === 'opacity' && cs(x, 'transitionDuration') === '0.6s' && cs(x, 'transitionTimingFunction') === EASE);
    return { pass: okAll && parseFloat(cs(act, 'transitionDelay')) === 0 && near(parseFloat(cs(ina, 'transitionDelay')), 0.6, 0.001),
      details: s.map(x => `${cs(x, 'transitionProperty')}/${cs(x, 'transitionDuration')}/delay ${cs(x, 'transitionDelay')}`).join(' | ') };
  });

  const summary = { total: out.length, pass: out.filter(r => r.pass === true).length, fail: out.filter(r => r.pass === false).length, skipped: out.filter(r => r.pass === null).length };
  return JSON.stringify({ summary, failing: out.filter(r => r.pass === false).map(r => `${r.name} -- ${r.details}`), results: out });
})()
