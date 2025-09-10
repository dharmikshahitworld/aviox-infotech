"use client";

import { FaCode, FaMobileAlt, FaPalette, FaShoppingCart, FaCubes, FaCloud } from "react-icons/fa";

/**
 * Definition of a service offered by Aviox Infotech. Each service includes a
 * title, a short description, and a corresponding icon from react-icons.
 */
import type { ReactNode } from "react";

interface Service {
  title: string;
  description: string;
  icon: ReactNode;
}

const services: Service[] = [
  {
    title: "Web development",
    description: "Custom web development for your business needs.",
    icon: <FaCode size={32} color="var(--primary-color)" />, 
  },
  {
    title: "Mobile app development",
    description: "Bespoke mobile app development for iOS and Android.",
    icon: <FaMobileAlt size={32} color="var(--primary-color)" />, 
  },
  {
    title: "UI/UX design",
    description: "Strategic UI/UX design for exceptional digital experiences.",
    icon: <FaPalette size={32} color="var(--primary-color)" />, 
  },
  {
    title: "E‑commerce solutions",
    description: "End‑to‑end e‑commerce solutions for online businesses.",
    icon: <FaShoppingCart size={32} color="var(--primary-color)" />, 
  },
  {
    title: "Custom software development",
    description: "Tailored software solutions to streamline your operations.",
    icon: <FaCubes size={32} color="var(--primary-color)" />, 
  },
  {
    title: "Cloud services",
    description: "Scalable cloud solutions for modern businesses.",
    icon: <FaCloud size={32} color="var(--primary-color)" />, 
  },
];

/**
 * ServicesSection renders a grid of service cards based on the `services` array
 * defined above. The section includes a heading and introductory text.
 */
export default function ServicesSection() {
  return (
    <section id="services" className="py-5 bg-light">
      <div className="container py-5">
        <div className="text-center mb-5">
          <h2 className="display-6" style={{ color: "var(--primary-color)" }}>
            Services
          </h2>
          <p className="lead text-muted">
            Learn about our software development offerings
          </p>
          <p>
            We provide a range of software development services for businesses of
            all sizes. Our services offer your company the solutions it needs to
            work more productively.
          </p>
        </div>
        <div className="row g-4">
          {services.map((service, idx) => (
            <div key={idx} className="col-12 col-md-6 col-lg-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body d-flex flex-column justify-content-between">
                  <div className="mb-3">
                    <span className="mb-3 d-inline-block p-3 rounded-circle" style={{ backgroundColor: "var(--light)" }}>
                      {service.icon}
                    </span>
                    <h4 className="mt-3 mb-2" style={{ color: "var(--primary-dark)" }}>
                      {service.title}
                    </h4>
                    <p className="text-muted small">
                      {service.description}
                    </p>
                  </div>
                  <a href="#contact" className="stretched-link text-decoration-none text-primary fw-semibold">
                    Read more
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}