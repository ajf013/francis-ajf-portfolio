import React, { useState, useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import FcruzLogo from "../../assets/icons/fcruz-logo.svg";
import "./mynavbar.style.css";

const NAV_ITEMS = [
  { href: "/#home", id: "home", label: "Home", icon: "fas fa-home" },
  { href: "/#experience", id: "experience", label: "Experience", icon: "fas fa-briefcase" },
  { href: "/#roles", id: "roles", label: "Roles", icon: "fas fa-cubes" },
  { href: "/#skills", id: "skills", label: "Skills", icon: "fas fa-layer-group" },
  { href: "/#projects", id: "projects", label: "Projects", icon: "fas fa-code" },
  { href: "/#finops", id: "finops", label: "FinOps", icon: "fas fa-chart-line" },
  { href: "/#certifications", id: "certifications", label: "Certs", icon: "fas fa-certificate" },
];

const MyNavbar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = [...NAV_ITEMS.map((i) => i.id), "contact"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!drawerOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  return (
    <>
      <header className={`custom-navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="custom-navbar-inner">
          <a href="/#home" className="brand-mark" aria-label="Francis Cruz Home">
            <img src={FcruzLogo} alt="fcruz.org logo" className="brand-logo-svg" />
            <span className="brand-text">
              Francis <span className="brand-tld">Cruz</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="desktop-nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`nav-link ${activeId === item.id ? "active" : ""}`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="/#contact"
              className={`nav-cta-pill ${activeId === "contact" ? "active" : ""}`}
            >
              Let&apos;s talk
            </a>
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

        {/* Live Scroll Progress Bar */}
        <motion.div
          className="nav-scroll-progress"
          style={{ scaleX: smoothProgress }}
          aria-hidden="true"
        />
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
              className={`mobile-drawer-link ${activeId === item.id ? "active" : ""}`}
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
            Let&apos;s talk
          </a>
        </div>
      </aside>
    </>
  );
};

export default MyNavbar;
