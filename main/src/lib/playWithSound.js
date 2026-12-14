/**
 * Start a video with sound. Browsers often block sound until the visitor has interacted with the
 * page; if so, the video plays muted for now and the sound comes back at the first click, tap or
 * key press anywhere (a press on a mute/unmute button, marked data-video-mute, is left to that
 * button's own toggle).
 *
 * @param {HTMLVideoElement} el
 * @param {boolean} muted  the visitor's current mute choice
 * @param {(muted: boolean) => void} setMuted  updates that choice in the component's state
 */
// Events after which the browser counts the page as interacted with (a touch only counts once the
// finger lifts, so touchstart/pointerdown are too early and unmuting there gets the video paused).
const GESTURES = ['pointerup', 'touchend', 'keydown', 'click'];
const pending = new Set();

function onGesture(e) {
  GESTURES.forEach((g) => document.removeEventListener(g, onGesture, true));
  const callbacks = [...pending];
  pending.clear();
  if (e.target.closest?.('[data-video-mute]')) return;
  callbacks.forEach((cb) => cb());
}

function unmuteOnFirstGesture(cb) {
  if (!pending.size) GESTURES.forEach((g) => document.addEventListener(g, onGesture, true));
  pending.add(cb);
}

export function playWithSound(el, muted, setMuted) {
  el.muted = muted;
  el.play().catch((err) => {
    // Only a sound block is handled here; an interrupted play (e.g. paused mid-start) is not.
    if (err?.name !== 'NotAllowedError' || el.muted) return;
    el.muted = true;
    setMuted(true);
    el.play().catch(() => {});
    unmuteOnFirstGesture(() => setMuted(false));
  });
}
