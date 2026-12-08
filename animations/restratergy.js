import { gsap, ScrollTrigger } from "./gsap";
import { onLoad, onReady, reducedMotion, whenNear } from "./helpers";

export default function init() {
  {
    onReady(() => {
      const wrap = document.querySelector(".video-wrap");
      const fallback = wrap.querySelector(".video-fallback");

      if (reducedMotion) return; // The still image stays.

      whenNear(wrap, () => {
        // 👉 Create intro video dynamically (KEY FIX)
        const intro = document.createElement("video");
        intro.src = "/videos/restrategy_video.mp4";
        intro.muted = true;
        intro.autoplay = true;
        intro.playsInline = true;
        intro.preload = "auto";

        wrap.appendChild(intro);

        intro
          .play()
          .then(() => {
            fallback.style.opacity = "0";
          })
          .catch(() => {
            // if autoplay fails → image stays
          });

        // When intro ends → create loop video
        intro.addEventListener("ended", () => {
          intro.remove();

          const loop = document.createElement("video");
          loop.src = "/videos/restrategy_loop.mp4";
          loop.muted = true;
          loop.loop = true;
          loop.autoplay = true;
          loop.playsInline = true;
          loop.preload = "auto";

          wrap.appendChild(loop);
          loop.play().catch(() => {});
        });
      });
    });
  }

  {
    onReady(() => {
      gsap.registerPlugin(ScrollTrigger);

      /* =====================================================
           PURPOSE SECTION — VIDEO + LOOP BLOCKS (PIN 1)
        ===================================================== */

      const purposeSection = document.querySelector(".purpose-section");
      const v1 = document.querySelector(".video-1");
      const v2 = document.querySelector(".video-2");
      const loopBlocks = [
        document.querySelector(".loop-block._01"),
        document.querySelector(".loop-block._03"),
        document.querySelector(".loop-block._04"),
        document.querySelector(".loop-block._02"),
      ].filter(Boolean);

      let videoPlayed = false;

      // initial states
      if (v2) v2.style.display = "none";
      gsap.set(loopBlocks, { opacity: 0, y: 20 });

      // play video once
      ScrollTrigger.create({
        trigger: purposeSection,
        start: "top 60%",
        once: true,
        onEnter: () => {
          if (videoPlayed) return;
          videoPlayed = true;

          if (!v1 || !v2) return;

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

      // pin + animate loop blocks
      gsap
        .timeline({
          scrollTrigger: {
            trigger: purposeSection,
            start: "top top",
            end: "+=200%",
            pin: true,
            pinType: "fixed",
            pinSpacing: true,
            scrub: true,
            anticipatePin: 1,
            // markers: true
          },
        })
        .to(loopBlocks, {
          opacity: 1,
          y: 0,
          stagger: 0.5,
          ease: "none",
        });

      const imageSection = document.querySelector(".div-block-255");
      const blocks = gsap.utils.toArray(".div-block-254");
      const textBlocks = gsap.utils.toArray(".div-block-163");

      // ── INITIAL STATES ──
      gsap.set(textBlocks, { opacity: 0 });
      gsap.set(textBlocks[0], { opacity: 1 });
      gsap.set(".final-head", { opacity: 0 });

      // First block image initial state
      gsap.set(".gradient_1st_layer", { opacity: 1 });
      gsap.set(".black_1st_layer", { opacity: 0 });

      let mm = gsap.matchMedia();

      mm.add(
        {
          isMobile: "(max-width: 768px)",
          isDesktop: "(min-width: 769px)",
        },
        (context) => {
          let { isMobile } = context.conditions;
          let yMove = isMobile ? -60 : -130;

          const imageTL = gsap.timeline({
            scrollTrigger: {
              trigger: imageSection,
              start: "top top",
              end: () =>
                isMobile ? "+=" + blocks.length * window.innerHeight * 0.6 : "+=" + blocks.length * window.innerHeight,
              pin: true,
              pinType: "fixed",
              pinSpacing: true,
              scrub: true,
              anticipatePin: 1,
              // markers: true
            },
          });

          blocks.forEach((block, index) => {
            const isLast = index === blocks.length - 1;

            const gradient = block.querySelector(".image-140[class*='gradient']");
            const black = block.querySelector(".image-140[class*='black']");
            const currentText = textBlocks[index];
            const prevText = textBlocks[index - 1];

            /* STEP 1 — IMAGE CROSSFADE (black → gradient) */
            imageTL
              .to(black, {
                opacity: 0,
                duration: 0.5,
                ease: "power1.out",
              })
              .to(
                gradient,
                {
                  opacity: 1,
                  duration: 0.5,
                  ease: "power1.out",
                },
                "<",
              );

            /* STEP 2 — TEXT TRANSITION */
            if (prevText) {
              imageTL.to(
                prevText,
                {
                  opacity: 0,
                  duration: 0.2,
                  ease: "power1.out",
                },
                "<",
              );
            }

            imageTL.to(
              currentText,
              {
                opacity: 1,
                duration: 0.2,
                ease: "power1.out",
              },
              "<0.2",
            );

            /* STEP 3 — MOVE BLOCK UP (ALL BLOCKS) */
            imageTL.to(block, {
              y: yMove,
              duration: 1,
              ease: "none",
            });

            /* STEP 4 — RESET IMAGE (ONLY FOR BLOCKS 1–3) */
            if (!isLast) {
              imageTL
                .to(gradient, {
                  opacity: 0,
                  duration: 0.4,
                  ease: "power1.out",
                })
                .to(
                  black,
                  {
                    opacity: 1,
                    filter: "blur(0px)",
                    duration: 0.4,
                    ease: "power1.out",
                  },
                  "<",
                );
            }
          });

          /* ✅ FINAL STATE — ALL BLOCKS → GRADIENT ONLY */
          /* ✅ FINAL STATE — ALL BLOCKS → GRADIENT ONLY + TEXT OUT */
          /* ✅ FINAL STATE — ALL BLOCKS → GRADIENT ONLY + FINAL HEAD */
          imageTL
            // hide all black layers
            .to(".image-140[class*='black']", {
              opacity: 0,
              duration: 0.6,
              ease: "power1.out",
            })

            // show all gradients
            .to(
              ".image-140[class*='gradient']",
              {
                opacity: 1,
                duration: 0.6,
                ease: "power1.out",
              },
              "<",
            )

            // hide last text
            .to(
              textBlocks[textBlocks.length - 1],
              {
                opacity: 0,
                duration: 0.6,
                ease: "power1.out",
              },
              "<",
            )

            // show final heading
            .to(
              ".final-head",
              {
                opacity: 1,
                duration: 0.6,
                ease: "power1.out",
              },
              "<0.2",
            );
        },
      );
    });

    // refresh ONCE after everything loads
    onLoad(() => {
      ScrollTrigger.refresh();
    });
  }

  {
    onReady(() => {
      gsap.registerPlugin(ScrollTrigger);

      const pinSection = document.querySelector(".div-block-257");
      const blackScreen = pinSection.querySelector(".black_screen");
      const headings = [
        pinSection.querySelector(".heading-209.scaling"),
        pinSection.querySelector(".heading-209.building"),
        pinSection.querySelector(".heading-209.rethinking"),
        pinSection.querySelector(".heading-209.untangling"),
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
