"use client";

import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const showBlogsNavigation = false;
  const link = (href: string, className: string) =>
    href === pathname
      ? { href, className: `${className} w--current`, "aria-current": "page" as const }
      : { href, className };

  return (
    <>
      <a
        href="#content"
        className="rx-skip-link"
        data-dev-skip=""
        onClick={(event) => {
          // Webflow's script cancels the browser's own focus move on # links.
          event.preventDefault();
          document.getElementById("content")?.focus();
        }}
      >
        Skip to content
      </a>
      <div className="navbar-no-shadow-2">
        <div
          data-animation="default"
          data-collapse="medium"
          data-duration="400"
          data-easing="ease"
          data-easing2="ease"
          role="banner"
          className="navbar-no-shadow-container-2 w-nav"
        >
          <div className="container-regular-2">
            <div className="navbar-wrapper-4">
              <a aria-label="Reveriext home" {...link("/", "navbar-brand-3 w-nav-brand")}>
                <img
                  data-dim=""
                  width="344"
                  height="67"
                  loading="lazy"
                  src="/images/logo_new.svg"
                  alt=""
                  className="image-128"
                />
              </a>
              <nav role="navigation" className="nav-menu-wrapper-2 w-nav-menu">
                <ul role="list" className="nav-menu-9 w-list-unstyled">
                  <li className="list-item-4">
                    <a {...link("/about-us", "nav-link-15")}>About</a>
                  </li>
                  <li className="list-item-4">
                    <a {...link("/restratergy", "nav-link-15")}>Strategy</a>
                  </li>
                  <li className="list-item-4">
                    <a {...link("/relabs", "nav-link-15")}>Labs</a>
                  </li>
                  <li className="list-item-4">
                    <a {...link("/reacademy", "nav-link-15")}>Academy</a>
                  </li>
                  {showBlogsNavigation && (
                    <li className="list-item-4">
                      <a {...link("/coming-soon", "nav-link-15")}>Blogs</a>
                    </li>
                  )}
                </ul>
              </nav>
              <a {...link("/contact-reveriext", "link-block-27 w-inline-block")}>
                <div className="nav-button-wrapper-2">
                  <div className="div-block-110">
                    <div className="div-block-111">
                      <div data-as="h3" className="heading-160">
                        Contact Us
                      </div>
                    </div>
                    <img
                      data-dim=""
                      width="23"
                      height="23"
                      loading="lazy"
                      src="/images/arrow-black-ce6b91.svg"
                      alt=""
                      className="image-127"
                    />
                  </div>
                </div>
              </a>
              <div className="menu-button-5 w-nav-button">
                <div className="w-icon-nav-menu" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        data-animation="over-right"
        data-collapse="medium"
        data-duration="500"
        data-easing="ease"
        data-easing2="ease"
        data-no-scroll="1"
        role="banner"
        className="navbar-wrapper-3 w-nav"
      >
        <div className="navbar-container">
          <a aria-label="Reveriext home" {...link("/", "link-block-26 w-inline-block")}>
            <img
              data-dim=""
              width="344"
              height="67"
              loading="lazy"
              src="/images/logo_new.svg"
              alt=""
              className="icon-logo"
            />
          </a>
          <nav role="navigation" className="nav-menu-8 w-nav-menu">
            <div className="navmenu-container">
              <a {...link("/about-us", "nav-link-14 w-nav-link")}>About</a>
              <a {...link("/restratergy", "nav-link-14 w-nav-link")}>Strategy</a>
              <a {...link("/relabs", "nav-link-14 w-nav-link")}>Labs</a>
              <a {...link("/reacademy", "nav-link-14 w-nav-link")}>Academy</a>
              {showBlogsNavigation && (
                <a {...link("/coming-soon", "nav-link-14 w-nav-link")}>
                  Blogs
                </a>
              )}
            </div>
            <a {...link("/contact-reveriext", "link-block-25 w-inline-block")}>
              <div className="div-block-79-mobile">
                <div className="div-block-80-mobile">
                  <div data-as="h3" className="heading-159">
                    Contact Us
                  </div>
                </div>
                <img
                  data-dim=""
                  width="23"
                  height="23"
                  loading="lazy"
                  src="/images/arrow-black.svg"
                  alt=""
                  className="image-125"
                />
              </div>
            </a>
          </nav>
          <div data-w-id="1eb84fdf-917d-ebcf-1d6d-f015925d8080" className="menu-button-6 w-nav-button">
            <img
              data-dim=""
              width="24"
              height="24"
              loading="lazy"
              src="/images/new_menu_icon.svg"
              alt=""
              className="image-126"
            />
            <img
              data-dim=""
              width="24"
              height="24"
              loading="lazy"
              src="/images/new_close_icon.svg"
              alt=""
              className="cloase-mobile"
            />
          </div>
        </div>
      </div>
    </>
  );
}
