import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from "framer-motion";
import ProfileImg from "../../assets/img/profile/profile.webp";
import ResumePdf from "../../assets/resume/Francis_Resume.pdf";

import IconAks from "../../assets/img/azure-icons/aks.svg";
import IconDevops from "../../assets/img/azure-icons/azure-devops.svg";
import IconCost from "../../assets/img/azure-icons/cost-management.svg";
import IconEntra from "../../assets/img/azure-icons/entra-id.svg";
import IconDefender from "../../assets/img/azure-icons/defender-cloud.svg";
import IconMonitor from "../../assets/img/azure-icons/monitor.svg";
import IconMgmt from "../../assets/img/azure-icons/management-groups.svg";
import IconVnet from "../../assets/img/azure-icons/virtual-networks.svg";
import IconOpenAi from "../../assets/img/azure-icons/azure-openai.svg";
import IconTerraform from "../../assets/img/skills/terraform.svg";

import "./ScrollHero.css";

const FLOATING_PILLS = [
  { label: "Projects", href: "#projects", icon: IconAks, className: "pill-pos-1", dx: -140, dy: -60 },
  { label: "Certifications", href: "#certifications", icon: IconMgmt, className: "pill-pos-2", dx: -95, dy: 55 },
  { label: "Skills", href: "#skills", icon: IconDevops, className: "pill-pos-3", dx: 110, dy: 45 },
  { label: "Experience", href: "#experience", icon: IconMonitor, className: "pill-pos-4", dx: 155, dy: -40 },
  { label: "FinOps", href: "#finops", icon: IconCost, className: "pill-pos-5", dx: 0, dy: 70 },
];

const MINI_TECH_ICONS = [
  { src: IconMgmt, alt: "Azure Management Groups" },
  { src: IconTerraform, alt: "Terraform" },
  { src: IconDevops, alt: "Azure DevOps" },
  { src: IconEntra, alt: "Microsoft Entra ID" },
  { src: IconDefender, alt: "Microsoft Defender for Cloud" },
  { src: IconVnet, alt: "Azure Virtual Networks" },
  { src: IconOpenAi, alt: "Azure OpenAI" },
  { src: IconCost, alt: "Azure Cost Management" },
];

const SUMMARY_CARDS = [
  {
    eyebrow: "CURRENTLY",
    title: "Senior Project Engineer & Azure Solutions Architect",
    subtitle: "Woolworths Group | Wipro · Microsoft Certified Trainer (MCT)",
    icon: IconMgmt,
    href: "#experience",
    range: [0.56, 0.78],
  },
  {
    eyebrow: "I KNOW",
    title: "Azure · Terraform · Bicep · DevOps",
    subtitle: "Zero-Trust Security · AKS · FinOps · React · Node.js",
    icon: IconDevops,
    href: "#skills",
    icons: MINI_TECH_ICONS,
    range: [0.64, 0.86],
  },
  {
    eyebrow: "CREDENTIALS",
    title: "10+ Microsoft Azure Certifications",
    subtitle: "AZ-305 · AZ-400 · AZ-104 · AZ-500 · AZ-700 · M.Tech BITS Pilani",
    icon: IconDefender,
    href: "#certifications",
    range: [0.72, 0.94],
  },
];

const ScrollHero = () => {
  const wrapperRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  // Hero giant text fades & spreads out as user scrolls
  const headlineOpacity = useTransform(progress, [0, 0.34, 0.48], [1, 0.3, 0]);
  const headlineScale = useTransform(progress, [0, 0.48], [1, 1.16]);
  const headlineY = useTransform(progress, [0, 0.48], [0, -70]);

  // Subtitle fades out cleanly
  const subtitleOpacity = useTransform(progress, [0, 0.25, 0.4], [1, 0.4, 0]);
  const subtitleY = useTransform(progress, [0, 0.4], [0, 32]);

  // Floating pills drift out & fade
  const pillsOpacity = useTransform(progress, [0, 0.28, 0.42], [1, 0.45, 0]);

  // Portrait frame morphs from centered hero to left glowing card
  const cardX = useTransform(progress, [0.15, 0.62], ["0vw", "-25vw"]);
  const cardScale = useTransform(progress, [0.15, 0.62], [1, 0.84]);
  const cardBorderOpacity = useTransform(progress, [0.12, 0.5], [0.22, 0.95]);
  const cardGlowOpacity = useTransform(progress, [0.2, 0.6], [0.25, 0.9]);

  // SVG connector lines draw out from the portrait card to the 3 summary cards
  const linePath1 = useTransform(progress, [0.46, 0.72], [0, 1]);
  const linePath2 = useTransform(progress, [0.5, 0.76], [0, 1]);
  const linePath3 = useTransform(progress, [0.54, 0.8], [0, 1]);
  const connectorOpacity = useTransform(progress, [0.42, 0.52], [0, 1]);

  // Card 1, 2, 3 stagger reveals
  const c1Opacity = useTransform(progress, [0.56, 0.72], [0, 1]);
  const c1X = useTransform(progress, [0.56, 0.74], [38, 0]);
  const c2Opacity = useTransform(progress, [0.64, 0.8], [0, 1]);
  const c2X = useTransform(progress, [0.64, 0.82], [38, 0]);
  const c3Opacity = useTransform(progress, [0.72, 0.88], [0, 1]);
  const c3X = useTransform(progress, [0.72, 0.9], [38, 0]);
  const cardAnims = [
    { opacity: c1Opacity, x: c1X },
    { opacity: c2Opacity, x: c2X },
    { opacity: c3Opacity, x: c3X },
  ];

  // Mobile live scroll-linked animations
  const mobileHeroProgress = useSpring(
    useScroll({
      target: wrapperRef,
      offset: ["start start", "end end"],
    }).scrollYProgress,
    { stiffness: 140, damping: 26, restDelta: 0.001 }
  );
  const mobilePortraitScale = useTransform(mobileHeroProgress, [0, 0.55], [1, 0.9]);
  const mobilePortraitY = useTransform(mobileHeroProgress, [0, 0.55], [0, -18]);
  const mobileTitleY = useTransform(mobileHeroProgress, [0, 0.45], [0, -24]);
  const mobileTitleOpacity = useTransform(mobileHeroProgress, [0, 0.65], [1, 0.65]);
  const mobileRailScaleY = useTransform(mobileHeroProgress, [0.18, 0.95], [0, 1]);

  // Static reduced-motion / mobile fallback
  if (prefersReduced) {
    return (
      <section id="home" className="hero-static-section">
        <div className="hero-static-inner">
          <div className="hero-static-card">
            <img src={ProfileImg} alt="Francis Cruz" className="hero-portrait-img" />
          </div>
          <div className="hero-static-copy">
            <span className="eyebrow-label">Azure Solutions Architect &amp; MCT</span>
            <h1 className="hero-static-title">Francis Cruz</h1>
            <p className="text-white-50 mb-4">
              Enterprise Azure Landing Zones, Terraform &amp; Bicep IaC, DevOps CI/CD, Zero-Trust security, and FinOps cost optimization.
            </p>
            <div className="d-flex flex-wrap gap-3 mb-4">
              <a href="#projects" className="hero-cta-primary">Explore Projects</a>
              <a href={ResumePdf} target="_blank" rel="noopener noreferrer" className="hero-cta-secondary">
                Download Resume
              </a>
            </div>
            <div className="hero-summary-stack">
              {SUMMARY_CARDS.map((card) => (
                <a key={card.eyebrow} href={card.href} className="hero-summary-card">
                  <img src={card.icon} alt="" className="summary-card-icon" />
                  <div>
                    <div className="summary-card-eyebrow">{card.eyebrow}</div>
                    <div className="summary-card-title">{card.title}</div>
                    <div className="summary-card-sub">{card.subtitle}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="home" ref={wrapperRef} className="scroll-hero-wrapper">
      <div className="scroll-hero-sticky">
        {/* Radial Azure ambient backdrop */}
        <div className="hero-radial-aura" aria-hidden="true" />
        <div className="hero-grid-overlay" aria-hidden="true" />

        {/* Stage 1: Giant Gradient Name behind Portrait */}
        <motion.div
          className="hero-giant-text-wrap"
          style={{ opacity: headlineOpacity, scale: headlineScale, y: headlineY }}
          aria-hidden="true"
        >
          <span className="hero-giant-text">FRANCIS CRUZ</span>
        </motion.div>

        {/* Stage 1: Orbiting Glass Pills */}
        <motion.div className="hero-pills-layer" style={{ opacity: pillsOpacity }}>
          {FLOATING_PILLS.map((pill) => (
            <HeroPill key={pill.label} pill={pill} progress={progress} />
          ))}
        </motion.div>

        {/* Morphing Portrait Frame */}
        <motion.div
          className="hero-portrait-card"
          style={{ x: cardX, scale: cardScale }}
        >
          <motion.div className="hero-portrait-glow" style={{ opacity: cardGlowOpacity }} aria-hidden="true" />
          <motion.div className="hero-portrait-border" style={{ opacity: cardBorderOpacity }} aria-hidden="true" />
          <img src={ProfileImg} alt="Francis Cruz — Azure Solutions Architect & MCT" className="hero-portrait-img" />
          <div className="hero-portrait-scrim" aria-hidden="true" />
          <span className="hero-card-node-dot" aria-hidden="true" />
        </motion.div>

        {/* Stage 1: Bottom Center Role Subtitle */}
        <motion.div
          className="hero-subtitle-wrap"
          style={{ opacity: subtitleOpacity, y: subtitleY }}
        >
          <h1 className="hero-role-heading">Azure Solutions Architect</h1>
          <p className="hero-role-sub">Microsoft Certified Trainer (MCT)</p>
          <div className="hero-scroll-hint" aria-hidden="true">
            <span>Scroll to explore</span>
            <span className="hero-scroll-line" />
          </div>
        </motion.div>

        {/* Stage 2: SVG Bezier Connector Lines */}
        <motion.svg
          className="hero-connectors-svg"
          viewBox="0 0 1200 720"
          preserveAspectRatio="none"
          style={{ opacity: connectorOpacity }}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="azureLineGrad" gradientUnits="userSpaceOnUse" x1="426" y1="0" x2="650" y2="0">
              <stop offset="0%" stopColor="#64d2ff" stopOpacity="0.95" />
              <stop offset="65%" stopColor="#0a84ff" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="1" />
            </linearGradient>
            <filter id="cyanGlow" filterUnits="userSpaceOnUse" x="390" y="180" width="300" height="420">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <motion.path
            d="M 426 390 C 520 390, 520 225, 650 225"
            fill="none"
            stroke="url(#azureLineGrad)"
            strokeWidth="2.5"
            filter="url(#cyanGlow)"
            style={{ pathLength: linePath1 }}
          />
          <motion.path
            d="M 426 390 C 520 390, 525 390, 650 390"
            fill="none"
            stroke="url(#azureLineGrad)"
            strokeWidth="2.5"
            filter="url(#cyanGlow)"
            style={{ pathLength: linePath2 }}
          />
          <motion.path
            d="M 426 390 C 520 390, 520 555, 650 555"
            fill="none"
            stroke="url(#azureLineGrad)"
            strokeWidth="2.5"
            filter="url(#cyanGlow)"
            style={{ pathLength: linePath3 }}
          />

          <circle cx="426" cy="390" r="6" fill="#e0f2fe" filter="url(#cyanGlow)" />
          <motion.circle cx="650" cy="225" r="5" fill="#64d2ff" filter="url(#cyanGlow)" style={{ opacity: c1Opacity }} />
          <motion.circle cx="650" cy="390" r="5" fill="#64d2ff" filter="url(#cyanGlow)" style={{ opacity: c2Opacity }} />
          <motion.circle cx="650" cy="555" r="5" fill="#64d2ff" filter="url(#cyanGlow)" style={{ opacity: c3Opacity }} />
        </motion.svg>

        {/* Stage 2: Stacked Summary Cards on Right */}
        <div className="hero-summary-column">
          {SUMMARY_CARDS.map((card, idx) => (
            <motion.a
              key={card.eyebrow}
              href={card.href}
              className="hero-summary-card"
              style={{ opacity: cardAnims[idx].opacity, x: cardAnims[idx].x }}
            >
              <div className="summary-card-top">
                <span className="summary-card-eyebrow">{card.eyebrow}</span>
                <span className="summary-card-arrow" aria-hidden="true">→</span>
              </div>
              <div className="summary-card-body">
                <div className="summary-card-icon-wrap">
                  <img src={card.icon} alt="" className="summary-card-icon" />
                </div>
                <div>
                  <div className="summary-card-title">{card.title}</div>
                  <div className="summary-card-sub">{card.subtitle}</div>
                  {card.icons && (
                    <div className="summary-mini-icons">
                      {card.icons.map((ic) => (
                        <img key={ic.alt} src={ic.src} alt={ic.alt} title={ic.alt} />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>

      {/* Mobile Live Scroll Layout (shown < 992px) */}
      <div className="hero-mobile-layout">
        <div className="hero-radial-aura" aria-hidden="true" />
        <motion.div
          className="hero-mobile-eyebrow"
          style={{ y: mobileTitleY, opacity: mobileTitleOpacity }}
        >
          Azure Solutions Architect &amp; MCT
        </motion.div>
        <motion.h1
          className="hero-mobile-title"
          style={{ y: mobileTitleY, opacity: mobileTitleOpacity }}
        >
          FRANCIS CRUZ
        </motion.h1>
        <motion.div
          className="hero-mobile-card"
          style={{ scale: mobilePortraitScale, y: mobilePortraitY }}
        >
          <img src={ProfileImg} alt="Francis Cruz" className="hero-portrait-img" />
          <div className="hero-portrait-scrim" aria-hidden="true" />
          <span className="hero-mobile-node-dot" aria-hidden="true" />
        </motion.div>
        <div className="hero-mobile-pills">
          {FLOATING_PILLS.map((pill, i) => (
            <motion.a
              key={pill.label}
              href={pill.href}
              className="hero-floating-pill mobile"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <img src={pill.icon} alt="" />
              <span>{pill.label}</span>
            </motion.a>
          ))}
        </div>
        <div className="hero-mobile-connector-stack">
          <div className="hero-mobile-rail" aria-hidden="true">
            <motion.div
              className="hero-mobile-rail-fill"
              style={{ scaleY: mobileRailScaleY }}
            />
          </div>
          <div className="hero-summary-stack">
            {SUMMARY_CARDS.map((card, i) => (
              <motion.a
                key={card.eyebrow}
                href={card.href}
                className="hero-summary-card hero-mobile-summary-card"
                initial={{ opacity: 0.35, x: 20, scale: 0.97 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.35 }}
                transition={{ duration: 0.45, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="hero-mobile-card-dot" aria-hidden="true" />
                <div className="summary-card-top">
                  <span className="summary-card-eyebrow">{card.eyebrow}</span>
                  <span className="summary-card-arrow" aria-hidden="true">→</span>
                </div>
                <div className="summary-card-body">
                  <div className="summary-card-icon-wrap">
                    <img src={card.icon} alt="" className="summary-card-icon" />
                  </div>
                  <div>
                    <div className="summary-card-title">{card.title}</div>
                    <div className="summary-card-sub">{card.subtitle}</div>
                    {card.icons && (
                      <div className="summary-mini-icons">
                        {card.icons.map((ic) => (
                          <img key={ic.alt} src={ic.src} alt={ic.alt} title={ic.alt} />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const HeroPill = ({ pill, progress }) => {
  const x = useTransform(progress, [0, 0.42], [0, pill.dx]);
  const y = useTransform(progress, [0, 0.42], [0, pill.dy]);
  return (
    <motion.a
      href={pill.href}
      className={`hero-floating-pill ${pill.className}`}
      style={{ x, y }}
    >
      <img src={pill.icon} alt="" />
      <span>{pill.label}</span>
    </motion.a>
  );
};

export default ScrollHero;
