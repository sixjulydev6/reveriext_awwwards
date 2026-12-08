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
    onReady(() => {
      gsap.registerPlugin(ScrollTrigger);

      const section = document.querySelector(".purpose-section");
      const v1 = document.querySelector(".video-1");
      const v2 = document.querySelector(".video-2");
      const loopBlocks = [
        document.querySelector(".loop-block._01"),
        document.querySelector(".loop-block._03"),
        document.querySelector(".loop-block._04"),
        document.querySelector(".loop-block._02"),
      ].filter(Boolean);

      let videoPlayed = false;

      /* ---------------- VIDEO ---------------- */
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
              v2.play();
            },
            { once: true },
          );
        },
      });

      /* ---------------- PIN + LOOP BLOCKS ---------------- */
      gsap.set(loopBlocks, { opacity: 0, y: 20 });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=200%", // scroll length
            pin: true,
            scrub: true,
            pinSpacing: true,
            anticipatePin: 1,
            // markers: true // enable for debugging
          },
        })
        .to(loopBlocks, {
          opacity: 1,
          y: 0,
          stagger: 0.5,
          ease: "none",
        });

      /* ---------------- WEBFLOW FIX ---------------- */
      ScrollTrigger.refresh();
    });
  }

  {
    onReady(() => {
      gsap.registerPlugin(ScrollTrigger);

      const pinSection = document.querySelector(".div-block-389");
      const blackScreen = pinSection.querySelector(".black_screen");
      const headings = [
        pinSection.querySelector(".heading-252.scaling"),
        pinSection.querySelector(".heading-252.building"),
        pinSection.querySelector(".heading-252.rethinking"),
        pinSection.querySelector(".heading-252.untangling"),
      ].filter(Boolean);
      const ifYouAre = document.querySelector(".if-your-are");
      const complexSystems = document.querySelector(".complex-systems");

      // ── INITIAL STATES ──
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
          pinType: "fixed",
          pinSpacing: true,
          scrub: true,
          anticipatePin: 1,
          // markers: true
        },
      });

      /* STEP 1 — SHOW HEADINGS ONE BY ONE */
      tl.to(headings, {
        opacity: 1,
        duration: 0.6,
        stagger: 1,
        ease: "power1.out",
      });

      /* STEP 2 — HIDE ALL HEADINGS */
      tl.to(headings, {
        opacity: 0,
        duration: 0.6,
        ease: "power1.out",
      });

      /* STEP 3 — SWITCH TEXT */
      tl.to(ifYouAre, {
        opacity: 0,
        duration: 0.5,
        ease: "power1.out",
      });

      tl.to(
        complexSystems,
        {
          opacity: 1,
          duration: 0.5,
          ease: "power1.out",
        },
        "<",
      );

      /* STEP 4 — HIDE BLACK SCREEN */
      tl.to(blackScreen, {
        opacity: 0,
        duration: 0.2,
        ease: "power1.out",
      });

      tl.to({}, { duration: 1 });
    });

    // refresh once after full load
    onLoad(() => {
      ScrollTrigger.refresh();
    });
  }
}
