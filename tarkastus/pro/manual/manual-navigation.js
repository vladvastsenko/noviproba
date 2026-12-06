const labels = {
  "bg": [
    "Съдържание",
    "Език на ръководството"
  ],
  "cs": [
    "Obsah",
    "Jazyk příručky"
  ],
  "da": [
    "Indhold",
    "Vejledningens sprog"
  ],
  "de": [
    "Inhalt",
    "Sprache des Handbuchs"
  ],
  "el": [
    "Περιεχόμενα",
    "Γλώσσα οδηγού"
  ],
  "en": [
    "Contents",
    "Guide language"
  ],
  "es": [
    "Índice",
    "Idioma de la guía"
  ],
  "et": [
    "Sisukord",
    "Juhendi keel"
  ],
  "fi": [
    "Sisällys",
    "Oppaan kieli"
  ],
  "fr": [
    "Sommaire",
    "Langue du guide"
  ],
  "hr": [
    "Sadržaj",
    "Jezik priručnika"
  ],
  "hu": [
    "Tartalom",
    "Az útmutató nyelve"
  ],
  "is": [
    "Efnisyfirlit",
    "Tungumál handbókar"
  ],
  "it": [
    "Indice",
    "Lingua della guida"
  ],
  "lt": [
    "Turinys",
    "Vadovo kalba"
  ],
  "lv": [
    "Saturs",
    "Rokasgrāmatas valoda"
  ],
  "nb": [
    "Innhold",
    "Språk for veiledningen"
  ],
  "pl": [
    "Spis treści",
    "Język instrukcji"
  ],
  "pt": [
    "Índice",
    "Idioma do manual"
  ],
  "ro": [
    "Cuprins",
    "Limba ghidului"
  ],
  "ru": [
    "Содержание",
    "Язык руководства"
  ],
  "sk": [
    "Obsah",
    "Jazyk príručky"
  ],
  "sl": [
    "Kazalo",
    "Jezik priročnika"
  ],
  "sv": [
    "Innehåll",
    "Guidens språk"
  ],
  "uk": [
    "Зміст",
    "Мова посібника"
  ]
};
(() => {
  const by = id => document.getElementById(id);
  const picker = document.querySelector('.guide-language-picker');
  const summary = picker.querySelector('summary');
  const choices = [...picker.querySelectorAll('a[data-guide-language]')];
  let selected = 'ru';
  const refreshAnchors = () => {
    const hash = /^#(?:contents|chapter-[1-9]\d?)$/.test(location.hash) ? location.hash : '';
    choices.forEach(a => { a.hash = hash; });
  };
  refreshAnchors();
  addEventListener('hashchange', refreshAnchors);
  document.addEventListener('pointerdown', e => { if (picker.open && !picker.contains(e.target)) picker.open = false; });
  picker.addEventListener('focusout', e => { if (e.relatedTarget && !picker.contains(e.relatedTarget)) picker.open = false; });
  picker.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || !picker.open) return;
    picker.open = false;
    summary.focus();
    e.preventDefault();
  });
  const clean = k => ({ no: 'nb', 'nb-no': 'nb', 'pt-pt': 'pt', 'cs-cz': 'cs' }[k] || k);
  fetch('locales.json?v=2').then(r => {
    if (!r.ok) throw Error(r.status);
    return r.json();
  }).then(data => {
    let saved = '';
    try { saved = localStorage.getItem('tarkastus-pro-language') || localStorage.getItem('tarkastus-language') || ''; } catch {}
    selected = clean((new URLSearchParams(location.search).get('lang') || saved || 'en').toLowerCase());
    if (!Object.hasOwn(data, selected)) selected = 'en';
    const d = data[selected];
    const [contents, language] = labels[selected];
    document.documentElement.lang = selected;
    document.title = 'Tarkastus Pro — ' + d.ui[0];
    by('heading').textContent = d.ui[0];
    by('subtitle').textContent = d.ui[1];
    by('platform').textContent = d.ui[5];
    by('status').textContent = d.ui[4];
    by('pro-toc-heading').textContent = contents;
    by('pro-lang-label').textContent = language;
    const actions = by('pro-actions').querySelectorAll('a');
    [contents, d.chapters[4][0], d.ui[2]].forEach((label, i) => { actions[i].textContent = label; });
    const sections = by('chapters').querySelectorAll('section');
    const links = by('toc').querySelectorAll('a');
    d.chapters.forEach(([h,b],i) => {
      sections[i].querySelector('h2').textContent = h;
      sections[i].querySelector('p').textContent = b;
      sections[i].querySelector('.back').textContent = '↑ ' + contents;
      links[i].textContent = h;
    });
    choices.forEach(a => {
      if (a.dataset.guideLanguage !== selected) { a.removeAttribute('aria-current'); return; }
      a.setAttribute('aria-current','page');
      by('pro-current').replaceChildren(...Array.from(a.children, n => n.cloneNode(true)));
    });
    const cloud = ['en','fi','sv','nb','da','et','lv','lt','ru','fr','es','it','de','pl'].includes(selected) ? selected : 'en';
    document.querySelectorAll('.guide-footer a, .guide-brand').forEach(a => {
      const url = new URL(a.href);
      url.searchParams.set('lang', url.pathname === '/tarkastus/manual/' ? (cloud === 'nb' ? 'no' : cloud) : selected);
      a.href = url.href;
    });
    try { localStorage.setItem('tarkastus-pro-language', selected); } catch {}
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'});
  }).catch(() => { by('error').classList.add('show'); });
})();
