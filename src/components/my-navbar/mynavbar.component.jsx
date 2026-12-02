import React, { useState, useEffect } from "react";
import FcruzLogo from "../../assets/icons/fcruz-logo.svg";
import "./mynavbar.style.css";

const NAV_ITEMS = [
  { href: "/#home", label: "Home", icon: "fas fa-home" },
  { href: "/#about", label: "About", icon: "fas fa-user" },
  { href: "/#skills", label: "Skills", icon: "fas fa-layer-group" },
  { href: "/#experience", label: "Experience", icon: "fas fa-briefcase" },
  { href: "/#projects", label: "Projects", icon: "fas fa-code" },
  { href: "/#certifications", label: "Certifications", icon: "fas fa-certificate" },
  { href: "/#contact", label: "Contact", icon: "fas fa-envelope" },
];

const MyNavbar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  return (
    <>
      <header className="custom-navbar">
        <div className="custom-navbar-inner">
          <a href="/#home" className="brand-mark" aria-label="Francis Cruz Home">
            <img src={FcruzLogo} alt="fcruz.org logo" className="brand-logo-svg" />
            <span className="brand-text">
              fcruz<span className="brand-tld">.org</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="desktop-nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className={`mobile-menu-btn ${drawerOpen ? "open" : ""}`}
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-label={drawerOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={drawerOpen}
          >
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      {/* Mobile Slide-Over Glass Drawer */}
      {drawerOpen && (
        <div
          className="mobile-drawer-backdrop"
          onClick={() => setDrawerOpen(false)}
          aria-hidden="true"
        />
      )}
      <aside
        className={`mobile-drawer ${drawerOpen ? "open" : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!drawerOpen}
      >
        <div className="mobile-drawer-header">
          <span className="brand-mark">
            <img src={FcruzLogo} alt="" className="brand-logo-svg" />
            <span className="brand-text">Francis Cruz</span>
          </span>
          <button
            type="button"
            className="mobile-drawer-close"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close navigation menu"
          >
            <i className="fas fa-times"></i>
          </button>
        </div>

        <nav className="mobile-drawer-links">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="mobile-drawer-link"
              onClick={() => setDrawerOpen(false)}
            >
              <i className={item.icon} aria-hidden="true"></i>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="mobile-drawer-footer">
          <a
            href="/#contact"
            className="mobile-drawer-cta"
            onClick={() => setDrawerOpen(false)}
          >
            Let&apos;s Talk
          </a>
        </div>
      </aside>
    </>
  );
};

export default MyNavbar;
