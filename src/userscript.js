// ==UserScript==
// @name         near-black-cmy (CMY Composite Black)
// @namespace    https://github.com/yourname/near-black-cmy
// @version      0.1.0
// @description  將純黑/近黑 CSS 顏色替換為深彩色，盡量避開黑色噴頭，提升列印可用性。
// @match        *://*/*
// @run-at       document-end
// @grant        none
// ==/UserScript==
(function(){
  const TARGET = 'rgb(2,3,8)';   // A 方案：深色近黑
  const THRESH = 18;
  const parseRGB = s => {
    const m = (s||'').match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
    return m ? [+m[1], +m[2], +m[3]] : null;
  };
  const isNearBlack = (r,g,b)=> r<=THRESH && g<=THRESH && b<=THRESH;

  function tweak(el){
    const cs = getComputedStyle(el);
    const c = parseRGB(cs.color);
    if (c && isNearBlack(...c)) el.style.setProperty('color', TARGET, 'important');

    const bc = parseRGB(cs.borderTopColor);
    if (bc && isNearBlack(...bc)) el.style.setProperty('border-color', TARGET, 'important');

    if (el instanceof SVGElement){
      const f = parseRGB(cs.fill);
      if (f && isNearBlack(...f)) el.style.setProperty('fill', TARGET, 'important');
      const s = parseRGB(cs.stroke);
      if (s && isNearBlack(...s)) el.style.setProperty('stroke', TARGET, 'important');
    }
  }

  function run(){ document.querySelectorAll('*').forEach(tweak); }
  new MutationObserver(run).observe(document.documentElement, {subtree:true, childList:true});
  run();

  const st = document.createElement('style');
  st.textContent = `*{-webkit-print-color-adjust:exact;print-color-adjust:exact}`;
  document.head.appendChild(st);
})();