export default function HeroSection() {
  return (
    <section className="video-pin-section-2">
      <div className="inside-video-section-2">
        <div className="ripple w-embed">
          <canvas id="rippleCanvas" style={{ opacity: "0", pointerEvents: "none" }} />
        </div>
        <div className="div-block-112">
          <div className="hero-title-2">
            <div className="div-block-122">
              <div className="div-block-123">
                <div className="div-block-126">
                  <div className="div-block-125" />
                  <div data-as="h3" className="heading-163">
                    SOFTWARE 3.0
                  </div>
                </div>
                <h1 className="heading-161">
                  {"Reinventing how "}
                  <span className="gradient-1">technology</span>
                  {" is built."}
                </h1>
                <p className="paragraph-26 home">
                  <strong className="bold-text-28">
                    Reveriext unites human creativity and intelligent systems to help modern teams design, build, and
                    scale the future of technology
                  </strong>
                </p>
              </div>
              <div className="div-block-145">
                <a href="#ecosystem" className="link-block-28 w-inline-block">
                  <div className="ecosystem-button">
                    <div className="gradient-inner">
                      <div data-as="h3" className="heading-162">
                        Explore Ecosystem
                      </div>
                    </div>
                    <img
                      data-dim=""
                      width="23"
                      height="23"
                      loading="lazy"
                      src="/images/arrow-black-ce6b91.svg"
                      alt=""
                      className="image-129"
                    />
                  </div>
                </a>
              </div>
            </div>
          </div>
          <div className="div-block-124">
            <img
              data-dim=""
              width="1710"
              height="507"
              src="/images/homepage-loading-img.webp"
              fetchPriority="high"
              sizes="(max-width: 1710px) 100vw, 1710px"
              srcSet="/images/homepage-loading-img-p-500.webp 500w, /images/homepage-loading-img-p-800.webp 800w, /images/homepage-loading-img-p-1080.webp 1080w, /images/homepage-loading-img-p-1600.webp 1600w, /images/homepage-loading-img.webp 1710w"
              alt="Digital art of two hands reaching toward each other made of black and white binary code digits."
              className="loading-image"
            />
            <div className="w-embed">
              <div className="hero-video-wrapper">
                <video className="intro-video" muted playsInline preload="auto">
                  <source src="/videos/hero_video_cropped.mp4" type="video/mp4" />
                </video>{" "}
                <video className="scroll-video" muted playsInline preload="none">
                  <source src="/videos/Hero-Illustration-P2-1.mp4" type="video/mp4" />
                </video>
              </div>
            </div>
          </div>
          <div className="div-block-144">
            <a href="#ecosystem" className="link-block-29 w-inline-block">
              <div className="div-block-146">
                <div className="gradient-inner">
                  <div data-as="h3" className="heading-162">
                    Explore Ecosystem
                  </div>
                </div>
                <img
                  data-dim=""
                  width="23"
                  height="23"
                  loading="lazy"
                  src="/images/arrow-black-aec064.svg"
                  alt=""
                  className="image-129"
                />
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
