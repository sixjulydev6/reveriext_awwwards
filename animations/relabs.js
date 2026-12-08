import { gsap, ScrollTrigger } from "./gsap";
import { loadVideo, onCanPlay, onLoad, onReady, reducedMotion, whenNear } from "./helpers";

export default function init() {
  {
    onReady(() => {
      const wrap = document.querySelector(".video-wrap");
      const fallback = wrap.querySelector(".video-fallback");
      const intro = wrap.querySelector(".video-1");
      const loop = wrap.querySelector(".video-2");

      if (reducedMotion) return; // The still image stays.

      whenNear(wrap, () => {
        loadVideo(intro);
        loadVideo(loop);
      });

      onCanPlay(intro, () => {
        intro.style.opacity = "1";
        fallback.style.opacity = "0";
      });

      intro.addEventListener("error", () => {
        fallback.style.opacity = "1";
      });

      intro.addEventListener("ended", () => {
        intro.style.opacity = "0";
        intro.style.display = "none";

        loop.style.display = "block";
        loop.style.opacity = "1";
        loop.play();
      });
    });
  }

  {
    gsap.registerPlugin(ScrollTrigger);

    /* =========================================================
   VIDEO PLAY ONCE (doesn't affect pin calculations)
========================================================= */
    function initVideo() {
      const section = document.querySelector(".purpose-section");
      const v1 = document.querySelector(".video-1");
      const v2 = document.querySelector(".video-2");

      if (!section || !v1 || !v2) return;

      let videoPlayed = false;
      v2.style.display = "none";

      ScrollTrigger.create({
        trigger: section,
        start: "top 60%",
        once: true,
        onEnter: () => {
          if (videoPlayed || reducedMotion) return;
          videoPlayed = true;

          v1.play().catch(() => {});
          v1.addEventListener(
            "ended",
            () => {
              v1.style.display = "none";
              v2.style.display = "block";
              v2.play().catch(() => {});
            },
            { once: true },
          );
        },
      });
    }

    /* =========================================================
   ALL PINNED SCROLL ANIMATIONS
========================================================= */
    function initScrollAnimations() {
      // ScrollTrigger.clearScrollMemory();
      //  ScrollTrigger.getAll().forEach(st => st.kill());

      const section = document.querySelector(".purpose-section");

      const loopBlocks = [
        document.querySelector(".loop-block._01"),
        document.querySelector(".loop-block._03"),
        document.querySelector(".loop-block._04"),
        document.querySelector(".loop-block._02"),
      ].filter(Boolean);

      if (section && loopBlocks.length) {
        gsap.set(loopBlocks, { opacity: 0, y: 20 });

        gsap
          .timeline({
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "+=200%",
              pin: true,
              pinSpacing: true,
              scrub: true,
              //markers: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          })
          .to(loopBlocks, {
            opacity: 1,
            y: 0,
            stagger: 0.5,
            ease: "none",
          });
      }

      /* ================= SECOND PIN SECTION ================= */

      const pinSection = document.querySelector(".div-block-357");
      if (!pinSection) return;

      const blackScreen = pinSection.querySelector(".black_screen");

      const headings = [
        pinSection.querySelector(".heading-242.scaling"),
        pinSection.querySelector(".heading-242.building"),
        pinSection.querySelector(".heading-242.rethinking"),
        pinSection.querySelector(".heading-242.untangling"),
      ].filter(Boolean);

      const ifYouAre = pinSection.querySelector(".if-your-are");
      const complexSystems = pinSection.querySelector(".complex-systems");

      gsap.set(blackScreen, { opacity: 1 });
      gsap.set(headings, { opacity: 0 });
      gsap.set(ifYouAre, { opacity: 1 });
      gsap.set(complexSystems, { opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinSection,
          start: "top top",
          end: () => "+=" + headings.length * window.innerHeight,
          pin: true,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.to(headings, {
        opacity: 1,
        duration: 0.6,
        stagger: 1,
        ease: "power1.out",
      });

      tl.to(headings, {
        opacity: 0,
        duration: 0.6,
      });

      tl.to(ifYouAre, { opacity: 0, duration: 0.5 });
      tl.to(complexSystems, { opacity: 1, duration: 0.5 }, "<");

      tl.to(blackScreen, { opacity: 0, duration: 0.2 });

      tl.to({}, { duration: 1 });
    }

    /* =========================================================
   PAGE LOAD SEQUENCE (CRITICAL FIX FOR JUMP)
========================================================= */

    onLoad(() => {
      // small delay lets Webflow finish layout calculations
      setTimeout(() => {
        initVideo();
        initScrollAnimations();

        ScrollTrigger.refresh();
      }, 800);
    });

    ScrollTrigger.config({
      ignoreMobileResize: true,
    });
  }
}
