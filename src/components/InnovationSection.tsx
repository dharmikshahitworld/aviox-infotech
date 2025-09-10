"use client";

import Image from "next/image";

/**
 * InnovationSection presents a two‑column layout featuring a descriptive
 * section about the company's innovative approach and a complementary
 * illustrative image. The text highlights the team’s expertise and invites
 * visitors to engage. A call‑to‑action button directs users to the contact
 * section.
 */
export default function InnovationSection() {
  return (
    <section id="about" className="py-5">
      <div className="container py-5">
        <div className="row align-items-center g-4">
          <div className="col-md-6">
            <div className="position-relative rounded overflow-hidden shadow-sm">
              <Image
                src="/images/innovation.jpg"
                alt="Abstract pattern representing innovation"
                width={800}
                height={600}
                className="img-fluid"
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>
          <div className="col-md-6">
            <h2 className="display-6" style={{ color: "var(--primary-color)" }}>
              Empowering innovation
            </h2>
            <h3 className="h5 mb-3 text-muted">
              Building cutting‑edge software solutions in Ahmedabad
            </h3>
            <p>
              At Aviox Infotech, we specialize in creating innovative software solutions to help
              businesses thrive in the digital age. Based in Ahmedabad, our team of experts is
              dedicated to empowering your business with the latest technology and custom software
              development. We combine creativity and technical expertise to deliver exceptional
              results that drive growth and success for our clients.
            </p>
            <a href="#contact" className="btn btn-outline-dark mt-3">
              Get in touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
