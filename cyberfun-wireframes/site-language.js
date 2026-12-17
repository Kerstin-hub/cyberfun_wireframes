(() => {
  const content = window.cyberfunSiteContent;
  if (!content) return;
  const path = location.pathname;
  const pageSheets = [
    ['homepage-unified-booking-v3', 'főoldal'],
    ['birthday-parties-page', 'gyerekszülinapok'],
    ['parties-packages-category', 'gyerekszülinapok'],
    ['adult-parties-page', 'felnőtt bulik'],
    ['corporate-groups-page', 'corporate groups'],
    ['school-groups-page', 'school groups'],
    ['family-fun.html', 'family fun'],
    ['teen-fun.html', 'teen fun'],
    ['adult-fun.html', 'adult fun'],
    ['restaurant.html', 'restaurant'],
    ['plan-your-visit/index.html', 'plan your visit'],
    ['login-page', 'Login&create an account'],
    ['membership-', 'Membership'],
    ['loyalty-club-page', 'Loyalty club']
  ];
  const pageRows = content[pageSheets.find(([part]) => path.includes(part))?.[1]] || [];
  const normalize = value => value.replace(/[’‘]/g, "'").replace(/[–—]/g, '-').replace(/\s+/g, ' ').trim().toLowerCase();
  const makeMap = rows => {
    const map = new Map();
    rows.forEach(([source, hu, en]) => {
      const entry = { hu, en };
      map.set(normalize(source), entry);
      if (!map.has(normalize(en))) map.set(normalize(en), entry);
    });
    return map;
  };
  const navRows = content['főoldal'].filter(row => content['főoldal'].indexOf(row) < 24);
  const commonRows = [
    ['Birthdays & Parties', 'Szülinap & Party', 'Birthday & Parties'],
    ['Birthday & Parties', 'Szülinap & Party', 'Birthday & Parties'],
    ['Kids Birthdays', 'Gyermekszülinapok', "Kids' Birthdays"],
    ['Memberships', 'CyberPass', 'CyberPass'],
    ['Membership', 'CyberPass', 'CyberPass'],
    ['Book now', 'Jegyvásárlás', 'Buy tickets'],
    ['Today: 9:30 - 22:00', 'Mai nyitvatartás: 9:30–22:00', "Today's opening hours: 9:30–22:00"],
    ['Attractions & Tickets', 'Élmények és jegyek', 'Attractions & tickets'],
    ['Directions', 'Megközelítés', 'Directions'],
    ['Contact', 'Kapcsolat', 'Contact'],
    ['Legal', 'Jogi információk', 'Legal information'],
    ['Child details', 'Gyermek adatai', 'Child details'],
    ['Child details (optional)', 'Gyermek adatai (opcionális)', 'Child details (optional)'],
    ['First name', 'Keresztnév', 'First name'],
    ['Last name', 'Vezetéknév', 'Last name'],
    ['Birthday', 'Születési dátum', 'Date of birth'],
    ['Year', 'Év', 'Year'], ['Month', 'Hónap', 'Month'], ['Day', 'Nap', 'Day'],
    ['Hide', 'Jelszó elrejtése', 'Hide password'],
    ['Hide password', 'Jelszó elrejtése', 'Hide password'],
    ['Continue as a guest', 'Vásárlás vendégként', 'Continue as a guest'],
    ['Back to login', 'Vissza a bejelentkezéshez', 'Back to login'],
    ['After 19h: 16+ only', '19:00-tól: csak 16+', 'After 19h: 16+ only'],
    ['Choose duration', 'Válassz játékidőt!', 'Choose duration'],
    ['Choose second attraction', 'Válassz második élményt!', 'Choose second attraction'],
    ['guests', 'fő', 'guests'],
    ['per person', 'fő', 'per person'],
    ['/ person', '/ fő', '/ person'],
    ['Bringing own socks · 0 Ft', 'Saját trambulinzokni · 0 Ft', 'Bringing own socks · 0 Ft'],
    ['Book your attraction', 'Foglald le az élményt!', 'Book your attraction'],
    ['Choose your duration, group size, date and start time.', 'Válassz játékidőt, dátumot, kezdési időpontot és létszámot!', 'Choose your duration, group size, date and start time.'],
    ['Mon', 'H', 'Mon'], ['Tue', 'K', 'Tue'], ['Wed', 'Sze', 'Wed'], ['Thu', 'Cs', 'Thu'],
    ['Fri', 'P', 'Fri'], ['Sat', 'Szo', 'Sat'], ['Sun', 'V', 'Sun'],
    ['General Terms and Conditions', 'Általános Szerződési Feltételek', 'General Terms and Conditions'],
    ['I accept the', 'Elfogadom az', 'I accept the'],
    ['and confirm I am over 18 years old.', 'és kijelentem, hogy elmúltam 18 éves.', 'and confirm I am over 18 years old.'],
    ['I agree to the processing of my personal data as described in the', 'Hozzájárulok személyes adataim kezeléséhez az alábbiak szerint:', 'I consent to the processing of my personal data as described in the'],
    ['Log in', 'Bejelentkezés', 'Log in'],
    ['From', 'Már', 'From'],
    ['Unlimited jumping on school days; 2 hours on weekends and school holidays.', 'Korlátlan ugrálás tanítási napokon; 2 óra hétvégén és iskolai szünetekben.', 'Unlimited jumping on school days; 2 hours on weekends and school holidays.']
  ];
  commonRows.push(
    ['Your details & payment', 'Adatok és fizetés', 'Your details & payment'],
    ['Your details', 'Adataid', 'Your details'],
    ['Your selection', 'A kiválasztott élmény', 'Your selection'],
    ['Name / company', 'Név / cégnév', 'Name / company'],
    ['Email', 'E-mail-cím', 'Email address'],
    ['Email again', 'E-mail-cím megerősítése', 'Confirm email address'],
    ['Phone', 'Telefonszám', 'Phone number'],
    ['Zip code', 'Irányítószám', 'Postcode'],
    ['City', 'Település', 'City'],
    ['Street, number', 'Utca, házszám', 'Street, number'],
    ['Comment', 'Megjegyzés', 'Comment'],
    ['Request VAT invoice', 'Áfás számlát kérek', 'Request VAT invoice'],
    ['VAT number', 'Adószám', 'VAT number'],
    ['Do you have a discount code?', 'Van kedvezménykódod?', 'Do you have a discount code?'],
    ['Discount code', 'Kedvezménykód', 'Discount code'],
    ['Enter discount code', 'Add meg a kedvezménykódot!', 'Enter discount code'],
    ['Apply code', 'Kód érvényesítése', 'Apply code'],
    ['Log in to use discount codes.', 'A kedvezménykódok használatához jelentkezz be.', 'Log in to use discount codes.'],
    ['Online Payment with debit card', 'Online bankkártyás fizetés', 'Online payment by bank card'],
    ['SimplePay - through a secure online payment system.', 'SimplePay – biztonságos online fizetési rendszer.', 'SimplePay – through a secure online payment system.'],
    ['Debit card payment information', 'Bankkártyás fizetési tájékoztató', 'Card payment information'],
    ['Please read and agree to the General Terms and Conditions.', 'Kérjük, olvasd el és fogadd el az Általános Szerződési Feltételeket.', 'Please read and agree to the General Terms and Conditions.'],
    ['GT&Cs', 'ÁSZF', 'Terms & Conditions'],
    ['Finalize purchase', 'Vásárlás véglegesítése', 'Finalize purchase'],
    ['Tickets subtotal', 'Jegyek összesen', 'Tickets subtotal'],
    ['Grip socks', 'Trambulinzokni', 'Grip socks'],
    ['Single Ticket', 'Belépőjegy', 'Single ticket'],
    ['Individual Liability Declaration', 'Egyéni felelősségvállalási nyilatkozat', 'Individual Liability Declaration'],
    ['I have read, understood and accepted the Liability Declaration.', 'Elolvastam, megértettem és elfogadom a felelősségvállalási nyilatkozatot.', 'I have read, understood and accepted the Liability Declaration.'],
    ['Complete registration', 'Regisztráció véglegesítése', 'Complete registration'],
    ['Close', 'Bezárás', 'Close'],
    ['Loyalty Program', 'Cyber Club', 'Cyber Club'],
    ['Food options', 'Étkezési lehetőségek', 'Food options'],
    ['Choose your cake', 'Válassz tortát!', 'Choose your cake'],
    ['Parties & Packages', 'Szülinap & Party', 'Birthday & Parties'],
    ['Corporates & Groups', 'Iskolai csoportok', 'School Groups'],
    ['Loyalty Club', 'Cyber Club', 'Cyber Club'],
    ['Jump socks · 850 Ft / pair (size selected on site)', 'Trambulinzokni · 850 Ft/pár (méretválasztás a helyszínen)', 'Jump socks · 850 Ft / pair (size selected on site)']
  );
  const general = makeMap([...content['Foglaló'], ...content['lábléc'], ...commonRows, ...content['Login&create an account']]);
  const navigation = makeMap([...commonRows, ...navRows]);
  const footer = makeMap([...commonRows, ...navRows, ...content['lábléc']]);
  const page = makeMap([...commonRows, ...pageRows]);
  const booking = makeMap([...commonRows, ...content['Foglaló']]);
  const originals = new WeakMap();
  const attributes = new WeakMap();
  const composites = new WeakMap();
  const sourceText = element => {
    if (!element) return '';
    const composite = composites.get(element);
    if (composite) return composite.source;
    return [...element.childNodes].map(node => node.nodeType === Node.TEXT_NODE
      ? originals.get(node)?.source ?? node.data
      : node.nodeType === Node.ELEMENT_NODE ? sourceText(node) : '').join('');
  };
  window.CyberfunLanguage = { sourceText };
  let language = 'en';
  try { language = localStorage.getItem('cyberfun-attraction-language') === 'hu' ? 'hu' : 'en'; } catch {}
  const skip = element => element.closest('script,style,noscript,svg,[data-language],.attraction-language,[data-no-translate]');
  function dictionary(element) {
    if (element.closest('footer,.site-footer')) return footer;
    if (element.closest('header,nav,.utility,.utility-bar')) return navigation;
    if (element.closest('form.checkout,.ticket-checkout')) return booking;
    return page;
  }
  function lookup(value, element) {
    const key = normalize(value);
    if (key === 'request a school visit' && element.closest('a,button') && path.includes('school-groups-page')) {
      const request = content['school groups'].find(row => row[0] === 'Request school visit');
      if (request) return request[language === 'hu' ? 1 : 2];
    }
    const entry = dictionary(element).get(key) || general.get(key);
    if (entry) return entry[language];
    if (language !== 'hu') return value;
    let match = value.match(/^Number of guests \(min\. (\d+)(?:, max\. (\d+))?\)$/);
    if (match) return 'Vendégek száma (min. ' + match[1] + (match[2] ? ', max. ' + match[2] : '') + ')';
    match = value.match(/^Min\. (\d+)$/);
    if (match) return 'Min. ' + match[1];
    match = value.match(/^October (\d{4})$/);
    if (match) return match[1] + '. október';
    match = value.match(/^(Jump|Pixel|Karaoke|Lasertag|Darts) · (.+)$/);
    if (match) return (match[1] === 'Jump' ? 'Trambulin' : match[1]) + ' · ' + lookup(match[2], element);
    match = value.match(/^(.* Ft) per person · Minimum (\d+) guests? \((Fri-Sun|Mon-Thu)\)$/);
    if (match) return match[1] + '/fő · Minimum ' + match[2] + ' fő (' + (match[3] === 'Fri-Sun' ? 'P–V' : 'H–Cs') + ')';
    match = value.match(/^Prices and minimum guest numbers vary by day and activity\.(?: Maximum (\d+) guests for the selected activity\.)?$/);
    if (match) return 'Az árak és a minimális létszám naponként és élményenként változnak.' + (match[1] ? ' A kiválasztott élményen legfeljebb ' + match[1] + ' fő vehet részt.' : '');
    return value;
  }
  function translateText(node) {
    const element = node.parentElement;
    if (!element || skip(element) || element.closest('[data-content-composite]')) return;
    let state = originals.get(node);
    if (!state || node.data !== state.rendered) state = { source: node.data };
    const translated = lookup(state.source, element);
    const leading = state.source.match(/^\s*/)[0], trailing = state.source.match(/\s*$/)[0];
    state.rendered = translated === state.source ? state.source : leading + translated + trailing;
    if (node.data !== state.rendered) node.data = state.rendered;
    originals.set(node, state);
  }
  function translate() {
    observer.disconnect();
    // Composite copy may contain emphasis, but never replace links, inputs or their handlers.
    document.querySelectorAll('h1,h2,h3,h4,p,li,summary,dd,dt,.wire-image').forEach(element => {
      if (skip(element) || element.querySelector('a,input,button,select,textarea,details,ul,ol')) return;
      let state = composites.get(element);
      if (!state && element.children.length && dictionary(element).has(normalize(element.textContent))) {
        state = { source: element.textContent };
        composites.set(element, state);
        element.setAttribute('data-content-composite', '');
      }
      if (state) {
        const translated = lookup(state.source, element);
        if (element.textContent !== translated) element.textContent = translated;
      }
    });
    document.querySelectorAll('option:not([value])').forEach(option => { option.value = option.textContent; });
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) translateText(walker.currentNode);
    document.querySelectorAll('[placeholder],[aria-label],[title]').forEach(element => {
      if (skip(element)) return;
      let state = attributes.get(element);
      if (!state) { state = {}; attributes.set(element, state); }
      ['placeholder', 'aria-label', 'title'].forEach(attribute => {
        if (!element.hasAttribute(attribute)) return;
        if (!(attribute in state)) state[attribute] = element.getAttribute(attribute);
        element.setAttribute(attribute, lookup(state[attribute], element));
      });
    });
    document.documentElement.lang = language;
    document.querySelectorAll('[data-language]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.language === language)));
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  let scheduled = false;
  const observer = new MutationObserver(() => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => { scheduled = false; translate(); });
  });
  let controls = document.querySelector('.attraction-language');
  if (!controls) {
    controls = document.createElement('div');
    controls.className = 'attraction-language';
    controls.setAttribute('role', 'group');
    controls.setAttribute('aria-label', 'Language / Nyelv');
    controls.innerHTML = '<button type="button" lang="en" data-language="en">EN</button><button type="button" lang="hu" data-language="hu">HU</button>';
    const old = document.querySelector('.wire-language') || [...document.querySelectorAll('a,span')].find(element => /^HU\s*\/\s*EN$/.test(element.textContent.trim()) && !element.children.length);
    if (old) old.replaceWith(controls);
    else (document.querySelector('.utility-bar,.utility') || document.body).prepend(controls);
  }
  const style = document.createElement('style');
  if (controls.parentElement !== document.body) controls.parentElement.classList.add('cf-language-bar');
  style.textContent = '.attraction-language{display:inline-flex!important;gap:4px;align-items:center;flex-shrink:0}.attraction-language button{border:1px solid #cbd5e1;background:#fff;color:#18212b;padding:6px 10px;font:inherit;font-size:13px;cursor:pointer;border-radius:4px;min-width:38px}.attraction-language button[aria-pressed="true"]{background:#18212b;color:#fff}.utility-bar,.utility{flex-wrap:wrap}.cf-localized p,.cf-localized h1,.cf-localized h2,.cf-localized h3,.cf-localized a,.cf-localized button{overflow-wrap:anywhere}.cf-localized .wire-links,.cf-localized .nav-links{flex-wrap:wrap}.cf-localized .password-wrap input{padding-right:170px}.cf-localized .show-password{max-width:160px}.cf-localized .utility:has(.attraction-language){display:flex}';
  document.head.append(style);
  const mobileStyle = document.createElement('style');
  mobileStyle.textContent = '.cf-localized .utility-bar:has(.attraction-language),.cf-localized .utility:has(.attraction-language){display:flex!important;align-items:center;justify-content:flex-end;min-height:40px}.cf-localized .utility-bar:has(.attraction-language)>:not(.attraction-language),.cf-localized .utility:has(.attraction-language)>:not(.attraction-language){flex-shrink:1}@media(max-width:680px){.cf-localized .utility-bar,.cf-localized .utility{padding:6px 12px}.cf-localized .utility-bar .opening-status{font-size:11px}}';
  document.head.append(mobileStyle);
  const barStyle = document.createElement('style');
  barStyle.textContent = '.cf-localized .cf-language-bar{display:flex!important;flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:8px;min-height:40px;padding:6px 12px}.cf-localized .cf-language-bar .attraction-language{border:0;padding:0}';
  document.head.append(barStyle);
  document.body.classList.add('cf-localized');
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-language]');
    if (!button) return;
    language = button.dataset.language;
    try { localStorage.setItem('cyberfun-attraction-language', language); } catch {}
    document.dispatchEvent(new CustomEvent('cyberfun-language-change', { detail: language }));
    translate();
  });
  translate();
})();
