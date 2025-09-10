"use client";

import Link from "next/link";
import {useState} from "react";

/**
 * Navbar component defines the top navigation bar for the website.
 * It uses Bootstrap's navbar classes for responsive behavior. The links
 * correspond to sections on the single page application using hash anchors.
 */
export default function Navbar() {
  // Track whether the navbar collapse is open on smaller screens. We could
  // instead rely solely on Bootstrap's data attributes, but using state
  // prevents the menu from automatically closing when a link is clicked.
  const [isOpen, setIsOpen] = useState(false);

  const toggleNavbar = () => {
    setIsOpen(!isOpen);
  };

  const closeNavbar = () => {
    setIsOpen(false);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark sticky-top bg-primary p-4 border border-primary">
      <div className="container">
        <Link className="navbar-brand" href={"#home"} onClick={closeNavbar}>
          Aviox&nbsp;Infotech
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          aria-controls="navbarNav"
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
          onClick={toggleNavbar}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className={`collapse navbar-collapse${isOpen ? " show" : ""}`} id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <a className="nav-link" href={"#home"} onClick={closeNavbar}>
                Home
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href={"#blogs"} onClick={closeNavbar}>
                Blogs
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href={"#about"} onClick={closeNavbar}>
                About
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href={"#services"} onClick={closeNavbar}>
                Services
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href={"#team"} onClick={closeNavbar}>
                Team
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href={"#work"} onClick={closeNavbar}>
                Work
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href={"#contact"} onClick={closeNavbar}>
                Contact
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
