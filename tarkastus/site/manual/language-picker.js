(() => {
  const picker = document.querySelector('.guide-language-picker');
  if (!picker) return;
  const summary = picker.querySelector('summary');
  const links = [...picker.querySelectorAll('a[data-guide-language]')];
  const anchor = () => /^#(?:contents|start|profile|calendar|diary|time|plan|cost|stock|safety|pdf|backup|drive|account)$/
    .test(location.hash) ? location.hash : '';
  if (document.body.hasAttribute('data-guide-index')) {
    const requested = new URLSearchParams(location.search).get('lang');
    if (requested !== null) {
      const language = requested.toLowerCase();
      const code = language === 'nb' || language === 'nb-no' ? 'no'
        : language === 'pt-pt' ? 'pt' : language === 'cs-cz' ? 'cs' : language;
      const link = links.find(a => a.dataset.guideLanguage === code) || links[0];
      location.replace(link.href + anchor());
      return;
    }
  }
  const updateAnchors = () => {
    for (const link of links) link.hash = anchor();
  };
  updateAnchors();
  addEventListener('hashchange', updateAnchors);
  document.addEventListener('pointerdown', event => {
    if (picker.open && !picker.contains(event.target)) picker.open = false;
  });
  picker.addEventListener('keydown', event => {
    if (event.key === 'Escape' && picker.open) {
      picker.open = false;
      summary.focus();
      event.preventDefault();
    }
  });
  picker.addEventListener('focusout', event => {
    if (event.relatedTarget && !picker.contains(event.relatedTarget)) picker.open = false;
  });
})();
