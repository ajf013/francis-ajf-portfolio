import React, { useEffect, useState } from "react";
import Aos from "aos";
import "aos/dist/aos.css";
import Container from "react-bootstrap/Container";
import "./contact-form.style.css";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "", botField: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(""); // "", "submitting", "success", "error"

  useEffect(() => {
    Aos.init({ duration: 600, once: true });
  }, []);

  const socialLinks = [
    { name: "Email", icon: "fas fa-envelope", link: "mailto:fcruz1301@icloud.com", className: "tile-email" },
    { name: "WhatsApp", icon: "fab fa-whatsapp", link: "https://api.whatsapp.com/send?phone=916379649461", className: "tile-whatsapp" },
    { name: "LinkedIn", icon: "fab fa-linkedin", link: "https://www.linkedin.com/in/ajf013-francis-cruz/", className: "tile-linkedin" },
    { name: "GitHub", icon: "fab fa-github", link: "https://github.com/ajf013", className: "tile-github" },
    { name: "X (Twitter)", icon: "fa-brands fa-x-twitter", link: "https://x.com/Itsme_Ajf013", className: "tile-x" },
    { name: "Instagram", icon: "fab fa-instagram", link: "https://www.instagram.com/fcruz_013/", className: "tile-instagram" },
  ];

  const validate = () => {
    const nextErrors = {};
    if (formData.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_REGEX.test(formData.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (formData.message.trim().length < 10) {
      nextErrors.message = "Please enter a message (at least 10 characters).";
    }
    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.botField) return; // Honeypot triggered

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus("submitting");
    try {
      const body = new URLSearchParams({
        "form-name": "contact",
        name: formData.name.trim(),
        email: formData.email.trim(),
        message: formData.message.trim(),
      }).toString();

      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
      });

      if (!res.ok) throw new Error("Form submission failed");
      setStatus("success");
      setFormData({ name: "", email: "", message: "", botField: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <div id="contact" className="py-5">
      <h2 data-aos="zoom-in" className="text-center font-details-b pb-5">CONTACT ME</h2>
      <Container>
        <form
          name="contact"
          method="POST"
          data-netlify="true"
          netlify-honeypot="bot-field"
          onSubmit={handleSubmit}
          className="contact-glass-form mx-auto mb-4"
          noValidate
        >
          <input type="hidden" name="form-name" value="contact" />
          <p className="d-none">
            <label>
              Don&apos;t fill this out if you&apos;re human:{" "}
              <input
                name="bot-field"
                value={formData.botField}
                onChange={(e) => setFormData({ ...formData, botField: e.target.value })}
              />
            </label>
          </p>

          <div className="row g-3">
            <div className="col-md-6 mb-3">
              <label htmlFor="contact-name" className="contact-label">Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                className="contact-input"
                placeholder="Your name"
                maxLength={100}
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                aria-invalid={Boolean(errors.name)}
                required
              />
              {errors.name && <span className="contact-error">{errors.name}</span>}
            </div>

            <div className="col-md-6 mb-3">
              <label htmlFor="contact-email" className="contact-label">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                className="contact-input"
                placeholder="you@example.com"
                maxLength={150}
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                aria-invalid={Boolean(errors.email)}
                required
              />
              {errors.email && <span className="contact-error">{errors.email}</span>}
            </div>
          </div>

          <div className="mb-3">
            <label htmlFor="contact-message" className="contact-label">Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              className="contact-input"
              placeholder="Tell me about your cloud architecture, DevOps, or consulting needs..."
              maxLength={2000}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              aria-invalid={Boolean(errors.message)}
              required
            />
            {errors.message && <span className="contact-error">{errors.message}</span>}
          </div>

          <div className="text-center">
            <button
              type="submit"
              className="contact-submit-btn"
              disabled={status === "submitting"}
            >
              {status === "submitting" ? "Sending..." : "Send Message"}
            </button>
          </div>

          {status === "success" && (
            <p className="contact-feedback success mt-3 mb-0 text-center" role="status">
              Thanks for reaching out! Your message has been sent.
            </p>
          )}
          {status === "error" && (
            <p className="contact-feedback error mt-3 mb-0 text-center" role="alert">
              Could not submit right now. Please email fcruz1301@icloud.com directly.
            </p>
          )}
        </form>

        <div className="contact-container">
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`social-tile ${social.className}`}
              data-aos="zoom-in"
              data-aos-delay={(index % 3) * 75}
            >
              <i className={social.icon} aria-hidden="true"></i>
              <span>{social.name}</span>
            </a>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default Contact;
