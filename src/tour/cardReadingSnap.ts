import { readingStations } from './reading';
import { filmStations, hasVideoGallery } from './filmReading';

const stations = [readingStations[2], filmStations[1], ...(hasVideoGallery ? [filmStations[2]] : [])];
const gestureGap = 180; // Same quiet interval as the tool rail and film gallery.

/** Only vertical wheel input in the immersive tour can arm a reading stop. */
export function createCardReadingSnap() {
  let lastInput = -Infinity;
  let pending = false;
  let direction = 0;
  let held: number | undefined;

  function reset() {
    pending = false;
    held = undefined;
    direction = 0;
    lastInput = -Infinity;
  }

  // Run before the card handlers. Otherwise inertia can start paging through
  // the gallery as soon as the arriving panel appears under a stationary mouse.
  function wheel(event: WheelEvent) {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey ||
        !event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
    const now = event.timeStamp;
    const sign = Math.sign(event.deltaY);
    const tinyReversal = event.deltaMode === 0 && Math.abs(event.deltaY) < 1.5;
    if (held !== undefined && now - lastInput < gestureGap && (sign === direction || tinyReversal)) {
      lastInput = now;
      pending = !event.cancelable;
      if (event.cancelable) event.preventDefault();
      event.stopPropagation();
      return;
    }
    held = undefined;
    pending = true;
    lastInput = now;
    direction = sign;
  }

  // Use actual document movement, including browser wheel scaling and coalescing.
  // A wheel handled by a card or a nested scroller never moves the document.
  function destination(from: number, to: number, pixelH: number) {
    // A busy WebGL frame can delay the first scroll by more than a gesture gap.
    // Use the gap to group input samples, never to drop that first movement.
    if (!direction || (!pending && performance.now() - lastInput >= gestureGap)) return;
    pending = false;
    if (held !== undefined) return held; // Also catch non-cancelable momentum.
    if ((to - from) * direction <= 0) return;
    const ordered = direction > 0 ? stations : [...stations].reverse();
    for (const station of ordered) {
      // Scroll positions can round by a CSS pixel. Don't recapture the same
      // station when the next gesture starts from its rounded resting point.
      if ((station.stop - from) * direction <= pixelH) continue;
      const reveal = station.start + (station.end - station.start) * (direction > 0 ? .2 : .88);
      if ((to - reveal) * direction < 0) continue;
      held = station.stop;
      return held;
    }
  }

  return { reset, wheel, destination };
}
