import React, { useRef, useState } from "react";
import { motion, useScroll, useMotionValueEvent, useReducedMotion } from "framer-motion";

import IconMgmt from "../../assets/img/azure-icons/management-groups.svg";
import IconDevops from "../../assets/img/azure-icons/azure-devops.svg";
import IconDefender from "../../assets/img/azure-icons/defender-cloud.svg";
import IconCost from "../../assets/img/azure-icons/cost-management.svg";
import IconOpenAi from "../../assets/img/azure-icons/azure-openai.svg";
import IconTerraform from "../../assets/img/skills/terraform.svg";

import "./ScrollRoles.css";

const ROLES = [
  {
    id: "landing-zones",
    title: "Azure Landing Zones",
    desc: "Multi-subscription management groups, hub-spoke VNets, policy guardrails & enterprise governance.",
    icon: IconMgmt,
    metric: "Enterprise Scale",
  },
  {
    id: "iac",
    title: "IaC (Terraform & Bicep)",
    desc: "Reusable modular infrastructure templates with automated drift detection and multi-env promotion.",
    icon: IconTerraform,
    metric: "100% Automated",
  },
  {
    id: "devops",
    title: "CI/CD & DevOps",
    desc: "Azure DevOps YAML pipelines, GitHub Actions, container releases & zero-downtime deployments.",
    icon: IconDevops,
    metric: "Faster Releases",
  },
  {
    id: "security",
    title: "Zero-Trust Security",
    desc: "Entra ID Conditional Access, PIM, Private Link, Key Vault & Defender for Cloud hardening.",
    icon: IconDefender,
    metric: "99.9% Posture",
  },
  {
    id: "finops",
    title: "FinOps Optimization",
    desc: "Right-sizing, Reserved Instances, Azure Advisor audits & live cloud cost modeling.",
    icon: IconCost,
    metric: "Cost Savings",
    ctaHref: "#finops",
  },
  {
    id: "trainer",
    title: "Technical Trainer (MCT)",
    desc: "Hands-on cloud workshops, Azure certification mentoring & architecture design reviews.",
    icon: IconOpenAi,
    metric: "10+ Certs",
  },
];

const ScrollRoles = () => {
  const wrapperRef = useRef(null);
  const mobileGridRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  const { scrollYProgress: mobileRolesProgress } = useScroll({
    target: mobileGridRef,
    offset: ["start 85%", "end 65%"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.min(ROLES.length - 1, Math.max(0, Math.floor(v * ROLES.length)));
    if (idx !== activeIndex) setActiveIndex(idx);
  });

  useMotionValueEvent(mobileRolesProgress, "change", (v) => {
    const idx = Math.min(ROLES.length - 1, Math.max(0, Math.floor(v * ROLES.length)));
    if (idx !== activeIndex) setActiveIndex(idx);
  });

  return (
    <section id="roles" ref={wrapperRef} className="scroll-roles-wrapper">
      {!prefersReduced && (
        <div className="scroll-roles-sticky">
          <div className="roles-floor-aura" aria-hidden="true" />
          <div className="roles-floor-ring" aria-hidden="true" />

          {/* Curved Header Badge */}
          <div className="roles-header-card">
            <span className="eyebrow-label">Cloud Architect &amp; MCT</span>
            <h2 className="roles-main-title">One job title. Many roles.</h2>
          </div>

          {/* 3D Carousel Stage */}
          <div className="roles-orbit-grid">
            {ROLES.map((role, idx) => {
              const offset = idx - activeIndex;
              const abs = Math.abs(offset);
              const isActive = idx === activeIndex;
              return (
                <motion.div
                  key={role.id}
                  className={`role-spotlight-card ${isActive ? "active" : ""}`}
                  onClick={() => setActiveIndex(idx)}
                  animate={{
                    x: offset * 270,
                    y: abs * 22,
                    scale: isActive ? 1.08 : Math.max(0.76, 0.94 - abs * 0.1),
                    rotateY: offset * -14,
                    opacity: abs > 2 ? 0.2 : isActive ? 1 : 0.62,
                    zIndex: 20 - abs,
                  }}
                  transition={{ type: "spring", stiffness: 200, damping: 26 }}
                >
                  <div className="role-card-top">
                    <div className="role-icon-box">
                      <img src={role.icon} alt={role.title} />
                    </div>
                    <span className="role-metric-pill">{role.metric}</span>
                  </div>
                  <h3>{role.title}</h3>
                  <p>{role.desc}</p>
                  {role.ctaHref && isActive && (
                    <a href={role.ctaHref} className="role-card-cta">
                      Open FinOps Simulator →
                    </a>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Interactive Role Step Dots */}
          <div className="roles-dots" role="tablist" aria-label="Role spotlight selector">
            {ROLES.map((role, idx) => (
              <button
                key={role.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                className={`roles-dot ${idx === activeIndex ? "active" : ""}`}
                onClick={() => setActiveIndex(idx)}
              >
                {role.title}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Mobile Live Scroll / Reduced Motion Layout */}
      <div className={`roles-fallback-wrap ${prefersReduced ? "force-show" : ""}`}>
        <div className="roles-mobile-header text-center mb-4">
          <span className="eyebrow-label">Cloud Architect &amp; MCT</span>
          <h2 className="scroll-section-heading">One job title. Many roles.</h2>
          {!prefersReduced && (
            <div className="roles-mobile-progress" aria-hidden="true">
              <motion.div
                className="roles-mobile-progress-fill"
                style={{ scaleX: mobileRolesProgress }}
              />
            </div>
          )}
        </div>
        <div ref={mobileGridRef} className="roles-fallback-grid">
          {ROLES.map((role, idx) => {
            const isSpotlight = !prefersReduced && idx === activeIndex;
            return (
              <motion.div
                key={role.id}
                className={`role-spotlight-card static ${isSpotlight ? "mobile-active" : ""}`}
                initial={prefersReduced ? false : { opacity: 0.35, y: 24, scale: 0.96 }}
                whileInView={prefersReduced ? undefined : { opacity: 1, y: 0, scale: isSpotlight ? 1.02 : 1 }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="role-card-top">
                  <div className="role-icon-box">
                    <img src={role.icon} alt={role.title} />
                  </div>
                  <span className="role-metric-pill">{role.metric}</span>
                </div>
                <h3>{role.title}</h3>
                <p>{role.desc}</p>
                {role.ctaHref && (
                  <a href={role.ctaHref} className="role-card-cta">
                    Open FinOps Simulator →
                  </a>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ScrollRoles;
