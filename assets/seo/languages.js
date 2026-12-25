/* Locale URLs remain usable without JavaScript; this preserves the existing menus. */
(()=>{"use strict";
const html=document.documentElement, kind=html.dataset.seoKind, fixed=html.dataset.seoLang;
const roots={home:"/",suite:"/tarkastus/",mynest:"/mynest/",renovateit:"/renovateit/",makeit:"/makeit/","reno-guide":"/renovateit/manual/"};
const storage={home:"vladi-home-language-manual",mynest:"vladi-home-language-manual",suite:"tarkastus-language",renovateit:"renovateit-language",makeit:"makeit-language","reno-guide":"renovateit-language"};
if(!roots[kind])return;
const normalize=l=>l==="no"||l==="nn"?"nb":l;
const langs=new Set(Array.from(document.querySelectorAll('head link[hreflang]'),a=>a.hreflang).filter(l=>l!=="x-default"));
const basic=["en","fi","sv","nb","da","et","lv","lt","ru","fr","es","it","de","pl"];
const allowed=(root,l)=>root==="/makeit/"?basic.includes(l):root==="/tarkastus/"?l!=="nl":l!=="is";
function switchTo(value){
 if(value==="auto"){
  try{localStorage.removeItem(storage[kind])}catch{}
  location.assign(roots[kind]+"?lang=auto"+location.hash);return;
 }
 const lang=normalize(value);if(!langs.has(lang))return;
 try{localStorage.setItem(storage[kind],value)}catch{}
 location.assign(roots[kind]+lang+"/"+location.hash);
}
document.addEventListener("change",e=>{if(e.target.matches('select#language')){e.stopImmediatePropagation();switchTo(e.target.value)}},true);
document.addEventListener("click",e=>{
 const item=e.target.closest('button[data-lang]');if(item){e.preventDefault();e.stopImmediatePropagation();switchTo(item.dataset.lang);return}
 // Legacy links and auto-language pages navigate to the correct locale;
 // generated locale pages already contain ordinary translated hrefs.
 if(!fixed){
  const link=e.target.closest('a[href]');if(!link||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||link.target==="_blank")return;
  const u=new URL(link.href,location.href);if(u.origin!==location.origin||!Object.values(roots).includes(u.pathname))return;
  const lang=normalize(html.lang)||"en";const chosen=allowed(u.pathname,lang)?lang:"en";
  e.preventDefault();location.assign(u.pathname+chosen+"/"+u.hash);
 }
},true);
if(fixed){
 const toggle=document.querySelector('#lang-toggle,#language-button,#langButton'),menu=document.querySelector('#lang-menu,#language-menu,#langMenu');
 if(toggle&&menu){
  const close=()=>{menu.hidden=true;toggle.setAttribute('aria-expanded','false')};
  toggle.addEventListener('click',()=>{menu.hidden=!menu.hidden;toggle.setAttribute('aria-expanded',String(!menu.hidden))});
  document.addEventListener('click',e=>{if(!menu.contains(e.target)&&!toggle.contains(e.target))close()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){close();toggle.focus()}});
 }
}
})();


// Official Play download badges for the published app landing pages.
// The locale routing above is independent of the store links below.
(()=>{
  "use strict";
  const html=document.documentElement;
  const kind=html.dataset.seoKind;
  const fixedHome=kind==="home"&&Boolean(html.dataset.seoLang);
  if(!fixedHome&&kind!=="suite"&&kind!=="mynest"&&kind!=="renovateit"&&kind!=="makeit")return;
  const packages={cloud:"fi.vladi.tarkastuscloud",pro:"fi.vladi.tarkastuspro",site:"fi.vladi.tarkastussite",mynest:"fi.vladi.mynest",renovateit:"fi.vladi.renovateit",makeit:"fi.vladi.makeit"};
  const names={cloud:"Tarkastus Cloud",pro:"Tarkastus Pro",site:"Tarkastus Site",mynest:"MyNest",renovateit:"RenovateIt",makeit:"MakeIt"};
  const base="https://play.google.com/intl/en_us/badges/static/images/badges/";
  const localized=new Set(["en","fi","ru","et","sv","no","da","de","fr","es","it","pt","nl","pl","lt","lv","cs","sk","hu","ro","bg","hr","sl","el"]);
  const asset=()=>{
    const raw=html.lang.toLowerCase().split(/[-_]/)[0];
    const lang=raw==="nb"||raw==="nn"?"no":raw;
    return base+(localized.has(lang)?lang:"en")+"_badge_web_generic.png";
  };
  const url=app=>"https://play.google.com/store/apps/details?id="+packages[app];
  function badge(app){
    const a=document.createElement("a");
    a.dataset.playBadge=app;
    a.href=url(app);
    a.setAttribute("aria-label",names[app]+" — Google Play");
    a.style.cssText="display:inline-flex;align-items:center;max-width:100%;margin:8px 0;text-decoration:none";
    const img=document.createElement("img");
    img.alt="Google Play";
    img.width=164;img.height=63;
    img.style.cssText="display:block;width:164px;max-width:100%;height:auto;aspect-ratio:auto;object-fit:contain;box-shadow:none;border-radius:0";
    img.referrerPolicy="no-referrer";
    img.addEventListener("error",()=>{
      const fallback=base+"en_badge_web_generic.png";
      if(img.src!==fallback)img.src=fallback;
      else{a.textContent="Google Play";a.style.cssText+=";padding:10px 16px;background:#141414;color:white;border-radius:6px;font-weight:700";}
    });
    img.src=asset();
    a.append(img);
    return a;
  }
  function place(parent,app){
    if(!parent||parent.querySelector('[data-play-badge="'+app+'"]'))return;
    parent.append(badge(app));
  }
  function textOnly(el,value){
    if(!el)return;
    const comment=[...el.childNodes].find(n=>n.nodeType===8);
    const text=comment&&comment.nextSibling;
    if(text&&text.nodeType===3){if(text.nodeValue!==value)text.nodeValue=value;}
    else if(el.textContent!==value)el.textContent=value;
  }
  function update(){
    if(fixedHome){
      for(const app of Object.keys(packages)){
        const card=document.querySelector('[data-app="'+app+'"]');
        if(!card)continue;
        const stores=card.querySelector("[data-stores]");
        if(stores){place(stores,app);stores.hidden=false;}
        textOnly(card.querySelector("[data-release]"),"Android · Google Play");
      }
    }else if(kind==="suite"){
      for(const app of ["cloud","pro","site"]){
        const copy=document.querySelector("#"+app+" .copy");
        if(copy&&!copy.querySelector("[data-play-badge]")){
          const h=copy.querySelector("h3");
          if(h)h.insertAdjacentElement("afterend",badge(app));else place(copy,app);
        }
      }
      textOnly(document.querySelector("#site .site-status"),"Android · Google Play");
      // The fifth FAQ refers specifically to Tarkastus Site availability.
      const faq=document.querySelectorAll("#faq details")[4];
      if(faq){
        const p=faq.querySelector("p");
        if(p&&!p.querySelector("[data-play-badge]")){p.replaceChildren();place(p,"site");}
      }
    }else if(kind==="renovateit"){
      place(document.querySelector(".hero .wrap > div"),"renovateit");
    }else if(kind==="makeit"){
      for(const section of document.querySelectorAll(".intro,.closing")){
        if(section.querySelector('[data-play-badge="makeit"]'))continue;
        const row=document.createElement("div");
        const link=badge("makeit");
        link.querySelector("img").style.margin="0";
        row.append(link);
        section.append(row);
      }
    }else{
      place(document.querySelector(".hero .actions"),"mynest");
      place(document.querySelector("#availability .actions"),"mynest");
      textOnly(document.querySelector("#availability .eyebrow"),"Android · Google Play");
      // The final FAQ asks where to download MyNest; show the actual download.
      const faq=[...document.querySelectorAll("#faq details")].at(-1);
      const answer=faq&&faq.querySelector("p");
      if(answer&&!answer.querySelector("[data-play-badge]")){answer.replaceChildren();place(answer,"mynest");}
      const lead=document.querySelector("#availability .last-box > div > p:not(.eyebrow)");
      textOnly(lead,"MyNest · Google Play");
    }
    const src=asset();
    document.querySelectorAll("[data-play-badge] img").forEach(img=>{if(img.getAttribute("src")!==src)img.src=src;});
  }
  update();
  new MutationObserver(update).observe(html,{attributes:true,attributeFilter:["lang"]});
})();

// Developer's Google Play profile, styled to match the social icons.
(()=>{
  "use strict";
  if(document.documentElement.dataset.seoKind!=="home")return;
  const nav=document.querySelector(".social-links");
  if(!nav||nav.querySelector(".social-google-play"))return;
  const a=document.createElement("a");
  a.className="social-link social-google-play";
  a.href="https://play.google.com/store/apps/dev?id=8553675474245310409";
  a.target="_blank";
  a.rel="noopener noreferrer";
  a.setAttribute("aria-label","Google Play — Vladi MTV");
  a.title="Google Play — Vladi MTV";
  a.innerHTML='<span class="social-symbol" aria-hidden="true" style="background:#fff"><svg viewBox="0 0 24 24" width="21" height="21" focusable="false" aria-hidden="true"><path fill="#4285F4" d="M3.4 2.6C2.8 3 2.5 3.6 2.5 4.4v15.2c0 .8.3 1.4.9 1.8L13 12Z"/><path fill="#34A853" d="M3.4 2.6c.7-.5 1.5-.4 2.3 0L17 8 13 12Z"/><path fill="#EA4335" d="M3.4 21.4c.7.5 1.5.4 2.3 0L17 16 13 12Z"/><path fill="#FBBC04" d="m17 8 4.5 2.6c1.1.6 1.1 2.2 0 2.8L17 16l-4-4Z"/></svg></span><span class="social-name">Google Play</span>';
  nav.append(a);
})();

// Matching social and developer-profile tiles at the top and bottom of app landing pages.
(()=>{
  "use strict";
  const kind=document.documentElement.dataset.seoKind;
  const selectors={suite:".hero .wrap > div:first-child",mynest:".hero-grid > div:first-child",renovateit:".hero .wrap > div:first-child",makeit:"main"};
  if(!selectors[kind])return;
  const profiles=[{"label":"TikTok","url":"https://www.tiktok.com/@vladi.fi","svg":"<svg viewBox=\"0 0 24 24\" width=\"19\" height=\"19\" focusable=\"false\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M14.4 3h3.1a5 5 0 0 0 5 4.8v3.1a8.1 8.1 0 0 1-5-1.6v7a6.1 6.1 0 1 1-6-6.1c.3 0 .7 0 1 .1v3.2a3 3 0 1 0 1.9 2.8V3Z\"/></svg>","background":"#121216"},{"label":"Instagram","url":"https://www.instagram.com/app.vladi.fi/","svg":"<svg viewBox=\"0 0 24 24\" width=\"19\" height=\"19\" focusable=\"false\" aria-hidden=\"true\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><circle cx=\"17.5\" cy=\"6.5\" r=\"1.2\" fill=\"currentColor\"/></svg>","background":"linear-gradient(135deg,#7252d1,#cc367f 55%,#ef9340)"},{"label":"YouTube","url":"https://www.youtube.com/@vladiapp-fi","svg":"<svg viewBox=\"0 0 24 24\" width=\"19\" height=\"19\" focusable=\"false\" aria-hidden=\"true\"><rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\"4\" fill=\"currentColor\"/><path d=\"m10 8.7 5.5 3.3-5.5 3.3Z\" fill=\"#ed2024\"/></svg>","background":"#ed2024"},{"label":"Facebook","url":"https://www.facebook.com/1482930808244614","svg":"<svg viewBox=\"0 0 24 24\" width=\"19\" height=\"19\" focusable=\"false\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M14.4 22v-9h3l.5-3.5h-3.5V7.3c0-1 .3-1.7 1.8-1.7H18V2.5a24 24 0 0 0-2.7-.2c-2.7 0-4.6 1.6-4.6 4.7v2.5h-3V13h3v9h3.7Z\"/></svg>","background":"#1877f2"},{"label":"Google Play — Vladi MTV","url":"https://play.google.com/store/apps/dev?id=8553675474245310409","svg":"<svg viewBox=\"0 0 24 24\" width=\"21\" height=\"21\" focusable=\"false\" aria-hidden=\"true\"><path fill=\"#4285F4\" d=\"M3.4 2.6C2.8 3 2.5 3.6 2.5 4.4v15.2c0 .8.3 1.4.9 1.8L13 12Z\"/><path fill=\"#34A853\" d=\"M3.4 2.6c.7-.5 1.5-.4 2.3 0L17 8 13 12Z\"/><path fill=\"#EA4335\" d=\"M3.4 21.4c.7.5 1.5.4 2.3 0L17 16 13 12Z\"/><path fill=\"#FBBC04\" d=\"m17 8 4.5 2.6c1.1.6 1.1 2.2 0 2.8L17 16l-4-4Z\"/></svg>","background":"#fff"}];
  const css=document.createElement("style");
  css.textContent=`
    .vladi-profile-links{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:0 0 18px;max-width:100%;position:relative}
    .vladi-profile-links[data-position="bottom"]{justify-content:center;margin:0 auto 18px;padding:0 12px}
    .vladi-profile-links[data-position="top"][data-app="makeit"]{justify-content:center;margin:0;padding:16px 5%}
    .vladi-profile-link{box-sizing:border-box;display:inline-flex!important;align-items:center;justify-content:center;flex:0 0 44px;width:44px;height:44px;padding:5px!important;border:1px solid #6b819a66;border-radius:12px;background:#25476512;color:#fff;text-decoration:none!important;transition:background .18s,border-color .18s}
    .vladi-profile-link:hover{background:#35629033;border-color:#587c9b}
    .vladi-profile-link:focus-visible{outline:2px solid #2689d6;outline-offset:2px}
    .vladi-profile-symbol{width:30px;height:30px;flex:none;display:grid;place-items:center;border-radius:8px;color:#fff}
    .vladi-profile-symbol svg{display:block;width:19px;height:19px;max-width:100%;margin:0;box-shadow:none}
    .vladi-profile-link:last-child svg{width:21px;height:21px}
    @media(max-width:350px){.vladi-profile-links{gap:5px}}
  `;
  document.head.append(css);
  function row(position){
    const holder=document.createElement("div");
    holder.className="vladi-profile-links";
    holder.dataset.position=position;
    holder.dataset.app=kind;
    holder.setAttribute("role","navigation");
    holder.setAttribute("aria-label","Vladi MTV");
    for(const profile of profiles){
      const a=document.createElement("a");
      a.className="vladi-profile-link";
      a.href=profile.url;
      a.target="_blank";
      a.rel="noopener noreferrer";
      a.setAttribute("aria-label",profile.label);
      a.title=profile.label;
      const symbol=document.createElement("span");
      symbol.className="vladi-profile-symbol";
      symbol.style.background=profile.background;
      symbol.setAttribute("aria-hidden","true");
      symbol.innerHTML=profile.svg;
      a.append(symbol);
      holder.append(a);
    }
    return holder;
  }
  const top=document.querySelector(selectors[kind]);
  const footer=document.querySelector("footer");
  if(top&&!top.querySelector('.vladi-profile-links[data-position="top"]'))top.prepend(row("top"));
  if(footer&&!footer.querySelector('.vladi-profile-links[data-position="bottom"]'))footer.prepend(row("bottom"));
})();
