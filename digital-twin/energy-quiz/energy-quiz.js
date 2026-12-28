/* Energy Quiz (EP2_E1). A playable copy of the exhibit, separate from the tour.
   Open it with:  EnergyQuiz.open({ base: 'energy-quiz/', lang: 'ar', onClose() {} })
   base = folder that holds img/, onClose = called when the visitor leaves (without it no close button is shown). */
window.EnergyQuiz = (() => {
  const SECONDS = 30;

  /* the six objects on the table. x, y, r = place on the photo, on a 2000 x 902 grid */
  const OBJECTS = {
    sun:     { ar: 'الشمس',        en: 'Sun',        x: 423,  y: 497, r: 66 },
    oil:     { ar: 'النفط',        en: 'Oil',        x: 305,  y: 582, r: 96 },
    water:   { ar: 'الماء',        en: 'Water',      x: 497,  y: 678, r: 84 },
    wind:    { ar: 'الرياح',       en: 'Wind',       x: 1527, y: 475, r: 64 },
    uranium: { ar: 'اليورانيوم',   en: 'Uranium',    x: 1605, y: 600, r: 68 },
    geo:     { ar: 'حرارة الأرض',  en: 'Geothermal', x: 1487, y: 684, r: 72 }
  };
  const GRID = ['sun', 'wind', 'water', 'oil', 'uranium', 'geo'];

  /* a = right objects. The order runs from what a source is, to what is happening now, to causes, to effects */
  const QUESTIONS = [
    { a: ['sun'],
      q: { ar: 'الألواح على الأسطح تحول ضوئي إلى كهرباء مباشرة', en: 'Rooftop panels turn my light straight into electricity' },
      why: { ar: 'في الألواح خلايا شمسية تحول الضوء إلى تيار كهربائي من دون أي جزء متحرك.', en: 'The solar cells in the panels change light into electric current with no moving parts.' } },
    { a: ['oil'],
      q: { ar: 'يتم استخدامي لتشغيل معظم السيارات', en: 'I am used to run most cars' },
      why: { ar: 'البنزين والديزل يصنعان من النفط. السيارات الكهربائية تزداد، لكنها ما زالت أقل بكثير.', en: 'Petrol and diesel are made from oil. Electric cars are growing, but there are still far fewer of them.' } },
    { a: ['geo'],
      q: { ar: 'كلما حفرت أعمق في الأرض وجدتني أشد', en: 'The deeper you dig, the stronger you find me' },
      why: { ar: 'في معظم المناطق ترتفع الحرارة نحو 25 إلى 30 درجة مئوية مع كل كيلومتر نحو الأسفل.', en: 'In most places it gets about 25 to 30 °C hotter with every kilometre down.' } },
    { a: ['wind', 'water'],
      q: { ar: 'حركتنا تدير التوربينات مباشرة، بلا نار ولا بخار', en: 'Our movement turns turbines directly, with no fire and no steam' },
      why: { ar: 'الهواء المتحرك يدفع الشفرات، والماء الجاري يدفع التوربين. المصادر الأخرى تحتاج عادة إلى بخار أو غاز ساخن.', en: 'Moving air pushes the blades, and flowing water pushes the turbine. Other sources usually need steam or hot gas.' } },
    { a: ['water'],
      q: { ar: 'أولد نحو 14% من كهرباء العالم، أكثر من أي مصدر متجدد آخر', en: "I make about 14% of the world's electricity, more than any other renewable" },
      why: { ar: 'كان ذلك في عام 2025. الشمس والرياح تقتربان بسرعة، ونصيب كل منهما نحو 9%.', en: 'That was in 2025. Sun and wind are catching up fast, with about 9% each.' } },
    { a: ['wind'],
      q: { ar: 'أدير 99 توربينا في دومة الجندل شمال السعودية', en: 'I turn 99 turbines at Dumat Al Jandal in northern Saudi Arabia' },
      why: { ar: 'قدرة المحطة 400 ميجاواط، وتكفي كهرباؤها نحو 70 ألف منزل.', en: 'The wind farm has a capacity of 400 megawatts, enough for about 70,000 homes.' } },
    { a: ['sun'],
      q: { ar: 'أسخن سطح الأرض فتهب الرياح، وأبخر ماء البحر فينزل المطر', en: 'I warm the ground so the wind blows, and I lift water from the sea so the rain falls' },
      why: { ar: 'لذلك تعود طاقة الرياح وطاقة المياه الجارية في الأصل إلى الشمس.', en: 'That is why the energy in wind and in flowing water comes from the Sun in the first place.' } },
    { a: ['uranium', 'geo'],
      q: { ar: 'نحن الاثنان لا تأتي طاقتنا من الشمس', en: 'We are the two whose energy does not come from the Sun' },
      why: { ar: 'طاقة اليورانيوم مخزنة في نوى ذراته، وحرارة الأرض تأتي من باطنها. أما الرياح والماء والنفط فتعود طاقتها إلى الشمس.', en: "Uranium's energy is stored inside its atoms, and geothermal heat comes from inside the Earth. Wind, water and oil all trace back to the Sun." } },
    { a: ['uranium'],
      q: { ar: 'لا تطلق محطاتي ثاني أكسيد الكربون أثناء عملها، لكن وقودي المستهلك يحتاج إلى حفظ آمن زمنا طويلا', en: 'My power plants give off no carbon dioxide while running, but my used fuel must be stored safely for a very long time' },
      why: { ar: 'يبقى الوقود المستهلك مشعا آلاف السنين، لذلك يحفظ في الماء ثم في حاويات محكمة.', en: 'Used fuel stays radioactive for thousands of years, so it is kept in water and then in sealed containers.' } },
    { a: ['oil'],
      q: { ar: 'حرقي يطلق ثاني أكسيد الكربون، فتزداد حرارة الكوكب', en: 'Burning me gives off carbon dioxide, and the planet gets warmer' },
      why: { ar: 'ثاني أكسيد الكربون يحبس الحرارة في الغلاف الجوي، ومن بين المجسمات الستة النفط وحده وقود نحرقه.', en: 'Carbon dioxide traps heat in the atmosphere. Of the six objects, oil is the only fuel we burn.' } }
  ];

  const TEXT = {
    ar: { dir: 'rtl', name: 'ماذا تعرف عن الطاقة؟', hook: 'هل أنت خبير في مجال الطاقة؟', start: 'المس الشمس لتبدأ', rules: '10 أسئلة، ولكل سؤال 30 ثانية. أجب بلمس المجسمات على الطاولة.',
      count: (n, t) => `السؤال ${n} من ${t}`, one: 'المس المجسم الصحيح', two: 'المس مجسمين', left: 'بقي مجسم واحد', right: 'أحسنت!', wrong: 'ليست هذه.', half: 'واحدة صحيحة من اثنتين.', late: 'انتهى الوقت.', answer: 'الإجابة: ', and: ' و', next: 'السؤال التالي', end: 'شاهد نتيجتك',
      score: (n, t) => `${n} من ${t}`, tiers: ['بداية جيدة. العب مرة أخرى وسترتفع نتيجتك.', 'رائع! أنت تعرف الكثير عن الطاقة.', 'أنت خبير في مجال الطاقة!'], missed: 'أسئلة تستحق نظرة ثانية', again: 'العب مرة أخرى', back: 'عودة إلى المعروضة', close: 'إغلاق الاختبار', swap: 'English', swapLabel: 'Switch to English', secs: 'ثانية متبقية' },
    en: { dir: 'ltr', name: 'Energy Quiz', hook: 'Are you an energy expert?', start: 'Touch the Earth to start', rules: '10 questions, 30 seconds each. Answer by touching the objects on the table.',
      count: (n, t) => `Question ${n} of ${t}`, one: 'Touch the right object', two: 'Touch two objects', left: 'One more object', right: 'Well done!', wrong: 'Not this one.', half: 'One of the two is right.', late: "Time's up.", answer: 'Answer: ', and: ' and ', next: 'Next question', end: 'See your score',
      score: (n, t) => `${n} out of ${t}`, tiers: ['A good start. Play again and your score will climb.', 'Great! You know a lot about energy.', 'You are an energy expert!'], missed: 'Worth a second look', again: 'Play again', back: 'Back to the exhibit', close: 'Close the quiz', swap: 'العربية', swapLabel: 'التبديل إلى العربية', secs: 'seconds left' }
  };

  const CSS = `
.eq{--navy:#030918;--deep:#081a36;--line:#1c3357;--ink:#f3f7fc;--soft:#b4c4d9;--blue:#0098df;--sky:#5cc8ff;--orange:#f7682a;--amber:#f7a83a;--out:cubic-bezier(.23,1,.32,1);
position:fixed;inset:0;z-index:20;overflow:hidden;background:var(--navy);color:var(--ink);font:17px/1.6 "Helvetica Neue LT Arabic","Helvetica Neue","IBM Plex Sans Arabic",Arial,sans-serif;animation:eq-in .3s ease;-webkit-tap-highlight-color:transparent}
@keyframes eq-in{from{opacity:0}}
.eq *{box-sizing:border-box;min-width:0}.eq :is(h2,h3,p,ul){margin:0;padding:0}
.eq button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;touch-action:manipulation}
.eq :focus-visible{outline:3px solid var(--amber);outline-offset:3px}.eq [tabindex="-1"]:focus{outline:0}
.eq-photo{position:absolute;transform-origin:0 0;pointer-events:none;display:block;max-width:none}
.eq-shade{position:absolute;inset:0;pointer-events:none;background:linear-gradient(#030918 0,#030918b3 12%,#03091800 45%)}
.eq-bar{position:absolute;inset:0 0 auto;z-index:3;display:flex;align-items:center;gap:8px;padding:calc(12px + env(safe-area-inset-top,0px)) calc(16px + env(safe-area-inset-right,0px)) 0 calc(16px + env(safe-area-inset-left,0px))}
.eq-bar strong{margin-inline-end:auto;font-size:18px;line-height:1.3}
.eq-bar button{height:44px;min-width:44px;padding:0 16px;border-radius:22px;background:#030918e6;border:1px solid var(--line);font-size:15px;font-weight:500;display:grid;place-items:center}
.eq-bar .eq-x{padding:0}.eq svg{fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.eq-x svg{width:22px;height:22px}
.eq-card{position:absolute;z-index:2;display:flex;flex-direction:column;background:var(--navy);border:1px solid var(--line);border-radius:20px;padding:20px 26px 22px;overflow-y:auto;overscroll-behavior:contain}
.eq-top{display:flex;align-items:center;gap:14px;flex:none}
.eq-ring{width:46px;height:46px;flex:none;stroke-linecap:butt!important}.eq-ring path{stroke-linecap:butt;transition:stroke .3s ease}
.eq-count{font-weight:700;font-size:17px;margin-inline-end:auto}
.eq-clock{position:relative;width:52px;height:52px;flex:none;display:grid;place-items:center;font-weight:700;font-variant-numeric:tabular-nums}
.eq-clock svg{position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg)}.eq-clock circle{stroke-width:5;stroke:#1c3357;stroke-linecap:butt}.eq-clock .go{stroke:var(--sky);stroke-dasharray:100}
.eq-clock.low .go{stroke:var(--orange)}.eq-clock.off{visibility:hidden}
.eq-q{font-weight:700;line-height:1.4;font-size:28px;text-wrap:balance;margin-top:14px!important}
.eq-card>*{animation:eq-up .35s var(--out) backwards}@keyframes eq-up{from{opacity:0;transform:translateY(8px)}}.eq-card>.eq-top{animation:none}
.eq-foot{margin-top:auto;padding-top:16px;display:flex;align-items:center;gap:12px;min-height:72px}
.eq-slots{display:flex;gap:8px}.eq-slots i{width:52px;height:52px;border-radius:50%;border:2px dashed #55749e;background:var(--deep) center/cover;flex:none}.eq-slots i.full{border:3px solid var(--sky)}
.eq-ask{color:var(--soft);font-weight:500}
.eq-why{margin-top:12px!important}.eq-why b{color:var(--sky)}.eq-why.no b{color:#ffb594}
.eq-go{min-height:52px;padding:8px 22px!important;border-radius:14px;background:var(--orange)!important;color:#1a0800!important;font-weight:700!important}
.eq-go.alt{background:var(--deep)!important;color:var(--ink)!important;border:1px solid var(--line)!important}
.eq-hook{color:var(--amber);font-size:21px;font-weight:500;line-height:1.4}.eq-title{font-size:32px;line-height:1.25}
.eq-starts{display:grid;gap:4px;margin-top:16px!important;font-weight:700;font-size:20px}.eq-starts [lang=en]{font-size:17px;font-weight:500}
.eq-start::before,.eq-start::after{content:"";margin:auto}.eq-rules{margin-top:10px!important}
.eq-end{align-items:center;text-align:center}.eq-end .eq-ring{width:104px;height:104px}.eq.table .eq-end .eq-ring{width:80px;height:80px}.eq-end h2{font-size:34px;line-height:1.3;margin-top:8px}.eq-end .eq-foot{width:100%;justify-content:center;flex-wrap:wrap}
.eq-end>:not(.eq-miss){flex:none}.eq-miss{flex:0 1 auto;min-height:74px;overflow-y:auto;overscroll-behavior:contain;align-self:stretch;text-align:start;margin-top:16px}.eq-miss h3{font-size:17px;color:var(--sky)}.eq-miss ul{list-style:none}.eq-miss li{padding:8px 0;border-bottom:1px solid #13294a;font-size:15px;line-height:1.5}.eq-miss li b{display:block}
.eq-objs{position:absolute;inset:0;z-index:1}
.eq-obj{position:absolute;display:grid;place-items:center;border-radius:50%}
.eq-obj i{position:absolute;inset:0;border-radius:50%;border:3px solid transparent;transition:border-color .16s ease,transform .16s var(--out)}
.eq-obj span{position:absolute;bottom:0;left:50%;translate:-50% 60%;white-space:nowrap;font-weight:700;font-size:15px;line-height:1.35;padding:3px 11px;border-radius:14px;background:#030918e6;color:var(--ink);z-index:1}
.eq-obj:active:not(:disabled) i{transform:scale(.95)}
.eq-obj:disabled{cursor:default}
.eq-obj.pick i{border-color:var(--sky)}.eq-obj.pick span{background:var(--sky);color:#00131f}
.eq-obj.ok i{border-color:var(--blue);box-shadow:0 0 0 4px #0098df66}.eq-obj.ok span{background:var(--blue);color:#00131f}
.eq-obj.no i{border-color:var(--orange)}.eq-obj.no span{background:var(--orange);color:#1a0800}
.eq-obj.call i{border-color:var(--orange)}.eq-obj.call i::after{content:"";position:absolute;inset:-3px;border-radius:50%;border:3px solid #fff;animation:eq-pulse 2.2s var(--out) infinite}
.eq-obj.call span{background:var(--orange);color:#1a0800}
@keyframes eq-pulse{0%{transform:scale(1);opacity:.9}75%,100%{transform:scale(1.45);opacity:0}}
.eq.table .eq-obj img{display:none}.eq.table .dim{opacity:.75}
/* phones and small windows: the objects come off the table into a grid */
.eq.grid :is(.eq-photo,.eq-shade){display:none}
.eq.grid .eq-card{padding:16px 18px 18px}
.eq.grid .eq-objs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr));gap:10px;direction:ltr}
.eq.grid .eq-obj{position:relative;border-radius:16px;overflow:hidden;background:var(--deep)}.eq.grid .eq-obj img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.eq.grid .eq-obj i{border-radius:16px;z-index:1;box-shadow:none}.eq.grid .eq-obj i::after{border-radius:16px;inset:0;animation-name:eq-glow}@keyframes eq-glow{0%,100%{opacity:0}50%{opacity:.9}}
.eq.grid .eq-obj span{bottom:7px;translate:-50%;z-index:2;font-size:14px;padding:2px 10px}
.eq.grid .eq-obj:is(.ok,.no,.pick,.call) i{border-width:4px}
.eq.grid .eq-obj.dim img{opacity:.4}
.eq.grid .eq-q{font-size:21px;margin-top:10px!important}.eq.grid .eq-title{font-size:27px}.eq.grid .eq-hook{font-size:18px}.eq.grid .eq-foot{min-height:60px;padding-top:12px}.eq.grid .eq-why{font-size:16px;line-height:1.5}
.eq.short .eq-q{font-size:18px}.eq.short .eq-card{padding:10px 16px 12px}.eq.short .eq-why{font-size:15px;margin-top:6px!important}.eq.short :is(.eq-ring,.eq-clock){width:38px;height:38px}.eq.short .eq-clock{font-size:14px}.eq.short .eq-end .eq-ring{width:60px;height:60px}.eq.short .eq-foot{min-height:50px;padding-top:8px}.eq.short .eq-slots i{width:40px;height:40px}.eq.short .eq-title{font-size:23px}.eq.short .eq-starts{margin-top:8px!important;font-size:17px}.eq.short .eq-go{min-height:44px}.eq.short .eq-end h2{font-size:24px}
.eq.tight .eq-card{padding:12px 16px 14px}.eq.tight .eq-q{font-size:19px}.eq.tight .eq-why{font-size:15px;line-height:1.45;margin-top:8px!important}.eq.tight :is(.eq-ring,.eq-clock){width:42px;height:42px}.eq.tight .eq-foot{min-height:54px;padding-top:10px}.eq.tight .eq-go{min-height:46px}.eq.tight .eq-end .eq-ring{width:64px;height:64px}.eq.tight .eq-end h2{font-size:26px}.eq.tight .eq-slots i{width:42px;height:42px}
.eq.big .eq-card{padding:24px 30px 26px}.eq.big .eq-q{font-size:30px}.eq.big .eq-title{font-size:36px}.eq.big .eq-hook{font-size:23px}.eq.big :is(.eq-why,.eq-rules,.eq-ask){font-size:19px}.eq.big .eq-obj span{font-size:17px}
@media(hover:hover) and (pointer:fine){.eq-obj:hover:not(:disabled) i{border-color:#fff}.eq-go:hover{filter:brightness(1.1)}.eq-bar button:hover{background:#0c2347}}
@media(prefers-reduced-motion:reduce){.eq,.eq *,.eq *::after{animation:none!important;transition-duration:.01ms!important}}`;

  const el = (tag, cls, txt) => { const n = document.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; };
  let active = null;

  function open({ base = '', lang = 'ar', onClose = null, parent = document.body, img = {} } = {}) {
    if (active) active();
    if (!document.getElementById('eq-css')) { const s = el('style', '', CSS); s.id = 'eq-css'; document.head.append(s); }
    const src = n => img[n] || `${base}img/${n}.webp`, before = document.activeElement;
    let U = TEXT[lang], at = -1, picks = [], marks = [], missed = [], left = 0, last = 0, timer = 0, stateNow = 'start';

    const root = el('section', 'eq'), photo = el('img', 'eq-photo'), objs = el('div', 'eq-objs'), card = el('div', 'eq-card'), bar = el('header', 'eq-bar'), title = el('strong'), swap = el('button');
    root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true');
    photo.src = src('table'); photo.alt = ''; objs.setAttribute('role', 'group'); swap.type = 'button';
    bar.append(title, swap);
    if (onClose) { const x = el('button', 'eq-x'); x.type = 'button'; x.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>'; x.onclick = close; bar.append(x); }
    const btn = {};
    GRID.forEach(id => { const b = el('button', 'eq-obj'), im = el('img'); b.type = 'button'; im.src = src(id); im.alt = ''; b.append(im, el('i'), el('span')); b.onclick = () => touch(id); btn[id] = b; objs.append(b); });
    root.append(photo, el('div', 'eq-shade'), objs, card, bar); parent.append(root);

    /* ---------- layout: on a wide screen the real table is the board, otherwise a grid ---------- */
    function layout() {
      const W = root.clientWidth, H = root.clientHeight, table = W >= 900 && H >= 560 && W / H > 1.15, short = !table && H < 520;
      root.classList.toggle('table', table); root.classList.toggle('grid', !table); root.classList.toggle('short', short);
      const put = (n, l, t, w, h) => { n.style.left = l + 'px'; n.style.top = t + 'px'; n.style.width = w + 'px'; n.style.height = h == null ? '' : h + 'px'; };
      for (const n of [card, objs, ...Object.values(btn)]) n.style.cssText = '';
      if (!table) objs.style.inset = 'auto'; root.classList.toggle('big', !table && !short && W > 600 && H > 800); root.classList.toggle('tight', !table && !short && H < 700);
      if (table) {
        const s = Math.max(W / 1640, H / 1100);
        const X = x => W / 2 + (x - 950) * s, Y = y => H + (y - 902) * s;
        put(photo, X(0), Y(0), 2000 * s);
        for (const [id, o] of Object.entries(OBJECTS)) put(btn[id], X(o.x - o.r), Y(o.y - o.r), 2 * o.r * s, 2 * o.r * s);
        const cw = Math.min(700, 738 * s - 14), ch = Math.min(372, H - 100); put(card, W / 2 - cw / 2, Math.max(76, Math.min(H - ch - 24, Y(600) - ch)), cw, ch);
      } else if (short || W > H) {
        const t = 62, w = (W - 36) / 2, rtl = U.dir === 'rtl'; put(card, rtl ? W - 12 - w : 12, t, w, H - t - 10); put(objs, rtl ? 12 : 24 + w, t, w, H - t - 10);
      } else {
        const t = 66, w = Math.min(W - 24, 640), x = (W - w) / 2, gh = Math.min(H * (H < 700 ? .34 : W > 600 ? .48 : .4), w * (w > 500 ? .8 : .72)), b = H - 14; put(objs, x, b - gh, w, gh); put(card, x, t, w, b - gh - 12 - t);
      }
    }

    function ring(size) {
      const cols = ['#0098DF', '#F7682A', '#5CC8FF', '#F7A83A', '#1070C0'], n = QUESTIONS.length; let s = '', lit = 0;
      for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI - Math.PI / 2, b = a + 2 * Math.PI / n * .8, p = t => (24 + 19 * Math.cos(t)).toFixed(2) + ' ' + (24 + 19 * Math.sin(t)).toFixed(2);
        s += `<path d="M${p(a)}A19 19 0 0 1 ${p(b)}" stroke="${marks[i] ? cols[lit++ % 5] : i === at && stateNow === 'ask' ? '#f3f7fc' : marks[i] === false ? '#55749e' : '#1c3357'}" stroke-width="${size || 7}"/>`; }
      const v = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); v.setAttribute('viewBox', '0 0 48 48'); v.setAttribute('class', 'eq-ring'); v.setAttribute('aria-hidden', 'true'); v.innerHTML = s; return v;
    }
    const names = ids => ids.map(i => OBJECTS[i][lang]).join(U.and);
    function paint(fn) { for (const id of GRID) { const b = btn[id], c = fn(id); b.classList.remove('pick', 'ok', 'no', 'call', 'dim'); if (c.cls) b.classList.add(c.cls); b.disabled = !!c.off; b.setAttribute('aria-pressed', c.cls === 'pick'); } }
    function fill(...nodes) { card.classList.toggle('eq-end', stateNow === 'end'); card.classList.toggle('eq-start', stateNow === 'start'); card.replaceChildren(...nodes); card.scrollTop = 0; }
    const button = (txt, fn, alt) => { const b = el('button', 'eq-go' + (alt ? ' alt' : ''), txt); b.type = 'button'; b.onclick = fn; return b; };
    const row = (...n) => { const r = el('div', 'eq-foot'); r.append(...n); return r; };

    /* ---------- screens ---------- */
    function words() {
      U = TEXT[lang]; root.lang = lang; root.dir = U.dir; root.setAttribute('aria-label', U.name); title.textContent = U.name; swap.textContent = U.swap; swap.lang = lang === 'ar' ? 'en' : 'ar'; swap.setAttribute('aria-label', U.swapLabel);
      const x = bar.querySelector('.eq-x'); if (x) x.setAttribute('aria-label', U.close);
      GRID.forEach(id => btn[id].querySelector('span').textContent = OBJECTS[id][lang]);
    }
    function start() {
      stop(); stateNow = 'start'; at = -1; marks = []; missed = []; words(); layout();
      const s = el('p', 'eq-starts'); for (const l of lang === 'ar' ? ['ar', 'en'] : ['en', 'ar']) { const n = el('span', '', TEXT[l].start); n.lang = l; n.dir = TEXT[l].dir; n.style.textAlign = 'start'; if (l !== lang) { n.style.fontSize = '17px'; n.style.fontWeight = 500; n.style.justifySelf = 'start'; } else n.style.fontSize = 'inherit', n.style.fontWeight = 700; s.append(n); }
      title.style.visibility = 'hidden';
      fill(el('h2', 'eq-title', U.name), el('p', 'eq-hook', U.hook), el('p', 'eq-rules', U.rules), s);
      paint(id => id === 'sun' || id === 'geo' ? { cls: 'call' } : { off: 1 });
    }
    function ask() {
      stateNow = 'ask'; picks = []; title.style.visibility = ''; const q = QUESTIONS[at];
      const top = el('div', 'eq-top'), clock = el('div', 'eq-clock'); clock.setAttribute('role', 'timer'); clock.innerHTML = '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20"/><circle class="go" cx="24" cy="24" r="20" pathLength="100"/></svg><b></b>';
      top.append(ring(), el('span', 'eq-count', U.count(at + 1, QUESTIONS.length)), clock);
      const h = el('h2', 'eq-q', q.q[lang]); h.tabIndex = -1;
      const slots = el('div', 'eq-slots'); q.a.forEach(() => slots.append(el('i')));
      fill(top, h, row(slots, el('span', 'eq-ask', q.a.length > 1 ? U.two : U.one)));
      paint(() => ({})); h.focus({ preventScroll: true }); left = SECONDS; run();
    }
    function slots() { card.querySelectorAll('.eq-slots i').forEach((s, i) => { s.classList.toggle('full', !!picks[i]); s.style.backgroundImage = picks[i] ? `url("${src(picks[i])}")` : ''; }); }
    function touch(id) {
      if (stateNow === 'start') { if (id === 'sun' || id === 'geo') { lang = id === 'sun' ? 'ar' : 'en'; words(); layout(); at = 0; ask(); } return; }
      if (stateNow !== 'ask') return; const need = QUESTIONS[at].a.length;
      picks = picks.includes(id) ? picks.filter(p => p !== id) : [...picks, id]; slots();
      if (picks.length === need) return tell();
      paint(i => ({ cls: picks.includes(i) ? 'pick' : '' })); card.querySelector('.eq-ask').textContent = picks.length ? U.left : U.two;
    }
    function tell(late) {
      stop(); stateNow = 'tell'; const q = QUESTIONS[at], hit = picks.filter(p => q.a.includes(p)).length, ok = !late && hit === q.a.length; marks[at] = ok; if (!ok) missed.push(at);
      paint(i => ({ off: 1, cls: q.a.includes(i) ? 'ok' : picks.includes(i) ? 'no' : 'dim' }));
      const top = card.querySelector('.eq-top'); top.replaceChild(ring(), top.firstChild); top.querySelector('.eq-clock').classList.add('off');
      const p = el('p', 'eq-why' + (ok ? '' : ' no')); p.setAttribute('role', 'status');
      p.append(el('b', '', ok ? U.right : late ? U.late : hit ? U.half : U.wrong), ' ' + (ok ? '' : U.answer + names(q.a) + '. ') + q.why[lang]);
      const go = button(at + 1 < QUESTIONS.length ? U.next : U.end, () => { if (++at < QUESTIONS.length) ask(); else end(); });
      card.querySelector('.eq-foot').replaceWith(p, row(go)); go.focus({ preventScroll: true }); if (card.scrollHeight > card.clientHeight) card.scrollTop = card.scrollHeight;
    }
    function end() {
      stateNow = 'end'; const n = marks.filter(Boolean).length, t = QUESTIONS.length, h = el('h2', '', U.score(n, t)); h.tabIndex = -1;
      const nodes = [ring(8), h, el('p', '', U.tiers[n >= 9 ? 2 : n >= 6 ? 1 : 0])];
      if (missed.length) { const m = el('div', 'eq-miss'), ul = el('ul'); missed.forEach(i => { const li = el('li', '', QUESTIONS[i].q[lang]); li.append(el('b', '', names(QUESTIONS[i].a))); ul.append(li); }); m.append(el('h3', '', U.missed), ul); nodes.push(m); }
      const f = row(button(U.again, () => { marks = []; missed = []; at = 0; ask(); })); if (onClose) f.append(button(U.back, close, true));
      fill(...nodes, f); paint(() => ({ off: 1 })); h.focus({ preventScroll: true });
    }

    /* ---------- clock: stops while the page is hidden ---------- */
    function run() { stop(); last = performance.now(); tick(); }
    function stop() { cancelAnimationFrame(timer); timer = 0; }
    function tick() {
      const now = performance.now(); left -= Math.min(1, (now - last) / 1000); last = now; const c = card.querySelector('.eq-clock'); if (!c) return;
      if (left <= 0) return tell(true);
      const s = Math.ceil(left), b = c.querySelector('b'); if (b.textContent !== String(s)) { b.textContent = s; c.setAttribute('aria-label', s + ' ' + U.secs); c.classList.toggle('low', s <= 5); }
      c.querySelector('.go').style.strokeDashoffset = 100 - left / SECONDS * 100; timer = requestAnimationFrame(tick);
    }

    /* the language button restarts from the first screen, because the questions change with it */
    swap.onclick = () => { lang = lang === 'ar' ? 'en' : 'ar'; start(); };
    function key(e) {
      if (e.key === 'Escape' && onClose) { e.stopPropagation(); close(); }
      if (e.key === 'Tab') { const f = [...root.querySelectorAll('button:not(:disabled)')].filter(b => b.offsetParent), a = document.activeElement; if (e.shiftKey && (a === f[0] || !f.includes(a))) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && a === f[f.length - 1]) { e.preventDefault(); f[0].focus(); } }
    }
    function close() { if (!active) return; active = null; stop(); removeEventListener('resize', layout); document.removeEventListener('keydown', key, true); root.remove(); if (before && before.focus) before.focus({ preventScroll: true }); if (onClose) onClose(); }
    addEventListener('resize', layout); document.addEventListener('keydown', key, true);
    active = close; start(); return close;
  }
  return { open, QUESTIONS };
})();
