// Page animations start after React hydration, so the events they wait for
// may already have fired. These helpers run the callback in that case.

/** DOM is always ready once React has hydrated. */
export function onReady(callback) {
  callback();
}

export function onLoad(callback) {
  if (document.readyState === "complete") callback();
  else window.addEventListener("load", callback, { once: true });
}

export const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Runs the callback once, after page load, when the element is less than one screen away. */
export function whenNear(element, callback) {
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      callback();
    },
    { rootMargin: "100% 0px" },
  );
  onLoad(() => observer.observe(element));
}

/** Starts downloading a video that is marked preload="none". */
export function loadVideo(video) {
  video.preload = "auto";
  video.load();
}

/** Plays a looping video only while it is close to the screen. */
export function playNearScreen(video) {
  if (reducedMotion) return;
  new IntersectionObserver(
    (entries) => {
      if (entries[entries.length - 1].isIntersecting) video.play().catch(() => {});
      else video.pause();
    },
    { rootMargin: "50% 0px" },
  ).observe(video);
}

export function onCanPlay(video, callback) {
  if (video.readyState >= 3) callback();
  video.addEventListener("canplay", callback);
}
