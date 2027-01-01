import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from "framer-motion";
import L_WIPRO from "../../assets/img/experience/wipro-logo.webp";
import IconMgmt from "../../assets/img/azure-icons/management-groups.svg";
import IconDefender from "../../assets/img/azure-icons/defender-cloud.svg";
import IconCost from "../../assets/img/azure-icons/cost-management.svg";
import "./ScrollExperience.css";

const EXPERIENCE_STOPS = [
  {
    id: "bits-mtech",
    logo: IconMgmt,
    org: "BITS Pilani · WILP",
    period: "2021 – 2025",
    role: "M.Tech — Computing Systems & Infrastructure",
    summary: "Completed graduate degree integrated with enterprise cloud engineering operations at Wipro.",
    highlights: ["Distributed Systems", "Cloud Infrastructure", "Security & Governance"],
    threshold: 0.14,
  },
  {
    id: "wipro-trainee",
    logo: L_WIPRO,
    org: "Woolworths Group | Wipro",
    period: "Nov 2021 – Nov 2025",
    role: "Scholar Trainee — Cloud Operations",
    summary: "Day-to-day Azure administration, Azure Backup & Site Recovery (ASR), OS patching, and L1/L2 RCA.",
    highlights: ["Azure VMs & Storage", "Backup & ASR", "Incident RCA"],
    threshold: 0.42,
  },
  {
    id: "wipro-senior",
    logo: L_WIPRO,
    org: "Woolworths Group | Wipro",
    period: "Dec 2025 – Present",
    role: "Senior Project Engineer",
    summary: "Leading high-availability Azure workloads, Entra ID Zero-Trust, Terraform/Bicep IaC, Defender, and FinOps.",
    highlights: ["99.9% Uptime", "Entra ID Zero-Trust", "Terraform & Bicep", "FinOps Savings"],
    current: true,
    threshold: 0.68,
  },
];

const ExperienceCard = ({ item, progress }) => {
  const opacity = useTransform(
    progress,
    [Math.max(0, item.threshold - 0.12), item.threshold + 0.08],
    [0.24, 1]
  );
  const y = useTransform(
    progress,
    [Math.max(0, item.threshold - 0.12), item.threshold + 0.08],
    [28, 0]
  );
  const borderGlow = useTransform(
    progress,
    [Math.max(0, item.threshold - 0.08), item.threshold + 0.08],
    ["0 10px 30px rgba(0,0,0,0.4)", "0 0 34px rgba(56,189,248,0.34), 0 18px 46px rgba(0,0,0,0.55)"]
  );

  return (
    <motion.article
      className={`exp-arc-card ${item.current ? "is-current" : ""}`}
      style={{ opacity, y, boxShadow: borderGlow }}
    >
      <div className="exp-card-head">
        <div className="exp-logo-wrap">
          <img src={item.logo} alt={item.org} />
        </div>
        <div>
          <div className="exp-org">{item.org}</div>
          <div className="exp-period">{item.period}</div>
        </div>
      </div>
      <h3 className="exp-role-title">{item.role}</h3>
      <p className="exp-summary">{item.summary}</p>
      <div className="exp-tags">
        {item.highlights.map((h) => (
          <span key={h}>{h}</span>
        ))}
      </div>
    </motion.article>
  );
};

const ScrollExperience = () => {
  const wrapperRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const dialRotate = useTransform(smooth, [0, 1], [-45, 55]);
  const beamRotate = useTransform(smooth, [0, 1], [-55, 48]);
  const arcLength = useTransform(smooth, [0.05, 0.9], [0, 1]);

  const mobileListRef = useRef(null);
  const { scrollYProgress: mobileScrollProgress } = useScroll({
    target: mobileListRef,
    offset: ["start 85%", "end 65%"],
  });
  const mobileRailProgress = useSpring(mobileScrollProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });
  const mobileDialRotate = useTransform(mobileRailProgress, [0, 1], [-40, 60]);

  return (
    <section id="experience" ref={wrapperRef} className="scroll-exp-wrapper">
      {!prefersReduced && (
        <div className="scroll-exp-sticky">
          {/* Huge subtle chronometer dial arc */}
          <motion.div
            className="exp-dial-wrap"
            style={{ rotate: dialRotate }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 600 600" className="exp-dial-svg">
              <circle cx="300" cy="300" r="270" fill="none" stroke="rgba(56,189,248,0.22)" strokeWidth="1.5" />
              <circle cx="300" cy="300" r="250" fill="none" stroke="rgba(10,132,255,0.16)" strokeWidth="1" strokeDasharray="4 10" />
              {Array.from({ length: 24 }).map((_, i) => {
                const ang = (i * 15 * Math.PI) / 180;
                const x1 = 300 + Math.cos(ang) * 256;
                const y1 = 300 + Math.sin(ang) * 256;
                const x2 = 300 + Math.cos(ang) * 270;
                const y2 = 300 + Math.sin(ang) * 270;
                return (
                  <line
                    key={i}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={i % 3 === 0 ? "rgba(125,211,252,0.55)" : "rgba(56,189,248,0.24)"}
                    strokeWidth={i % 3 === 0 ? "2" : "1"}
                  />
                );
              })}
            </svg>
          </motion.div>

          {/* Sweeping cyan beam */}
          <motion.div className="exp-beam" style={{ rotate: beamRotate }} aria-hidden="true" />

          {/* Header */}
          <div className="exp-sticky-header">
            <span className="eyebrow-label">Experience</span>
            <h2 className="scroll-section-heading">Where I&apos;ve built.</h2>
          </div>

          {/* Horizontal Laser Arc */}
          <svg className="exp-laser-svg" viewBox="0 0 1200 180" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="expLaserGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0a84ff" />
                <stop offset="60%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#e0f2fe" />
              </linearGradient>
              <filter id="expGlow" x="-20%" y="-60%" width="140%" height="220%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path
              d="M 0 130 Q 600 40 1200 130"
              fill="none"
              stroke="rgba(56, 189, 248, 0.16)"
              strokeWidth="2"
              strokeDasharray="6 8"
            />
            <motion.path
              d="M 0 130 Q 600 40 1200 130"
              fill="none"
              stroke="url(#expLaserGrad)"
              strokeWidth="3"
              filter="url(#expGlow)"
              style={{ pathLength: arcLength }}
            />
          </svg>

          {/* Experience Cards Row */}
          <div className="exp-cards-row">
            {EXPERIENCE_STOPS.map((item) => (
              <ExperienceCard key={item.id} item={item} progress={smooth} />
            ))}
          </div>

          {/* Mini Impact Strip */}
          <div className="exp-impact-strip">
            <div><img src={IconDefender} alt="" /> 99.9% Azure Workload Uptime</div>
            <div><img src={IconCost} alt="" /> FinOps Cost Governance</div>
            <div><img src={IconMgmt} alt="" /> Zero-Trust Entra ID &amp; IaC</div>
          </div>
        </div>
      )}

      {/* Mobile Live Scroll / Reduced Motion Layout */}
      <div className={`exp-fallback-wrap ${prefersReduced ? "force-show" : ""}`}>
        {!prefersReduced && (
          <motion.div
            className="exp-mobile-dial-wrap"
            style={{ rotate: mobileDialRotate }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 600 600" className="exp-dial-svg">
              <circle cx="300" cy="300" r="270" fill="none" stroke="rgba(56,189,248,0.22)" strokeWidth="1.5" />
              <circle cx="300" cy="300" r="250" fill="none" stroke="rgba(10,132,255,0.16)" strokeWidth="1" strokeDasharray="4 10" />
              {Array.from({ length: 24 }).map((_, i) => {
                const ang = (i * 15 * Math.PI) / 180;
                const x1 = 300 + Math.cos(ang) * 256;
                const y1 = 300 + Math.sin(ang) * 256;
                const x2 = 300 + Math.cos(ang) * 270;
                const y2 = 300 + Math.sin(ang) * 270;
                return (
                  <line
                    key={i}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={i % 3 === 0 ? "rgba(125,211,252,0.55)" : "rgba(56,189,248,0.24)"}
                    strokeWidth={i % 3 === 0 ? "2" : "1"}
                  />
                );
              })}
            </svg>
          </motion.div>
        )}
        <div className="text-center mb-4 position-relative" style={{ zIndex: 2 }}>
          <span className="eyebrow-label">Experience</span>
          <h2 className="scroll-section-heading">Where I&apos;ve built.</h2>
        </div>
        <div ref={mobileListRef} className="exp-fallback-list">
          {!prefersReduced && (
            <div className="exp-mobile-rail" aria-hidden="true">
              <motion.div
                className="exp-mobile-rail-fill"
                style={{ scaleY: mobileRailProgress }}
              />
            </div>
          )}
          {EXPERIENCE_STOPS.map((item, idx) => (
            <motion.article
              key={item.id}
              className={`exp-arc-card static exp-mobile-card ${item.current ? "is-current" : ""}`}
              initial={prefersReduced ? false : { opacity: 0.3, x: 22, scale: 0.97 }}
              whileInView={prefersReduced ? undefined : { opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
            >
              {!prefersReduced && <span className="exp-mobile-node-dot" aria-hidden="true" />}
              <div className="exp-card-head">
                <div className="exp-logo-wrap">
                  <img src={item.logo} alt={item.org} />
                </div>
                <div>
                  <div className="exp-org">{item.org}</div>
                  <div className="exp-period">{item.period}</div>
                </div>
              </div>
              <h3 className="exp-role-title">{item.role}</h3>
              <p className="exp-summary">{item.summary}</p>
              <div className="exp-tags">
                {item.highlights.map((h) => (
                  <span key={h}>{h}</span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ScrollExperience;
