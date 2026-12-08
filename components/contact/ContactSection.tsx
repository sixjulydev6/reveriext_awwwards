"use client";

import { useRef, useState, type KeyboardEvent } from "react";

const onEnter = (action: () => void) => (event: KeyboardEvent) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  event.preventDefault();
  action();
};

/** Two steps: the message, then the sender's details. Webflow's script sends the form. */
export default function ContactSection() {
  const [step, setStep] = useState<1 | 2>(1);
  const message = useRef<HTMLTextAreaElement>(null);
  const firstName = useRef<HTMLInputElement>(null);

  const next = () => {
    if (!message.current?.reportValidity()) return;
    setStep(2);
    requestAnimationFrame(() => firstName.current?.focus());
  };
  const back = () => {
    setStep(1);
    requestAnimationFrame(() => message.current?.focus());
  };
  const button = (action: () => void) => ({
    role: "button",
    tabIndex: 0,
    onClick: action,
    onKeyDown: onEnter(action),
  });

  return (
    <div className="contact-us">
      <div className="hero-2">
        <div className="hide-block">
          <div className="div-block-197">
            <div className="div-block-198" />
            <div data-as="h3" className="contact-us-tagline">
              THANK YOU FOR CONTACTING US
            </div>
          </div>
          <div data-as="h2" className="heading-180">
            We’ve received your message and our team will get back to you soon.
          </div>
          <a href="/" className="link-block-37 w-inline-block">
            <div className="back-to-home">
              <div className="div-block-196">
                <div data-as="h3" className="heading-181">
                  Home
                </div>
              </div>
              <img
                data-dim=""
                width="23"
                height="23"
                loading="lazy"
                src="/images/arrow-black.svg"
                alt=""
                className="image-147"
              />
            </div>
          </a>
        </div>
        <div className="contact-con">
          <div className="heading-179">
            <div className="div-block-197">
              <div className="div-block-198" />
              <div data-as="h3" className="contact-us-tagline">
                CONTACT US
              </div>
            </div>
            <div className="frame-2147223602">
              <h1 data-as="div" className="text-4">
                {"Let’s "}
                <span className="gradient-2 contact">{"build "}</span>what’s next.
              </h1>
              <div className="have-a-question-idea-or-opportunity-in-mind-tell-us-what-youre-working-on-and-well-point-you-in-the heading">
                Have a question, idea, or opportunity in mind? Tell us what you’re working on and we’ll point you in the
                right direction.
              </div>
            </div>
          </div>
          <div className="div-block-174">
            <div className="div-block-178">
              <div className="frame-2147223603">
                <div className="frame-2147223604">
                  <div className="have-a-question-idea-or-opportunity-in-mind-tell-us-what-youre-working-on-and-well-point-you-in-the">
                    Have a question, idea, or opportunity in mind? Tell us what you’re working on and we’ll point you in
                    the right direction.
                  </div>
                </div>
                <div className="frame-2147223527">
                  <div className="frame-2147223604">
                    <div className="text-6">Email</div>
                    <div className="text-7">hello@reveriext.com</div>
                  </div>
                  <div className="frame-2147223604">
                    <div className="text-6">Location</div>
                    <div className="frame-2147223599">
                      <div className="frame-2147223604">
                        <div className="frame-2147223598">
                          <img
                            width="20"
                            height="20"
                            alt=""
                            src="/images/famicons-location-sharp.svg"
                            loading="lazy"
                            className="flip-btn-arrow"
                          />
                          <div className="text-8">India</div>
                        </div>
                        <div className="plot-abc-financial-district-road-no-10-hyderabad-500034">
                          Hitec City, Hyderabad, TS 500081, India
                        </div>
                      </div>
                      <div className="frame-2147223604">
                        <div className="frame-2147223598">
                          <img
                            width="20"
                            height="20"
                            alt=""
                            src="/images/famicons-location-sharp.svg"
                            loading="lazy"
                            className="flip-btn-arrow"
                          />
                          <div className="text-8">USA</div>
                        </div>
                        <div className="plot-abc-financial-district-road-no-10-hyderabad-500034">
                          Dover, DE 19901, USA
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="frame-2147223295">
              <div className="form-container">
                <div className="form-block-2 w-form">
                  <form
                    id="email-form-2"
                    name="email-form-2"
                    data-name="Email Form 2"
                    method="get"
                    className="form-3"
                    data-wf-page-id="69c5106bd638dbadcb36dcec"
                    data-wf-element-id="16c514ec-0e68-6ae8-0939-f9ad30566b6a"
                  >
                    <div className="first-grid" style={step === 2 ? { display: "none" } : undefined}>
                      <div className="text-9 _01">How can we help you?</div>
                      <textarea
                        ref={message}
                        aria-label="How can we help you?"
                        id="field"
                        name="field"
                        maxLength={5000}
                        data-name="Field"
                        placeholder="Briefly tell us what you’re looking to build or explore"
                        required
                        className="text-area-field w-input"
                      />
                      <div className="form-button" {...button(next)}>
                        <div className="cta">
                          <div className="frame-1261153829">
                            <div className="text-12">SEND MESSAGE</div>
                          </div>
                          <img
                            width="17.030109405517578"
                            height="14.646387100219727"
                            alt=""
                            src="/images/Group-15385.svg"
                            loading="lazy"
                            className="group-15385"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="second-grid" style={step === 2 ? { display: "flex" } : undefined}>
                      <div className="div-block-184">
                        <div className="text-9">Fill out your details</div>
                        <div className="back-button" {...button(back)}>
                          <img
                            width="14"
                            height="12"
                            style={{ width: 14, height: 12 }}
                            loading="lazy"
                            src="/images/back-arrow.svg"
                            alt=""
                          />
                          <div data-as="h1" className="heading-182">
                            Back
                          </div>
                        </div>
                      </div>
                      <div className="div-block-176">
                        <div className="div-block-175">
                          <label htmlFor="First-Name" className="text-10">
                            First Name
                          </label>
                          <input
                            ref={firstName}
                            className="feild-box w-input"
                            maxLength={256}
                            name="First-Name"
                            data-name="First Name"
                            placeholder=""
                            type="text"
                            id="First-Name"
                          />
                        </div>
                        <div className="div-block-175">
                          <label htmlFor="Last-Name" className="text-10">
                            Last Name
                          </label>
                          <input
                            className="feild-box w-input"
                            maxLength={256}
                            name="Last-Name"
                            data-name="Last Name"
                            placeholder=""
                            type="text"
                            id="Last-Name"
                            required
                          />
                        </div>
                      </div>
                      <label htmlFor="email" className="text-10">
                        Email Address*
                      </label>
                      <input
                        className="feild-box mail w-input"
                        maxLength={256}
                        name="email"
                        data-name="Email"
                        placeholder=""
                        type="email"
                        id="email"
                        required
                      />
                      <div className="frame-2087326921">
                        <label className="w-checkbox checkbox-field-2">
                          <input
                            type="checkbox"
                            name="checkbox"
                            id="checkbox"
                            data-name="Checkbox"
                            required
                            className="w-checkbox-input checkbox-tick"
                          />
                          <span className="text-11 w-form-label">
                            {"I accept the "}
                            <span className="text-span-12">{"Terms & Conditions"}</span>
                            {" and "}
                            <span className="text-span-12">Privacy Policy.</span>
                          </span>
                        </label>
                      </div>
                      <div className="div-block-177">
                        <input
                          type="submit"
                          data-wait="Please wait..."
                          className="submit-button-3 w-button"
                          value="Submit"
                        />
                        <div className="form-button">
                          <div className="cta">
                            <div className="frame-1261153829">
                              <div className="text-12">SUBMIT DEtails</div>
                            </div>
                            <img
                              width="17.030109405517578"
                              height="14.646387100219727"
                              alt=""
                              src="/images/Group-15385.svg"
                              loading="lazy"
                              className="group-15385"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="back-button-mobile" {...button(back)}>
                        <img
                          width="14"
                          height="12"
                          style={{ width: 14, height: 12 }}
                          loading="lazy"
                          src="/images/back-arrow.svg"
                          alt=""
                        />
                        <div data-as="h2" className="heading-182">
                          Back
                        </div>
                      </div>
                    </div>
                  </form>
                  <div className="w-form-done">
                    <div>Thank you! Your submission has been received!</div>
                  </div>
                  <div className="w-form-fail">
                    <div>Oops! Something went wrong while submitting the form.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
