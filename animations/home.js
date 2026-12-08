import { gsap, ScrollTrigger } from "./gsap";
import { loadVideo, onCanPlay, onLoad, onReady, playNearScreen, reducedMotion } from "./helpers";

export default function init() {
  {
    (function () {
      "use strict";

      // Ensure GSAP is loaded before running
      if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
        console.error("ReveriExt Animation: GSAP or ScrollTrigger not loaded");
        return;
      }

      // Register GSAP plugins
      gsap.registerPlugin(ScrollTrigger);

      // Cache DOM elements with null checks
      const container = document.querySelector(".rx-animation-container");
      const skipButton = document.querySelector(".rx-skip-purpose");
      const mottoSection = document.querySelector(".rx-motto-section");

      if (!container) {
        console.error("ReveriExt Animation: Container not found");
        return;
      }

      // Main animation timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".rx-animation-container",
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
          pin: ".rx-sticky-wrapper",
          onEnter: function () {
            gsap.to(".rx-skip-purpose", { autoAlpha: 0.75, duration: 0.3 });
          },
          onLeaveBack: function () {
            gsap.to(".rx-skip-purpose", { autoAlpha: 0, duration: 0.3 });
          },
          onLeave: function () {
            // Animation complete
          },
        },
      });

      // Hide navbar during animation (Webflow navbar classes - only if they exist)
      var navbarElements = document.querySelectorAll(".navbar-no-shadow-2, .navbar-wrapper-3");
      if (navbarElements.length > 0) {
        tl.to(navbarElements, { opacity: 0, duration: 0.35 }, 0);
      }

      // Phase 1: "reverie" is already visible, only subtitle fades in
      tl.to(".rx-text-dream", { opacity: 1, duration: 0.6 }, "+=0.3");

      // Hold for viewing
      tl.to({}, { duration: 0.85 });
      // Phase 2: Instant swap - hide simple reverie + subtitle, show animated version
      tl.set(".rx-text-dream", { opacity: 0 });
      tl.set(".rx-text-reverie", { opacity: 0 });
      tl.set(".rx-state-1", { opacity: 1 });

      // Scale up and transform
      tl.to(".rx-reverie-fixed", { scale: 1.5, duration: 0.85 }, "+=0.4");
      tl.to(
        [".rx-quote-start", ".rx-quote-end"],
        { opacity: 0, width: 0, padding: 0, margin: 0, duration: 0.6, ease: "power2.inOut" },
        "<",
      );
      tl.to(".rx-motto-label.rx-philosophy-label", { opacity: 0, duration: 0.35 }, "<");
      tl.to(".rx-re-text", { opacity: 0, duration: 0.35 }, "+=0.25");
      tl.to(".rx-re-img", { opacity: 1, duration: 0.35 }, "<");
      tl.to(
        ".rx-verie-text",
        { opacity: 0, width: 0, padding: 0, margin: 0, duration: 0.85, ease: "power2.inOut" },
        "+=0.35",
      );
      tl.to(".rx-re-img", { opacity: 0, duration: 0.35 }, "<");
      tl.to(".rx-re-img-color", { opacity: 1, duration: 0.35 }, "<");

      // Scatter words phase
      tl.to(
        [".rx-word-learn", ".rx-word-think", ".rx-word-build", ".rx-word-create"],
        { opacity: 1, duration: 0.8, stagger: 0.16 },
        "+=0.2",
      );
      tl.to(
        [".rx-scatter-words span", ".rx-re-img-color", ".rx-reverie-fixed"],
        { opacity: 0, duration: 0.35 },
        "+=0.7",
      );

      // Next word phase
      tl.to(".rx-text-next", { opacity: 1, duration: 0.6 }, "+=0.2");
      tl.to(".rx-text-pull", { opacity: 1, duration: 0.6 }, "+=0.25");
      tl.to([".rx-text-next", ".rx-text-pull"], { opacity: 0, duration: 0.6 }, "+=0.85");

      // Equation phase
      tl.to(".rx-text-equation", { opacity: 1, duration: 0.8 }, "+=0.2");
      tl.to(
        [".rx-eq-plus", ".rx-eq-ne"],
        { opacity: 0, width: 0, padding: 0, margin: 0, duration: 1.1, ease: "power2.inOut" },
        "+=0.45",
      );

      // Hold on reveriext
      tl.to({}, { duration: 1.5 });

      // Animate black box height from 100% to 1% smoothly over the timeline up to this point
      tl.to(
        ".rx-black-box",
        {
          height: "1%",
          ease: "none",
          duration: tl.duration(),
        },
        0,
      );

      // Curtains phase
      tl.set(".rx-text-equation", { opacity: 0 });
      tl.set([".rx-curtain-top", ".rx-curtain-bottom"], { opacity: 1 });
      tl.set(".rx-gradient-bg", { background: "transparent" });
      tl.set(".rx-motto-section", { opacity: 1 });
      tl.add(function () {
        if (mottoSection) {
          mottoSection.classList.add("rx-active");
        }
      });

      // Curtains open
      tl.to(
        ".rx-curtain-top",
        {
          yPercent: -100,
          opacity: 1,
          duration: 1.3,
          ease: "power2.inOut",
        },
        "+=0.2",
      );

      tl.to(
        ".rx-curtain-bottom",
        {
          yPercent: 100,
          opacity: 1,
          duration: 1.3,
          ease: "power2.inOut",
        },
        "<",
      );

      // Hide skip button
      tl.to(".rx-skip-purpose", { autoAlpha: 0, duration: 0.2 }, "<");

      // Show navbar (only if they exist)
      if (navbarElements.length > 0) {
        tl.to(navbarElements, { opacity: 1, duration: 0.5 }, "<");
      }

      // Hold on motto - pause for users to read content
      // Increased duration to prevent content below from appearing too early on large screens
      tl.to({}, { duration: 5 });

      // Skip button handler
      if (skipButton) {
        const skipToPurpose = function () {
          // Get the end scroll position of the animation
          var scrollTriggerInstance = tl.scrollTrigger;
          var endPosition = scrollTriggerInstance ? scrollTriggerInstance.end : container.offsetHeight;

          // Scroll to end position instantly
          window.scrollTo(0, endPosition);
          // Complete timeline
          tl.progress(1);

          if (mottoSection) {
            mottoSection.classList.add("rx-active");
          }
          // Hide all intermediate animation elements
          gsap.set(
            [
              ".rx-text-reverie",
              ".rx-text-dream",
              ".rx-state-1",
              ".rx-text-next",
              ".rx-text-pull",
              ".rx-text-equation",
              ".rx-scatter-words span",
            ],
            { opacity: 0 },
          );
          gsap.set(".rx-motto-section", { opacity: 1 });
          gsap.set(".rx-skip-purpose", { autoAlpha: 0 });
          gsap.set([".rx-curtain-top", ".rx-curtain-bottom"], { yPercent: -100 });
          gsap.set(".rx-curtain-bottom", { yPercent: 100 });
        };
        skipButton.addEventListener("click", skipToPurpose);

        // Keyboard users reach this link while the animation still covers it.
        const mottoButton = document.querySelector(".rx-motto-button");
        if (mottoButton) {
          mottoButton.addEventListener("focus", function () {
            if (mottoButton.matches(":focus-visible") && tl.progress() < 0.9) skipToPurpose();
          });
        }
      }
    })();
  }

  {
    /* ===============================
   VIDEO LOAD HANDLING
================================ */
    onReady(() => {
      const video = document.querySelector(".loop-video-base");
      const fallback = document.querySelector(".video-fallback");

      if (!video) return;

      // When video is ready to play
      onCanPlay(video, () => {
        video.style.opacity = "1";
        fallback.style.opacity = "0";
      });

      // If video fails (slow / no internet)
      video.addEventListener("error", () => {
        video.style.opacity = "0";
        fallback.style.opacity = "1";
      });

      playNearScreen(video);
    });
  }

  {
    onReady(() => {
      const wrapper = document.querySelector(".globe-video-wrapper");
      const video = wrapper.querySelector(".globe-video");
      const fallback = wrapper.querySelector(".globe-fallback");
      const mobileVideo = document.querySelector(".mobile-globe-video-loop");

      playNearScreen(video);
      if (mobileVideo) {
        if (reducedMotion) mobileVideo.preload = "auto"; // It has no still image, so show the first frame.
        playNearScreen(mobileVideo);
      }

      onCanPlay(video, () => {
        video.style.opacity = "1";
        fallback.style.opacity = "0";
      });

      video.addEventListener("error", () => {
        video.style.opacity = "0";
        fallback.style.opacity = "1";
      });

      wrapper.addEventListener("mouseenter", () => {
        video.pause();
      });

      wrapper.addEventListener("mouseleave", () => {
        if (!reducedMotion) video.play();
      });
    });
  }

  {
    const wrapper = document.querySelector(".reveal-image-wrapper");
    const front = document.querySelector(".reveal-image-front");
    const radius = 210;

    function moveMask(x, y) {
      front.style.maskPosition = `${x - radius}px ${y - radius}px`;
      front.style.webkitMaskPosition = `${x - radius}px ${y - radius}px`;
    }

    /* DESKTOP */
    wrapper.addEventListener("mousemove", (e) => {
      const r = wrapper.getBoundingClientRect();
      moveMask(e.clientX - r.left, e.clientY - r.top);
    });

    /* MOBILE */
    wrapper.addEventListener(
      "touchmove",
      (e) => {
        const r = wrapper.getBoundingClientRect();
        const t = e.touches[0];
        moveMask(t.clientX - r.left, t.clientY - r.top);
      },
      { passive: true },
    );
  }

  {
    // --- WEBGL RIPPLE LOGIC (Encapsulated) ---
    const rippleSystem = (function () {
      const canvas = document.getElementById("rippleCanvas");
      const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      let isRunning = false;

      if (!gl) {
        console.error("WebGL not supported");
        return { start: () => {} };
      }

      gl.getExtension("OES_texture_float");
      gl.getExtension("OES_texture_float_linear");

      const fontCanvas = document.createElement("canvas");
      fontCanvas.width = 768;
      fontCanvas.height = 256;
      const ctx = fontCanvas.getContext("2d");
      ctx.fillStyle = "black";
      ctx.fillRect(0, 0, 768, 256);
      ctx.fillStyle = "white";
      ctx.font = "400 240px Aspekta, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("0", 128, 128);
      ctx.fillText("1", 384, 128);
      ctx.fillText(";", 640, 128);

      const fontTexture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, fontTexture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, fontCanvas);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

      const vertexShaderSource = `
                attribute vec2 a_position;
                varying vec2 vUv;
                void main() {
                    vUv = a_position * 0.5 + 0.5;
                    gl_Position = vec4(a_position, 0.0, 1.0);
                }
            `;

      const updateTrailShaderSource = `
            precision highp float;
            uniform vec2 u_resolution;
            uniform vec2 u_mouse;
            uniform vec2 u_mouse_prev;
            uniform float u_mouse_active;
            uniform sampler2D u_prevBuffer;
            uniform vec2 u_momentum; // Kept for compatibility but unused for flow
            uniform float u_time;
            varying vec2 vUv;
            
            float random(vec2 st) {
                return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
            }
            
            float noise(vec2 p) {
                vec2 i = floor(p);
                vec2 f = fract(p);
                f = f * f * (3.0 - 2.0 * f);
                float a = random(i);
                float b = random(i + vec2(1.0, 0.0));
                float c = random(i + vec2(0.0, 1.0));
                float d = random(i + vec2(1.0, 1.0));
                return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
            }
            
            void main() {
                vec2 uv = vUv;
                
                // Advection with Curl/Spread
                // Medium frequency (8.0 -> 11.0) for little wavy effect
                float noiseVal = noise(uv * 9.5 + u_time * 2.5);
                float angle = noiseVal * 6.28;
                vec2 noiseDir = vec2(cos(angle), sin(angle));
                
                // Medium spread (0.002 -> 0.0028)
                vec2 spread = noiseDir * 0.0028; 
                vec2 flow = vec2(0.0); 
                
                vec2 advection = flow + spread;
                
                vec4 prevColor = texture2D(u_prevBuffer, uv - advection);
                
                // Slower fade out (0.82 -> 0.90) for MEDIUM-LONG tail
                vec4 newColor = prevColor * 0.86;
                
                if (u_mouse_active > 0.5) {
                    vec2 aspect = vec2(u_resolution.x / u_resolution.y, 1.0);
                    vec2 dir = (u_mouse - u_mouse_prev) * aspect;
                    float speed = length(dir) * 16.0;
                    vec2 diff = (uv - u_mouse) * aspect;
                    float dist = length(diff);
                    
                    // Mouse Influence
                    // Decreased factor (40.0 -> 15.0) for WIDER trail
                    float influence = exp(-dist * 22.0) * speed;
                    newColor += vec4(vec3(influence), 1.0);
                }
                
                gl_FragColor = newColor;
            }
        `;

      const displayShaderSource = `
            precision highp float;
            uniform vec2 u_resolution;
            uniform float u_time;
            uniform float u_rippleProgress; // New uniform
            uniform sampler2D u_fontTex;
            uniform sampler2D u_trailTex;
            varying vec2 vUv;
            
            // Noise functions
            vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
            float snoise(vec2 v){
                const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
                vec2 i  = floor(v + dot(v, C.yy) );
                vec2 x0 = v -   i + dot(i, C.xx);
                vec2 i1;
                i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
                vec4 x12 = x0.xyxy + C.xxzz;
                x12.xy -= i1;
                i = mod(i, 289.0);
                vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 )) + i.x + vec3(0.0, i1.x, 1.0 ));
                vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
                m = m*m ; m = m*m ;
                vec3 x = 2.0 * fract(p * C.www) - 1.0;
                vec3 h = abs(x) - 0.5;
                vec3 ox = floor(x + 0.5);
                vec3 a0 = x - ox;
                m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
                vec3 g;
                g.x  = a0.x  * x0.x  + h.x  * x0.y;
                g.yz = a0.yz * x12.xz + h.yz * x12.yw;
                return 130.0 * dot(m, g);
            }
            float fbm(vec2 x) {
                float v = 0.0; float a = 0.5; vec2 shift = vec2(100.0);
                mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.50));
                for (int i = 0; i < 4; ++i) { v += a * snoise(x); x = rot * x * 2.0 + shift; a *= 0.5; }
                return v;
            }
            float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
            
            uniform vec2 u_center; // Responsive center
            void main() {
                vec2 uv = vUv;
                vec2 center = u_center; // Use uniform
                float aspect = u_resolution.x / u_resolution.y;
                
                vec2 uv_corrected = uv; uv_corrected.x *= aspect;
                vec2 center_corrected = center; center_corrected.x *= aspect;
                
                // Trail Logic (Read early for distortion)
                float trailValue = texture2D(u_trailTex, uv).r;
                
                // Ripple Logic - Oval with Edge Distortion
                vec2 toCenter = uv_corrected - center_corrected;
                
                vec2 ovalVector = toCenter;
                ovalVector.y *= 2.0;
                float dist = length(ovalVector);
                
                // Distortion for OUTER edge of oval (outside boundary)
                vec2 outerWarp = vec2(
                    fbm(uv_corrected * 3.0 + u_time * 0.15),
                    fbm(uv_corrected * 3.0 - u_time * 0.15)
                );
                
                // Distortion for INNER edge of oval (inside boundary)
                // Low frequency (1.5) for very few, broad gentle curves
                vec2 innerWarp = vec2(
                    fbm(uv_corrected * 1.5 - u_time * 0.2),
                    fbm(uv_corrected * 1.5 + u_time * 0.2)
                );
                
                // Apply different distortion based on position
                float outerDistortion = outerWarp.x * 0.06 * smoothstep(0.8, 1.5, dist);
                // Inner distortion is subtle (0.10) to keep oval shape
                float innerDistortion = innerWarp.x * 0.10 * smoothstep(0.0, 0.6, dist) * (1.0 - smoothstep(0.6, 1.2, dist));
                
                // NEW: Mouse Interaction - Distort the oval shape where the fluid is
                // This pushes the ripple outwards and makes it wavy where the mouse moves
                float interaction = trailValue * 0.15; // Strength of the push
                float interactionNoise = fbm(uv_corrected * 5.0 + u_time * 3.0); // Add noise to the push
                float totalInteraction = interaction * (1.0 + interactionNoise);
                
                float distortedDist = dist + outerDistortion + innerDistortion - totalInteraction;
                
                // Matrix Grid - NO DISTORTION (Reverted as requested)
                // The text stays stable, only the ripple shape distorts
                vec2 gridUV = uv_corrected;
                vec2 grid = gridUV * 80.0;
                vec2 cellId = floor(grid);
                vec2 cellUV = fract(grid);
                
                float initial = floor(hash(cellId) * 3.0);
                float flips = floor(u_time * 2.0 + hash(cellId) * 10.0);
                float currentNumber = mod(initial + flips, 3.0);
                float texX = (cellUV.x / 3.0) + (currentNumber / 3.0);
                float texY = 1.0 - cellUV.y;
                float textVal = texture2D(u_fontTex, vec2(texX, texY)).r;
                
                float maxDist = 2.2;
                // Use manual progress instead of time loop
                float rippleRadius = u_rippleProgress * maxDist; 
                
                // Animate wave width: Start thin (0.0) and grow to 0.20
                // Slightly thinner band (0.22)
                float waveWidth = 0.22 * smoothstep(0.0, 0.05, u_rippleProgress);
                
                float coreWave = 0.0;
                
                // Only draw if active
                if (u_rippleProgress > 0.0 && u_rippleProgress < 1.0) {
                    
                    // 1. Calculate the wave delta (distance from wavefront to pixel)
                    float delta = rippleRadius - distortedDist;
                    
                    // 2. Variable Tail Width Logic
                    // Normal wave has a fixed width
                    float tailWidth = waveWidth;
                    
                    // If pixel is near edge, increase the tail width heavily
                    // This makes the wave "stick" (linger) at the edges
                    float edgeDistX = min(uv.x, 1.0 - uv.x);
                    float edgeDistY = min(uv.y, 1.0 - uv.y);
                    float edgeDist = min(edgeDistX, edgeDistY);
                    
                    // WIDTH CORRECTION: Constant width everywhere (No sticking)
                    // User requested no width increase at edges
                    float effectiveTail = waveWidth;
                    
                    // 3. Calculate Intensity
                    if (delta < 0.0) {
                        float distFromFront = abs(delta);
                        if (distFromFront < waveWidth) {
                            coreWave = pow(smoothstep(1.0, 0.0, distFromFront / waveWidth), 1.5);
                        }
                    } else {
                        if (delta < effectiveTail) {
                            coreWave = pow(smoothstep(1.0, 0.0, delta / effectiveTail), 1.5);
                        }
                    }
                    
                    float globalFade = 1.0 - smoothstep(0.9, 1.0, u_rippleProgress);

                    // NEW STICKY LOGIC: "Paint" the edges
                    // If near edge, mix in a lingering value based on global progress
                    // This keeps the edge painted without the wave physically being wide
                    float stickZone = 0.04; 
                    float edgeMix = smoothstep(stickZone, 0.0, edgeDist);
                    
                    if (delta > 0.0) {
                        // Blend: Normal Wave -> Lingering Edge Glow
                        // As edgeMix goes to 1.0 (at edge), we use opacity 1.0 * globalFade
                        
                        // Only linger if the wave has actually reached/passed here
                        // Simple check: if delta > 0 (wave passed)
                        // STICK THEN FADE
                        // "delta - 0.2" creates a buffer where it stays bright (STICK)
                        // Then * 6.0 makes it fade fast after that (FADE)
                        float linger = exp(-max(0.0, delta - 0.2) * 6.0); 
                        coreWave = mix(coreWave, linger, edgeMix);
                    }
                    
                    coreWave *= globalFade;
                }
                
                // NO EROSION - Complete oval shape
                
                // Trail Logic
                // trailValue is already defined above
                float totalFluid = max(coreWave, trailValue);
                
                // Wave Spread Effect - radiating waves inside the oval
                // Creates the spreading/rippling effect like in the second image
                float waveSpeed = 0.5; // Even slower internal waves
                float waveFrequency = 8.0;
                float distFromCenter = length(toCenter);
                
                // Multiple waves spreading outward from center
                float spreadWave = sin(distFromCenter * waveFrequency - u_time * waveSpeed);
                spreadWave = spreadWave * 0.5 + 0.5; // Normalize to 0-1
                
                // Only apply inside the oval area (where totalFluid > 0)
                float waveEffect = spreadWave * smoothstep(0.0, 0.3, totalFluid);
                
                // Combine with existing fluid
                float enhancedFluid = totalFluid * (0.7 + waveEffect * 0.6);
                
                // Colors & Glow
                vec3 color1 = vec3(0.64, 0.98, 0.81); // Cyan (Start)
                vec3 color2 = vec3(0.95, 1.0, 0.53);  // Lemon Yellow (End) - Reduced Red slightly
                vec3 baseColor = mix(color1, color2, clamp(dist, 0.0, 1.0)); // Clamp to prevent extrapolation to orange
                
                // Bright colored glow at center of wave
                float centerIntensity = pow(coreWave, 1.5);
                vec3 centerGlow = baseColor * centerIntensity * textVal * enhancedFluid * 8.0;
                
                // Softer colored glow on edges
                float edgeAmount = enhancedFluid * (1.0 - centerIntensity * 0.5);
                vec3 edgeGlow = baseColor * textVal * edgeAmount * 3.0;
                
                // Ambient colored haze
                vec3 ambientGlow = baseColor * enhancedFluid * 0.6;
                
                vec3 finalColor = centerGlow + edgeGlow + ambientGlow;
                
                gl_FragColor = vec4(finalColor, totalFluid);
            }
        `;

      function compileShader(gl, source, type) {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return null;
        return shader;
      }

      function createProgram(gl, vertexShader, fragmentShader) {
        const program = gl.createProgram();
        gl.attachShader(program, vertexShader);
        gl.attachShader(program, fragmentShader);
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
        return program;
      }

      const vertexShader = compileShader(gl, vertexShaderSource, gl.VERTEX_SHADER);
      const updateTrailFrag = compileShader(gl, updateTrailShaderSource, gl.FRAGMENT_SHADER);
      const displayFrag = compileShader(gl, displayShaderSource, gl.FRAGMENT_SHADER);
      const updateProgram = createProgram(gl, vertexShader, updateTrailFrag);
      const displayProgram = createProgram(gl, vertexShader, displayFrag);

      const positionBuffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

      function createFBO() {
        const texture = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, canvas.width, canvas.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        const framebuffer = gl.createFramebuffer();
        gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
        return { texture, framebuffer };
      }

      let fbo1 = createFBO();
      let fbo2 = createFBO();

      // Mouse State
      let targetMouseX = 0,
        targetMouseY = 0;
      let renderMouseX = 0,
        renderMouseY = 0;
      let prevMouseX = 0,
        prevMouseY = 0;
      let mouseActive = 0;
      let mouseVelocity = 0;
      let momentumX = 0,
        momentumY = 0; // Track fluid momentum

      window.addEventListener("mousemove", (e) => {
        const rect = canvas.getBoundingClientRect();
        // Check if mouse is strictly within the canvas visual bounds
        if (e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom) {
          targetMouseX = e.clientX / window.innerWidth;
          targetMouseY = 1.0 - e.clientY / window.innerHeight;
          mouseActive = 1.0;
        } else {
          mouseActive = 0.0;
        }
      });
      window.addEventListener("mouseleave", () => {
        mouseActive = 0;
      });

      function updateMouse() {
        const lerpFactor = 0.15;

        prevMouseX = renderMouseX;
        prevMouseY = renderMouseY;

        if (mouseActive) {
          renderMouseX += (targetMouseX - renderMouseX) * lerpFactor;
          renderMouseY += (targetMouseY - renderMouseY) * lerpFactor;
        }

        const dx = renderMouseX - prevMouseX;
        const dy = renderMouseY - prevMouseY;

        momentumX = momentumX * 0.9 + dx * 0.5;
        momentumY = momentumY * 0.9 + dy * 0.5;

        let instantVelocity = Math.sqrt(dx * dx + dy * dy) * 40.0;
        mouseVelocity = Math.min(instantVelocity, 1.0);
        if (mouseVelocity < 0.005) mouseVelocity = 0;
      }

      let resizeTimeout;
      function resizeCanvas() {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
          const dpr = 1.0;
          canvas.width = Math.floor(window.innerWidth * dpr);
          canvas.height = Math.floor(window.innerHeight * dpr);
          gl.viewport(0, 0, canvas.width, canvas.height);
          fbo1 = createFBO();
          fbo2 = createFBO();
        }, 200);
      }
      window.addEventListener("resize", resizeCanvas);

      const dpr = 1.0;
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      fbo1 = createFBO();
      fbo2 = createFBO();

      let startTime = Date.now();

      let lastTime = 0;
      function render() {
        if (!isRunning) return;

        const now = Date.now();
        if (now - lastTime < 32) {
          requestAnimationFrame(render);
          return;
        }
        lastTime = now;

        updateMouse();
        const currentTime = (now - startTime) / 1000;

        gl.useProgram(updateProgram);
        gl.bindFramebuffer(gl.FRAMEBUFFER, fbo2.framebuffer);
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, fbo1.texture);
        gl.uniform1i(gl.getUniformLocation(updateProgram, "u_prevBuffer"), 0);
        gl.uniform2f(gl.getUniformLocation(updateProgram, "u_resolution"), canvas.width, canvas.height);
        gl.uniform2f(gl.getUniformLocation(updateProgram, "u_mouse"), renderMouseX, renderMouseY);
        gl.uniform2f(gl.getUniformLocation(updateProgram, "u_mouse_prev"), prevMouseX, prevMouseY);
        gl.uniform1f(gl.getUniformLocation(updateProgram, "u_mouse_active"), mouseActive);
        gl.uniform1f(gl.getUniformLocation(updateProgram, "u_mouse_velocity"), mouseVelocity);
        gl.uniform2f(gl.getUniformLocation(updateProgram, "u_momentum"), momentumX, momentumY);
        gl.uniform1f(gl.getUniformLocation(updateProgram, "u_time"), currentTime);
        gl.enableVertexAttribArray(gl.getAttribLocation(updateProgram, "a_position"));
        gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
        gl.vertexAttribPointer(gl.getAttribLocation(updateProgram, "a_position"), 2, gl.FLOAT, false, 0, 0);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

        gl.useProgram(displayProgram);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.viewport(0, 0, canvas.width, canvas.height);

        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);

        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, fontTexture);
        gl.uniform1i(gl.getUniformLocation(displayProgram, "u_fontTex"), 0);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, fbo2.texture);
        gl.uniform1i(gl.getUniformLocation(displayProgram, "u_trailTex"), 1);
        gl.uniform2f(gl.getUniformLocation(displayProgram, "u_resolution"), canvas.width, canvas.height);
        gl.uniform1f(gl.getUniformLocation(displayProgram, "u_time"), currentTime);

        let rippleCY = window.innerWidth < 768 ? 0.42 : 0.32;
        gl.uniform2f(gl.getUniformLocation(displayProgram, "u_center"), 0.5, rippleCY);

        gl.uniform1f(gl.getUniformLocation(displayProgram, "u_rippleProgress"), rippleProgress);

        gl.enableVertexAttribArray(gl.getAttribLocation(displayProgram, "a_position"));
        gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
        gl.vertexAttribPointer(gl.getAttribLocation(displayProgram, "a_position"), 2, gl.FLOAT, false, 0, 0);

        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

        let temp = fbo1;
        fbo1 = fbo2;
        fbo2 = temp;
        requestAnimationFrame(render);
      }

      let rippleProgress = 0.0;

      return {
        start: () => {
          if (!isRunning) {
            isRunning = true;
            startTime = Date.now();
            render();
          }
        },
        trigger: () => {
          let proxy = { val: 0 };
          gsap.fromTo(
            proxy,
            { val: 0.0 }, // Start
            {
              val: 1.0, // End
              duration: 12.0,
              ease: "power1.out",
              onUpdate: function () {
                rippleProgress = proxy.val;
              },
            },
          );
        },
      };
    })();

    onReady(() => {
      gsap.registerPlugin(ScrollTrigger);

      const heroSection = document.querySelector(".video-pin-section-2");
      const introVideo = heroSection.querySelector(".intro-video");
      const scrollVideo = heroSection.querySelector(".scroll-video");
      const heroTitle = heroSection.querySelector(".hero-title-2");
      const divBlock144 = document.querySelector(".div-block-144"); // Mobile container
      const rippleCanvas = document.getElementById("rippleCanvas");

      const loadingImage = heroSection.querySelector(".loading-image");
      const heroText = [heroTitle, divBlock144].filter(Boolean);
      const stillHero = [loadingImage, ...heroText].filter(Boolean);
      const alreadyRevealed =
        getComputedStyle(heroTitle).visibility === "visible";

      // CRITICAL FOR IOS: Set attributes BEFORE trying to play
      [introVideo, scrollVideo].forEach((video) => {
        video.muted = true;
        video.playsInline = true;
        video.setAttribute("playsinline", "");
        video.setAttribute("muted", "");
      });

      gsap.set(introVideo, { opacity: 0, zIndex: 3 });
      gsap.set(scrollVideo, { opacity: 0, zIndex: 3 });
      gsap.set(rippleCanvas, { opacity: 0 });

      let mode = "waiting"; // then "intro" or "still"
      let scrollVideoLoadRequested = false;

      function loadScrollVideo() {
        if (scrollVideoLoadRequested) return;
        scrollVideoLoadRequested = true;
        loadVideo(scrollVideo);
      }

      function startRipple() {
        rippleSystem.start();
        rippleSystem.trigger();
        gsap.set(rippleCanvas, { opacity: 1 });
      }

      /** Shows the scroll video once it can play, then hides what stood in for it. */
      function swapInScrollVideo(hidePlaceholder) {
        const show = () => {
          gsap.set(scrollVideo, { opacity: 1 });
          hidePlaceholder();
        };
        if (scrollVideo.readyState >= 3) show();
        else scrollVideo.addEventListener("canplay", show, { once: true });
      }

      /**
       * Slow connection or reduced motion: headline, button and a still of the
       * hands at once. The still is the same picture as the scroll video's first frame.
       */
      function showStillHero() {
        if (mode !== "waiting") return;
        mode = "still";
        introVideo.pause();
        introVideo.removeAttribute("src");
        introVideo
          .querySelectorAll("source")
          .forEach((source) => source.remove());
        introVideo.load(); // Stops the download.
        gsap.set(stillHero, { opacity: 1, visibility: "visible" });

        if (reducedMotion) return;
        onLoad(() => {
          loadScrollVideo();
          initScroll();
          swapInScrollVideo(() => {
            gsap.set(loadingImage, { opacity: 0, visibility: "hidden" });
            startRipple();
          });
        });
      }

      function revealText(delay) {
        gsap.to(heroText, {
          opacity: 1,
          visibility: "visible",
          duration: 0.6,
          delay,
          ease: "power2.out",
        });
      }

      function playIntro() {
        loadVideo(introVideo);
        introVideo
          .play()
          .then(() => {
            if (mode !== "waiting") return;
            mode = "intro";
            gsap.set(introVideo, { opacity: 1 });
            loadScrollVideo();
            setTimeout(() => {
              if (!videoFinished) revealText(0);
            }, 4500);
          })
          .catch(showStillHero);
      }

      let videoFinished = false;
      introVideo.addEventListener("timeupdate", () => {
        if (
          mode === "intro" &&
          !videoFinished &&
          introVideo.currentTime > introVideo.duration - 0.1
        ) {
          videoFinished = true;
          startRipple();
          // The last intro frame stays up until the scroll video is ready.
          swapInScrollVideo(() => gsap.set(introVideo, { opacity: 0 }));
          initScroll();
          revealText(1);
        }
      });

      if (alreadyRevealed || reducedMotion) {
        showStillHero();
      } else {
        playIntro();
        setTimeout(showStillHero, Math.max(1000, 3000 - performance.now()));
      }

      function initScroll() {
        if (!scrollVideo) {
          return;
        }

        [introVideo, scrollVideo].forEach((v) => {
          v.playsInline = true;
          v.muted = true;
          v.preload = "auto";
        });

        const primeVideo = (vid) => {
          if (vid.readyState < 3) {
            const playPromise = vid.play();
            if (playPromise !== undefined) {
              playPromise
                .then(() => {
                  vid.pause();
                  vid.currentTime = 0;
                })
                .catch(() => {});
            }
          }
        };

        primeVideo(scrollVideo);

        if (scrollVideo.readyState >= 2) {
          setupScroll();
        } else {
          scrollVideo.addEventListener("loadeddata", setupScroll, {
            once: true,
          });
          scrollVideo.addEventListener("canplay", setupScroll, { once: true });
        }
      }

      function setupScroll() {
        const duration = scrollVideo.duration || 10;
        let rippleBackTriggered = false;

        let targetTime = 0;
        let isScrubbing = false;

        function renderVideo() {
          if (isScrubbing) {
            if (!scrollVideo.seeking) {
              const diff = targetTime - scrollVideo.currentTime;

              if (Math.abs(diff) > 0.05) {
                scrollVideo.currentTime += diff * 0.2;
              } else {
                scrollVideo.currentTime = targetTime;
              }
            }
          }
          requestAnimationFrame(renderVideo);
        }
        renderVideo();

        ScrollTrigger.create({
          trigger: heroSection,
          start: "top top",
          end: "+=500",
          pin: false,
          scrub: 0.1,
          pinSpacing: false,
          invalidateOnRefresh: true,
          fastScrollEnd: true,

          onUpdate: (self) => {
            isScrubbing = true;

            targetTime = duration * self.progress;

            if (
              self.direction === -1 &&
              self.progress < 0.15 &&
              !rippleBackTriggered
            ) {
              rippleSystem.trigger();
              rippleBackTriggered = true;
            }
            if (self.progress > 0.2) {
              rippleBackTriggered = false;
            }
          },
        });
      }
    });
  }
}
