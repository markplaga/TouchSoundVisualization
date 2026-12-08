// Shared bits for the shader-lab demos: a pointer tracker (0..1, origin bottom-left),
// an error screen, and a tip line that fades after a few seconds.
window.Pointer = { x: 0.5, y: 0.5, down: false, sx: 0.5, sy: 0.5 };
(function () {
  const set = e => { Pointer.x = e.clientX / innerWidth; Pointer.y = 1 - e.clientY / innerHeight; };
  addEventListener('pointermove', set, { passive: true });
  addEventListener('pointerdown', e => { set(e); Pointer.down = true; }, { passive: true });
  addEventListener('pointerup', () => { Pointer.down = false; }, { passive: true });
  addEventListener('pointercancel', () => { Pointer.down = false; }, { passive: true });
  // smoothed copy for nicer motion
  (function ease() { Pointer.sx += (Pointer.x - Pointer.sx) * 0.08; Pointer.sy += (Pointer.y - Pointer.sy) * 0.08; requestAnimationFrame(ease); })();
  addEventListener('error', e => showError(e.message || String(e)));
  addEventListener('unhandledrejection', e => showError((e.reason && e.reason.message) || String(e.reason)));
  setTimeout(() => { const t = document.getElementById('tip'); if (t) t.style.opacity = 0; }, 5000);
})();
function showError(msg) {
  let el = document.getElementById('err');
  if (!el) { el = document.createElement('div'); el.id = 'err'; document.body.appendChild(el); }
  el.textContent = 'This demo could not start: ' + msg;
  el.style.display = 'grid';
}
