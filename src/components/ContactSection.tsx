"use client";

import { useState } from "react";

/**
 * ContactSection displays a dark themed section with a simple contact form
 * alongside a map showing the business location. The form collects a user's
 * name, email, phone number, and message. Currently it only logs the
 * submission to the console. You could integrate a backend or external
 * service to handle submissions later.
 */
export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, send data to your backend here.
    console.log({ name, email, phone, message });
    alert("Thank you for reaching out! We'll get back to you soon.");
    // Reset form
    setName("");
    setEmail("");
    setPhone("");
    setMessage("");
  };

  return (
    <section id="contact" style={{ backgroundColor: "var(--primary-dark)", color: "var(--white)" }}>
      <div className="container py-5">
        <h2 className="text-center mb-4" style={{ color: "var(--primary-color)" }}>
          Contact us
        </h2>
        <p className="text-center text-muted mb-5">
          Feel free to give us a call or send us an email with your questions or comments.
        </p>
        <div className="row g-4">
          <div className="col-12 col-md-6">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="name" className="form-label">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  className="form-control"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  className="form-control"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="mb-3">
                <label htmlFor="phone" className="form-label">
                  Phone number
                </label>
                <input
                  id="phone"
                  type="tel"
                  className="form-control"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>
              <div className="mb-3">
                <label htmlFor="message" className="form-label">
                  Message
                </label>
                <textarea
                  id="message"
                  className="form-control"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary">
                Submit
              </button>
            </form>
          </div>
          <div className="col-12 col-md-6">
            <div className="ratio ratio-16x9">
              <iframe
                src="https://maps.google.com/maps?q=Vastrapur%20Ahmedabad&t=&z=13&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Map"
              ></iframe>
            </div>
          </div>
        </div>
        <div className="row mt-5">
          <div className="col-12 col-md-4 mb-4">
            <h5>Location</h5>
            <p className="mb-0">Vastrapur</p>
            <p>Ahmedabad, GJ 380015 IN</p>
          </div>
          <div className="col-12 col-md-4 mb-4">
            <h5>Contact</h5>
            <p className="mb-0">+91 8238459262</p>
            <p>info@avioxinfotech.in</p>
          </div>
          <div className="col-12 col-md-4 mb-4">
            <h5>Hours</h5>
            <p className="mb-0">Mon - Fri: 9:00am – 10:00pm</p>
            <p>Sat: 9:00am – 6:00pm<br />Sun: 9:00am – 12:00pm</p>
          </div>
        </div>
      </div>
    </section>
  );
}