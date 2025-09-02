// Core replacer for near-black colors
export const TARGET_A = 'rgb(2,3,8)';    // 深色近黑（中性）
export const TARGET_B = 'rgb(0,26,18)';  // 偏青綠（降低洋紅參與）
export const THRESH = 18;                // 判定「近黑」閾值

const parseRGB = (s) => {
  const m = (s||'').match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
  return m ? [+m[1], +m[2], +m[3]] : null;
};

const isNearBlack = (r,g,b) => r<=THRESH && g<=THRESH && b<=THRESH;

export function tweakElement(el, target=TARGET_A){
  const cs = getComputedStyle(el);

  const c = parseRGB(cs.color);
  if (c && isNearBlack(...c)) el.style.setProperty('color', target, 'important');

  const bc = parseRGB(cs.borderTopColor);
  if (bc && isNearBlack(...bc)) el.style.setProperty('border-color', target, 'important');

  if (el instanceof SVGElement){
    const f = parseRGB(cs.fill);
    if (f && isNearBlack(...f)) el.style.setProperty('fill', target, 'important');
    const s = parseRGB(cs.stroke);
    if (s && isNearBlack(...s)) el.style.setProperty('stroke', target, 'important');
  }
}

export function runOnce(target=TARGET_A){
  document.querySelectorAll('*').forEach(el => tweakElement(el, target));
}

export function enableMutationObserver(target=TARGET_A){
  const o = new MutationObserver(() => runOnce(target));
  o.observe(document.documentElement, {subtree:true, childList:true});
  return o;
}

export function ensurePrintExact(){
  const st = document.createElement('style');
  st.textContent = `*{-webkit-print-color-adjust:exact;print-color-adjust:exact}`;
  document.head.appendChild(st);
}