import { gsap, ScrollTrigger } from "./gsap";
import { onCanPlay, onLoad, onReady } from "./helpers";

export default function init() {
  {
    (function () {
      if (window.innerWidth < 991) return;

      let activeCard = null;

      const cards = document.querySelectorAll(".team_block");

      cards.forEach((card) => {
        const flipBtn = card.querySelector(".flip-button");
        if (!flipBtn) return;

        // FIRST CLICK → OPEN
        flipBtn.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopImmediatePropagation();

          // close other card
          if (activeCard && activeCard !== card) {
            closeCard(activeCard);
          }

          if (card.classList.contains("is-flipped")) return;

          card.classList.add("is-flipped");
          card.classList.remove("is-opened");
          activeCard = card;
        });
      });

      // OUTSIDE CLICK → CLOSE
      document.addEventListener("click", (e) => {
        if (!activeCard) return;

        if (!activeCard.contains(e.target)) {
          closeCard(activeCard);
          activeCard = null;
        }
      });

      function closeCard(card) {
        card.classList.remove("is-flipped");
        card.classList.add("is-opened");

        setTimeout(() => {
          card.classList.remove("is-opened");
        }, 400);
      }
    })();
  }
}
