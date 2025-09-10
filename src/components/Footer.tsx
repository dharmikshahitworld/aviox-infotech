"use client";

import Link from "next/link";

/**
 * Footer component containing site information, a recent blog entry, quick
 * links, and contact details. This component should be placed at the
 * bottom of the page. The layout uses Bootstrap's grid system for
 * responsiveness.
 */
export default function Footer() {
  return (
    <footer className="bg-light py-4">
      <div className="container">
        <div className="row gy-4">
          <div className="col-12 col-md-3">
            <h5 className="fw-bold">Aviox Infotech</h5>
            <p className="small text-muted">
              Empowering innovation through modern web technologies. We craft
              bespoke software solutions to elevate your business.
            </p>
          </div>
          <div className="col-12 col-md-3">
            <h5 className="fw-bold">Recent blog posts</h5>
            <ul className="list-unstyled">
              <li>
                <a href="#" className="text-decoration-none text-primary">
                  Everyday is a winding road
                </a>
                <br />
                <small className="text-muted">May 1, 2024</small>
              </li>
            </ul>
          </div>
          <div className="col-12 col-md-3">
            <h5 className="fw-bold">Quick links</h5>
            <ul className="list-unstyled">
              <li>
                <a href="#services" className="text-decoration-none text-primary">
                  Services
                </a>
              </li>
              <li>
                <a href="#contact" className="text-decoration-none text-primary">
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div className="col-12 col-md-3">
            <h5 className="fw-bold">Contact us</h5>
            <p className="mb-0">Vastrapur</p>
            <p className="mb-0">Ahmedabad, GJ 380015 IN</p>
            <p className="mb-0">+91 8238459262</p>
            <p>info@avioxinfotech.in</p>
          </div>
        </div>
        <div className="text-center mt-4">
          <small className="text-muted">
            &copy; {new Date().getFullYear()} Aviox Infotech. All rights reserved.
          </small>
        </div>
      </div>
    </footer>
  );
}