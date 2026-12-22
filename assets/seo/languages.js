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
