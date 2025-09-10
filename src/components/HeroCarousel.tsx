"use client";

import React from "react";
import Image from "next/image";

/**
 * HeroCarousel component renders the top hero section of the website
 * using Bootstrap's carousel component. Each slide contains a
 * background image with overlaying text and a call‑to‑action button. The
 * images reside in the public/images directory and are loaded via
 * Next.js's Image component for optimized performance.
 */
export default function HeroCarousel() {
  // Dynamically import the Bootstrap JS bundle once on the client. Without
  // this import the carousel controls will not function. Wrapping in
  // useEffect prevents the server build from trying to access the DOM.
  React.useEffect(() => {
    // Dynamically require bootstrap's JS bundle on the client. The require
    // statement is used instead of import to avoid TypeScript errors due to
    // missing type declarations for the bundled file.
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    require("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);
  return (
    <section id="home" className="hero-section-height">
      <div
        id="heroCarousel"
        className="carousel slide"
        data-bs-ride="carousel"
        data-bs-interval="5000"
      >
        <div className="carousel-indicators">
          <button
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide-to="0"
            className="active"
            aria-current="true"
            aria-label="Slide 1"
          ></button>
          <button
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide-to="1"
            aria-label="Slide 2"
          ></button>
        </div>
        <div className="carousel-inner">
          <div className="carousel-item active position-relative hero-section-height">
            {/* Container for the background image */}
            <div
              className="position-absolute w-100 h-100 top-0 start-0"
              style={{ overflow: "hidden" }}
            >
              <Image
                src="/images/hero1.jpg"
                alt="Team planning software architecture"
                fill
                style={{ objectFit: "cover", filter: "brightness(0.6)" }}
                priority
              />
            </div>
            <div className="carousel-caption d-flex flex-column justify-content-center align-items-center h-100">
              <h1 className="display-4 fw-bold">Expert Web Development Solutions</h1>
              <p className="lead mb-4">Showcasing the Innovative World of MERN Stack Development</p>
              <a href="#services" className="btn btn-primary btn-lg">
                View services
              </a>
            </div>
          </div>
          <div className="carousel-item position-relative hero-section-height">
            <div
              className="position-absolute w-100 h-100 top-0 start-0"
              style={{ overflow: "hidden" }}
            >
              <Image
                src="/images/hero2.jpg"
                alt="Programming and coding screen"
                fill
                style={{ objectFit: "cover", filter: "brightness(0.6)" }}
              />
            </div>
            <div className="carousel-caption d-flex flex-column justify-content-center align-items-center h-100">
              <h1 className="display-4 fw-bold">Empower Your Digital Presence</h1>
              <p className="lead mb-4">
                Building scalable applications with modern web technologies
              </p>
              <a href="#contact" className="btn btn-primary btn-lg">
                Get in touch
              </a>
            </div>
          </div>
        </div>
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </section>
  );
}
