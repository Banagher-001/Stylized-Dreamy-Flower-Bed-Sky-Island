import { createCursorParticles, type CursorState } from './waterCursorParticles';
import { cursorExtent } from './waterCursorMotion';

const finePointer = '(any-hover: hover) and (any-pointer: fine) and (forced-colors: none)';
const nativeControls = 'iframe, input, textarea, select, video, audio, [contenteditable="true"]';
const interactive = 'button:enabled, a[href], summary, [role="button"], .ar-tool-card, canvas[style*="cursor: pointer"]';

/** A separate, local pointer for the courtyard and each mounted same-origin work. */
export function bindWaterCursor(doc: Document, signal: AbortSignal) {
  const win = doc.defaultView;
  if (!win || signal.aborted) return;
  const enabled = win.matchMedia(finePointer);
  const reduced = win.matchMedia('(prefers-reduced-motion: reduce)');
  const style = doc.createElement('style');
  style.textContent = `
    @media ${finePointer} {
      :root[data-water-pointer], :root[data-water-pointer] *, :root[data-water-pointer] dialog::backdrop {
        cursor: none !important;
      }
      :root[data-water-pointer] :is(${nativeControls}) { cursor: revert !important; }
    }`;
  doc.head.append(style);

  // Isolate the small 2D surface from the works' canvas selectors and styles.
  const layer = doc.createElement('span');
  const side = cursorExtent * 2;
  layer.setAttribute('aria-hidden', 'true');
  layer.style.cssText = `position:fixed;left:0;top:0;width:${side}px;height:${side}px;pointer-events:none;z-index:2147483647;contain:strict;will-change:transform`;
  const canvas = doc.createElement('canvas');
  canvas.style.cssText = 'display:block;width:100%;height:100%';
  layer.attachShadow({ mode: 'closed' }).append(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) { style.remove(); return; }
  const particles = createCursorParticles(ctx);
  const listen = { signal, passive: true, capture: true };
  let frame = 0, lastPaint = 0, x = 0, y = 0;
  let moved = false;
  let state: CursorState = 'free';

  const resize = () => {
    const size = Math.round(side * Math.min(2, win.devicePixelRatio || 1));
    if (canvas.width !== size || canvas.height !== size) {
      canvas.width = canvas.height = size;
      ctx.setTransform(size / side, 0, 0, size / side, size / 2, size / 2);
    }
  };

  const paint = () => {
    const now = win.performance.now();
    particles.draw(x, y, now, state, reduced.matches);
    lastPaint = now;
    moved = false;
  };

  const tick = () => {
    frame = 0;
    if (!layer.isConnected || doc.hidden) { hide(); return; }
    // Keep the wake anchored to the page even on high-refresh displays.
    if (moved || win.performance.now() - lastPaint >= 1000 / 60 - 1) paint();
    if (!reduced.matches) frame = win.requestAnimationFrame(tick);
  };

  const hide = () => {
    if (frame) win.cancelAnimationFrame(frame);
    frame = 0;
    layer.remove();
    doc.documentElement.removeAttribute('data-water-pointer');
    particles.reset();
  };

  const place = (target: Element, pressed: boolean) => {
    if (!enabled.matches || doc.hidden || doc.pointerLockElement || target.closest(nativeControls)) {
      hide();
      return;
    }
    const parent = target.closest('dialog[open]') ?? doc.fullscreenElement ?? doc.body;
    if (!parent) return;
    const next = pressed ? 'pressed' : target.closest(interactive) ? 'hover' : 'free';
    const changed = layer.parentElement !== parent || state !== next;
    layer.style.transform = `translate3d(${x - cursorExtent}px,${y - cursorExtent}px,0)`;
    if (changed) {
      state = next;
      if (layer.parentElement !== parent) parent.append(layer);
      layer.dataset.waterCursor = state;
      resize();
      paint();
      doc.documentElement.toggleAttribute('data-water-pointer', true);
    }
    if (!frame && !reduced.matches) frame = win.requestAnimationFrame(tick);
  };

  const track = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse' || !enabled.matches) { hide(); return; }
    const target = event.target as Element;
    if (!target.closest) return;
    if (!reduced.matches) {
      const now = win.performance.now();
      if (event.type === 'pointerdown' && event.button === 0) particles.press(event.clientX, event.clientY, now);
      // Moving across a control can deliver pointerover before pointermove.
      if (layer.isConnected && (event.clientX !== x || event.clientY !== y)) {
        particles.move(event.clientX, event.clientY, event.clientX - x, event.clientY - y, now);
        moved = true;
      }
    }
    x = event.clientX; y = event.clientY;
    place(target, Boolean(event.buttons & 1));
  };

  function refresh() {
    if (!doc.documentElement.hasAttribute('data-water-pointer')) return;
    const target = doc.elementFromPoint(x, y);
    hide();
    if (target) place(target, false);
  }

  for (const type of ['pointerover', 'pointermove', 'pointerdown', 'pointerup'] as const) {
    doc.addEventListener(type, track, listen);
  }
  doc.addEventListener('pointerout', event => { if (!event.relatedTarget) hide(); }, listen);
  doc.addEventListener('pointercancel', hide, listen);
  doc.addEventListener('visibilitychange', hide, listen);
  doc.addEventListener('pointerlockchange', hide, listen);
  doc.addEventListener('fullscreenchange', refresh, listen);
  // Native modals are in the browser top layer, above any body z-index.
  for (const type of ['toggle', 'close']) {
    doc.addEventListener(type, event => { if ((event.target as Element).tagName === 'DIALOG') refresh(); }, listen);
  }
  win.addEventListener('blur', hide, { signal });
  win.addEventListener('resize', refresh, listen);
  enabled.addEventListener('change', hide, listen);
  reduced.addEventListener('change', refresh, listen);
  signal.addEventListener('abort', () => { hide(); style.remove(); }, { once: true });
}
