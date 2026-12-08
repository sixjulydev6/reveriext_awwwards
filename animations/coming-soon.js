import { gsap, ScrollTrigger } from "./gsap";
import { onCanPlay, onLoad, onReady } from "./helpers";

export default function init() {
  {
    onReady(() => {
      const el = document.querySelector(".coming-soon");

      const leftAnimated = "Comi";
      const middleStatic = "ng ";
      const rightAnimated = "Soon";

      const chars = "!@#$%^&*()_+-=[]{}<>?/\\|~";

      let leftIterations = 0;
      let rightIterations = 0;

      const interval = setInterval(() => {
        const leftText = leftAnimated
          .split("")
          .map((char, index) => {
            if (index < leftIterations) return leftAnimated[index];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("");

        const rightText = rightAnimated
          .split("")
          .map((char, index) => {
            if (index < rightIterations) return rightAnimated[index];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("");

        el.innerText = leftText + middleStatic + rightText;

        leftIterations += 1 / 3;
        rightIterations += 1 / 3;

        if (leftIterations >= leftAnimated.length && rightIterations >= rightAnimated.length) {
          clearInterval(interval);
          el.innerText = leftAnimated + middleStatic + rightAnimated;
        }
      }, 100);
    });
  }
}
