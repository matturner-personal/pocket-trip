// A short note on the first visit: this is a demo and nobody in it is real. It never comes back once closed.
(() => {
  const me = document.currentScript, key = (me.dataset.key || 'demo') + '.note';
  try { if (localStorage.getItem(key)) return; } catch {}
  const text = me.dataset.text || 'This is a demo. Everyone in it is made up.';
  const open = () => {
    const n = document.createElement('div');
    n.setAttribute('role', 'status');
    n.style.cssText = 'position:fixed;z-index:2147483000;left:50%;top:calc(10px + env(safe-area-inset-top,0px));transform:translate(-50%,-140%);transition:transform .45s cubic-bezier(.2,.8,.2,1);display:flex;align-items:center;gap:4px;width:max-content;max-width:min(calc(100vw - 24px),34rem);box-sizing:border-box;padding:4px 4px 4px 16px;border-radius:24px;background:#16181D;color:#fff;font:500 14px/1.35 system-ui,-apple-system,"Segoe UI",sans-serif;box-shadow:0 8px 28px rgb(0 0 0/.28)';
    const t = document.createElement('span'); t.textContent = text;
    const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Close this note'); b.textContent = '\u00d7';
    b.style.cssText = 'all:unset;cursor:pointer;width:40px;height:40px;flex:none;text-align:center;font-size:20px;line-height:40px;border-radius:50%';
    b.onfocus = () => (b.style.outline = '2px solid #fff'); b.onblur = () => (b.style.outline = '');
    const shut = () => { n.style.transform = 'translate(-50%,-140%)'; setTimeout(() => n.remove(), 500); try { localStorage.setItem(key, '1'); } catch {} };
    b.onclick = shut; n.append(t, b); document.body.append(n);
    requestAnimationFrame(() => requestAnimationFrame(() => (n.style.transform = 'translate(-50%,0)')));
    setTimeout(() => n.isConnected && shut(), 9000);
  };
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', open) : open();
})();
