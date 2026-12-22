(function initScrollStack(){
  if (!("requestAnimationFrame" in window) || !("matchMedia" in window)) return;
  const main = document.querySelector("main");
  const hero = main && main.querySelector(".hero");
  const heroInner = hero && hero.querySelector(".hero-inner");
  const catalog = main && main.querySelector(".catalog");
  if (!main || !hero || !heroInner || !catalog) return;
  const groups = Array.from(catalog.querySelectorAll(".app-grid")).map(grid => ({
    grid, cards: Array.from(grid.querySelectorAll(".app-card"))
  }));
  const mobile = window.matchMedia("(prefers-reduced-motion:no-preference) and (max-width:520px) and (min-height:500px)");
  const wide = window.matchMedia("(prefers-reduced-motion:no-preference) and (min-width:521px) and (min-height:580px)");
  const clamp = value => Math.max(0, Math.min(1, value));
  let frame = 0;
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  function update(){
    frame = 0;
    // Keep sticky cards disabled if large text, a short viewport or added store
    // controls would make their content taller than the available reading area.
    const vh = window.innerHeight;
    for (const {grid,cards} of groups){
      const enabled = mobile.matches && cards.length>1 &&
        cards.every((card,i) => card.offsetHeight + 76 + i*13 + 28 <= vh);
      grid.toggleAttribute("data-stack",enabled);
    }
    const heroEnabled = wide.matches && hero.offsetHeight + 88 + 28 <= vh;
    main.toggleAttribute("data-hero-stack",heroEnabled);
    // Read positions before mutating animated styles in this animation frame.
    const measurements = groups.map(({grid,cards}) => ({
      cards, enabled:grid.hasAttribute("data-stack"),
      rects:cards.map(card=>card.getBoundingClientRect())
    }));
    const heroRect = hero.getBoundingClientRect();
    const catalogRect = catalog.getBoundingClientRect();
    const heroCover = heroEnabled
      ? clamp((heroRect.bottom - catalogRect.top) / Math.max(heroRect.height-28,1))
      : 0;
    heroInner.style.setProperty("--stack-cover",heroCover.toFixed(3));
    for (const {cards,enabled,rects} of measurements){
      cards.forEach((card,i) => {
        const rect=rects[i], next=rects[i+1];
        const cover=enabled && next
          ? clamp((rect.bottom-next.top)/Math.max(rect.height-28,1))
          : 0;
        card.style.setProperty("--stack-cover",cover.toFixed(3));
      });
    }
  }
  window.addEventListener("scroll",schedule,{passive:true});
  window.addEventListener("resize",schedule,{passive:true});
  for (const query of [mobile,wide]) {
    if (query.addEventListener) query.addEventListener("change",schedule);
    else if(query.addListener) query.addListener(schedule);
  }
  if ("ResizeObserver" in window){
    const resizeObserver=new ResizeObserver(schedule);
    resizeObserver.observe(hero);
    resizeObserver.observe(catalog);
  }
  schedule();
})();
