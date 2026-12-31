import React, { useState } from "react";
import Container from "react-bootstrap/Container";
import ProfileImg from "../../assets/img/profile/profile.webp";
import "./contact-form.style.css";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const NEED_CHIPS = [
  "Azure Architecture",
  "Landing Zone / IaC",
  "FinOps Audit",
  "DevOps & CI/CD",
  "Security Review",
  "Training / Workshop",
  "Something else",
];

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "", botField: "" });
  const [selectedChips, setSelectedChips] = useState([]);
  const [copied, setCopied] = useState(false);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(""); // "", "submitting", "success", "error"

  const socialLinks = [
    { name: "Email", icon: "fas fa-envelope", link: "mailto:fcruz1301@icloud.com", className: "tile-email" },
    { name: "WhatsApp", icon: "fab fa-whatsapp", link: "https://api.whatsapp.com/send?phone=916379649461", className: "tile-whatsapp" },
    { name: "LinkedIn", icon: "fab fa-linkedin", link: "https://www.linkedin.com/in/ajf013-francis-cruz/", className: "tile-linkedin" },
    { name: "GitHub", icon: "fab fa-github", link: "https://github.com/ajf013", className: "tile-github" },
    { name: "X (Twitter)", icon: "fa-brands fa-x-twitter", link: "https://x.com/Itsme_Ajf013", className: "tile-x" },
    { name: "Instagram", icon: "fab fa-instagram", link: "https://www.instagram.com/fcruz_013/", className: "tile-instagram" },
  ];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("fcruz1301@icloud.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const toggleChip = (chip) => {
    setSelectedChips((prev) => {
      const exists = prev.includes(chip);
      const next = exists ? prev.filter((c) => c !== chip) : [...prev, chip];
      if (!formData.message.trim() || formData.message.startsWith("Hi Francis, I'd like to discuss:")) {
        setFormData((f) => ({
          ...f,
          message: next.length
            ? `Hi Francis, I'd like to discuss: ${next.join(", ")}.`
            : "",
        }));
      }
      return next;
    });
  };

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
    if (formData.botField) return;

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
      setSelectedChips([]);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="contact-split-section">
      <Container>
        <div className="text-center mb-4">
          <span className="eyebrow-label">Get in touch</span>
          <h2 className="scroll-section-heading">Let&apos;s talk.</h2>
        </div>

        <div className="contact-split-card">
          {/* Left Portrait & Email Panel */}
          <div className="contact-split-left">
            <div className="contact-portrait-wrap">
              <img src={ProfileImg} alt="Francis Cruz" />
              <div className="contact-portrait-fade" aria-hidden="true" />
            </div>
            <div className="contact-email-bar">
              <a href="mailto:fcruz1301@icloud.com" className="contact-email-link">
                <i className="fas fa-envelope" aria-hidden="true"></i>
                <span>fcruz1301@icloud.com</span>
              </a>
              <button
                type="button"
                className="contact-copy-btn"
                onClick={handleCopyEmail}
              >
                <i className={copied ? "fas fa-check" : "far fa-copy"} aria-hidden="true"></i>
                <span>{copied ? "Copied!" : "Copy email"}</span>
              </button>
            </div>
          </div>

          {/* Right Interactive Form Panel */}
          <div className="contact-split-right">
            <div className="contact-prompt-bubble">
              <img src={ProfileImg} alt="" />
              <span>What do you need?</span>
            </div>

            <div className="contact-chips-grid">
              {NEED_CHIPS.map((chip) => {
                const active = selectedChips.includes(chip);
                return (
                  <button
                    key={chip}
                    type="button"
                    className={`contact-chip ${active ? "active" : ""}`}
                    onClick={() => toggleChip(chip)}
                  >
                    {chip}
                  </button>
                );
              })}
            </div>

            <form
              name="contact"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              className="contact-inner-form"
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

              <div className="contact-fields-row">
                <div>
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

                <div>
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

              <div className="mt-3">
                <label htmlFor="contact-message" className="contact-label">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={3}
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

              <button
                type="submit"
                className="contact-submit-cta"
                disabled={status === "submitting"}
              >
                {status === "submitting" ? "Sending..." : "Email me →"}
              </button>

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
          </div>
        </div>

        <div className="contact-social-strip">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-social-pill"
            >
              <i className={social.icon} aria-hidden="true"></i>
              <span>{social.name}</span>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Contact;
