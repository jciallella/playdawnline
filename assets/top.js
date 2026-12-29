/* Back to top: shows up after one screen of scrolling, on every page that loads this file */
(() => {
  const css = document.createElement('style');
  css.textContent = `#toTop{position:fixed;right:max(18px,env(safe-area-inset-right));bottom:max(18px,env(safe-area-inset-bottom));z-index:30;display:flex;align-items:center;gap:9px;height:48px;padding:0 18px 0 14px;border:1px solid rgba(255,196,107,.55);border-radius:6px;background:rgba(11,14,22,.88);color:#ffc46b;font:700 18px/1 RajdhaniIC,Rajdhani,sans-serif;cursor:pointer;opacity:0;visibility:hidden;transform:translateY(10px);transition:opacity .2s,transform .2s,visibility .2s,background .15s,color .15s}
#toTop.on{opacity:1;visibility:visible;transform:none}#toTop:hover{background:#ffc46b;color:#1a1005}#toTop:focus-visible{outline:2px solid #ffc46b;outline-offset:3px}
@media(max-width:640px){#toTop{width:48px;padding:0;justify-content:center}#toTop span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}}
@media(prefers-reduced-motion:reduce){#toTop{transition:none}}@media print{#toTop{display:none}}body>footer,footer{padding-bottom:88px!important}`;
  document.head.append(css);
  const b = document.createElement('button');
  b.id = 'toTop'; b.type = 'button';
  b.innerHTML = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 16.5V4M4.5 9.5 10 4l5.5 5.5"/></svg><span>Back to top</span>';
  b.onclick = () => {
    scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
    const home = document.querySelector('nav a, a'); if (home) home.focus({ preventScroll: true });
  };
  document.body.append(b);
  const see = () => b.classList.toggle('on', scrollY > innerHeight);
  addEventListener('scroll', see, { passive: true }); addEventListener('resize', see); see();
})();
