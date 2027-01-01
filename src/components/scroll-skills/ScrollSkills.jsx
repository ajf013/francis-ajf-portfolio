import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from "framer-motion";
import { skills } from "../../pages/skills/skills-data";

// Official Azure Public Service Icons
import IconMgmt from "../../assets/img/azure-icons/management-groups.svg";
import IconDevops from "../../assets/img/azure-icons/azure-devops.svg";
import IconAks from "../../assets/img/azure-icons/aks.svg";
import IconEntra from "../../assets/img/azure-icons/entra-id.svg";
import IconDefender from "../../assets/img/azure-icons/defender-cloud.svg";
import IconVnet from "../../assets/img/azure-icons/virtual-networks.svg";
import IconFirewall from "../../assets/img/azure-icons/firewall.svg";
import IconKeyVault from "../../assets/img/azure-icons/key-vaults.svg";
import IconMonitor from "../../assets/img/azure-icons/monitor.svg";
import IconCost from "../../assets/img/azure-icons/cost-management.svg";
import IconOpenAi from "../../assets/img/azure-icons/azure-openai.svg";
import IconFunctions from "../../assets/img/azure-icons/function-apps.svg";
import IconSql from "../../assets/img/azure-icons/sql-database.svg";
import IconStorage from "../../assets/img/azure-icons/storage-accounts.svg";

// Existing non-Azure stack icons
import IconTerraform from "../../assets/img/skills/terraform.svg";
import IconAws from "../../assets/img/skills/aws.svg";
import IconReact from "../../assets/img/skills/react.svg";
import IconGo from "../../assets/img/skills/go-6.svg";
import IconTs from "../../assets/img/skills/typescript.svg";
import IconNode from "../../assets/img/skills/nodejs.svg";
import IconPostgres from "../../assets/img/skills/postgresql.svg";
import IconSupabase from "../../assets/img/skills/supabase.svg";

import "./ScrollSkills.css";

// Arranged left -> right along the sweeping energy ribbon wave
const RIBBON_TILES = [
  { skillName: "Azure", imgSrc: IconMgmt, left: "5%", top: "30%", rot: -7, threshold: 0.08 },
  { skillName: "Terraform", imgSrc: IconTerraform, left: "14%", top: "54%", rot: 5, threshold: 0.14 },
  { skillName: "Azure DevOps", imgSrc: IconDevops, left: "21%", top: "24%", rot: -5, threshold: 0.2 },
  { skillName: "AKS", imgSrc: IconAks, left: "26%", top: "68%", rot: 6, threshold: 0.26 },
  { skillName: "Entra ID", imgSrc: IconEntra, left: "33%", top: "38%", rot: -6, threshold: 0.32 },
  { skillName: "Defender", imgSrc: IconDefender, left: "39%", top: "62%", rot: 4, threshold: 0.38 },
  { skillName: "VNet", imgSrc: IconVnet, left: "44%", top: "25%", rot: -4, threshold: 0.44 },
  { skillName: "Key Vault", imgSrc: IconKeyVault, left: "52%", top: "70%", rot: 5, threshold: 0.5 },
  { skillName: "Azure OpenAI", imgSrc: IconOpenAi, left: "58%", top: "28%", rot: 6, threshold: 0.56 },
  { skillName: "FinOps", imgSrc: IconCost, left: "63%", top: "56%", rot: -5, threshold: 0.62 },
  { skillName: "Monitor", imgSrc: IconMonitor, left: "70%", top: "24%", rot: 5, threshold: 0.68 },
  { skillName: "Functions", imgSrc: IconFunctions, left: "73%", top: "68%", rot: -6, threshold: 0.74 },
  { skillName: "React", imgSrc: IconReact, left: "80%", top: "38%", rot: 6, threshold: 0.79 },
  { skillName: "TypeScript", imgSrc: IconTs, left: "85%", top: "62%", rot: -5, threshold: 0.84 },
  { skillName: "Go", imgSrc: IconGo, left: "89%", top: "25%", rot: 4, threshold: 0.89 },
  { skillName: "PostgreSQL", imgSrc: IconPostgres, left: "92%", top: "52%", rot: -4, threshold: 0.93 },
];

const RAW_GRID_ITEMS = [
  { skillName: "Azure Landing Zones", imgSrc: IconMgmt, category: "cloud" },
  { skillName: "Terraform", imgSrc: IconTerraform, category: "devops" },
  { skillName: "Azure DevOps", imgSrc: IconDevops, category: "devops" },
  { skillName: "AKS (Kubernetes)", imgSrc: IconAks, category: "cloud" },
  { skillName: "Microsoft Entra ID", imgSrc: IconEntra, category: "security" },
  { skillName: "Defender for Cloud", imgSrc: IconDefender, category: "security" },
  { skillName: "Virtual Networks", imgSrc: IconVnet, category: "cloud" },
  { skillName: "Azure Firewall", imgSrc: IconFirewall, category: "security" },
  { skillName: "Key Vault", imgSrc: IconKeyVault, category: "security" },
  { skillName: "Azure Monitor", imgSrc: IconMonitor, category: "devops" },
  { skillName: "Cost Management", imgSrc: IconCost, category: "finops" },
  { skillName: "Azure OpenAI", imgSrc: IconOpenAi, category: "cloud" },
  { skillName: "Function Apps", imgSrc: IconFunctions, category: "cloud" },
  { skillName: "SQL Database", imgSrc: IconSql, category: "data" },
  { skillName: "Storage Accounts", imgSrc: IconStorage, category: "cloud" },
  { skillName: "AWS", imgSrc: IconAws, category: "cloud" },
  { skillName: "React", imgSrc: IconReact, category: "data" },
  { skillName: "Node.js", imgSrc: IconNode, category: "data" },
  { skillName: "TypeScript", imgSrc: IconTs, category: "data" },
  { skillName: "Go", imgSrc: IconGo, category: "data" },
  { skillName: "Supabase", imgSrc: IconSupabase, category: "data" },
  ...(skills?.databases?.map((s) => ({ skillName: s.skillName, imgSrc: s.imgSrc, category: "data" })) || []),
];

const ALL_GRID_ITEMS = RAW_GRID_ITEMS.filter(
  (item, index, arr) =>
    arr.findIndex((other) => other.skillName.toLowerCase() === item.skillName.toLowerCase()) === index
);

const RibbonTile = ({ tile, progress, activeSkill, onSelect }) => {
  const litOpacity = useTransform(
    progress,
    [Math.max(0, tile.threshold - 0.08), tile.threshold + 0.04],
    [0.32, 1]
  );
  const scale = useTransform(
    progress,
    [Math.max(0, tile.threshold - 0.08), tile.threshold + 0.02, tile.threshold + 0.12],
    [0.9, 1.08, 1]
  );
  const borderGlow = useTransform(
    progress,
    [Math.max(0, tile.threshold - 0.06), tile.threshold + 0.04],
    ["0 8px 24px rgba(0,0,0,0.45)", "0 0 28px rgba(56,189,248,0.52), 0 12px 30px rgba(0,0,0,0.55)"]
  );

  const isSelected = activeSkill?.skillName === tile.skillName;

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(tile)}
      className={`ribbon-skill-tile ${isSelected ? "selected" : ""}`}
      style={{
        left: tile.left,
        top: tile.top,
        rotate: tile.rot,
        opacity: litOpacity,
        scale,
        boxShadow: borderGlow,
      }}
      title={`Filter projects by ${tile.skillName}`}
    >
      <img src={tile.imgSrc} alt={tile.skillName} />
      <span>{tile.skillName}</span>
    </motion.button>
  );
};

const ScrollSkills = ({ activeSkill, setActiveSkill }) => {
  const sectionRef = useRef(null);
  const mobileGridRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [showAll, setShowAll] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const { scrollYProgress: mobileSkillsScroll } = useScroll({
    target: mobileGridRef,
    offset: ["start 85%", "end 65%"],
  });
  const mobileRibbonProgress = useSpring(mobileSkillsScroll, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });
  const mobileOrbX = useTransform(mobileRibbonProgress, (p) => 100 + Math.sin(p * Math.PI * 4) * 72);
  const mobileOrbY = useTransform(mobileRibbonProgress, [0, 1], [0, 1000]);

  // Approximate leading orb traveling left -> right along the sine curve
  const orbX = useTransform(smoothProgress, [0.05, 0.95], [40, 1160]);
  const orbY = useTransform(smoothProgress, (p) => {
    const t = Math.max(0, Math.min(1, (p - 0.05) / 0.9));
    return 350 - Math.sin(t * Math.PI * 2.15) * 115;
  });

  const handleSelect = (skill) => {
    const isSame = activeSkill?.skillName === skill.skillName;
    setActiveSkill(isSame ? null : skill);
    if (!isSame) {
      const proj = document.getElementById("projects");
      if (proj) proj.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="skills" ref={sectionRef} className="scroll-skills-wrapper">
      {!prefersReduced && (
        <div className="scroll-skills-sticky">
          <div className="skills-radial-bg" aria-hidden="true" />

          <div className="scroll-skills-header">
            <span className="eyebrow-label">What I Know</span>
            <h2 className="scroll-section-heading">Every layer, in production.</h2>
            <p className="scroll-section-sub">
              Official Azure services &amp; modern engineering stack — click any tile to filter matching projects.
            </p>
          </div>

          {/* Concentric floor rings */}
          <div className="skills-floor-rings" aria-hidden="true" />

          {/* Sweeping Neon Energy Ribbon SVG */}
          <svg
            className="skills-ribbon-svg"
            viewBox="0 0 1200 700"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="ribbonGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0a84ff" />
                <stop offset="50%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#e0f2fe" />
              </linearGradient>
              <filter id="ribbonGlow" x="-20%" y="-40%" width="140%" height="180%">
                <feGaussianBlur stdDeviation="7" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Ghost track */}
            <path
              d="M -20 420 C 180 180, 360 560, 600 350 C 840 140, 1020 520, 1220 260"
              fill="none"
              stroke="rgba(56, 189, 248, 0.14)"
              strokeWidth="2"
            />
            {/* Secondary trailing streak */}
            <motion.path
              d="M -20 438 C 190 215, 370 578, 608 368 C 845 162, 1025 538, 1220 282"
              fill="none"
              stroke="rgba(10, 132, 255, 0.45)"
              strokeWidth="2.5"
              style={{ pathLength: smoothProgress }}
            />
            {/* Main glowing energy ribbon */}
            <motion.path
              d="M -20 420 C 180 180, 360 560, 600 350 C 840 140, 1020 520, 1220 260"
              fill="none"
              stroke="url(#ribbonGrad)"
              strokeWidth="4.5"
              strokeLinecap="round"
              filter="url(#ribbonGlow)"
              style={{ pathLength: smoothProgress }}
            />

            {/* Traveling leading energy orb */}
            <motion.circle
              cx={orbX}
              cy={orbY}
              r="11"
              fill="#e0f2fe"
              filter="url(#ribbonGlow)"
            />
            <motion.circle
              cx={orbX}
              cy={orbY}
              r="24"
              fill="rgba(56, 189, 248, 0.25)"
            />
          </svg>

          {/* Floating Tilted Skill Tiles */}
          <div className="ribbon-tiles-stage">
            {RIBBON_TILES.map((tile) => (
              <RibbonTile
                key={tile.skillName}
                tile={tile}
                progress={smoothProgress}
                activeSkill={activeSkill}
                onSelect={handleSelect}
              />
            ))}
          </div>

          {activeSkill && (
            <div className="skills-active-banner">
              Filtering projects by <strong>{activeSkill.skillName}</strong>
              <button type="button" onClick={() => setActiveSkill(null)}>
                Clear &times;
              </button>
            </div>
          )}

          <button
            type="button"
            className="skills-toggle-grid-btn"
            onClick={() => setShowAll((prev) => !prev)}
          >
            {showAll ? "Hide full stack grid" : `Browse all ${ALL_GRID_ITEMS.length} technologies`}
          </button>

          {/* Clean frosted-glass overlay modal when browsing full grid on desktop */}
          {showAll && (
            <div
              className="skills-modal-overlay"
              role="dialog"
              aria-modal="true"
              aria-label="All technologies"
              onClick={() => setShowAll(false)}
            >
              <div className="skills-modal-panel" onClick={(e) => e.stopPropagation()}>
                <div className="skills-modal-head">
                  <div>
                    <span className="eyebrow-label mb-1">Full Stack</span>
                    <h3 className="skills-modal-title">All {ALL_GRID_ITEMS.length} Technologies</h3>
                  </div>
                  <button
                    type="button"
                    className="skills-modal-close"
                    onClick={() => setShowAll(false)}
                    aria-label="Close technology grid"
                  >
                    &times;
                  </button>
                </div>
                <div className="skills-compact-grid">
                  {ALL_GRID_ITEMS.map((item) => {
                    const isSelected = activeSkill?.skillName === item.skillName;
                    return (
                      <button
                        key={item.skillName}
                        type="button"
                        className={`skills-compact-tile ${isSelected ? "selected" : ""}`}
                        onClick={() => {
                          setShowAll(false);
                          handleSelect(item);
                        }}
                      >
                        <img src={item.imgSrc} alt={item.skillName} />
                        <span>{item.skillName}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Mobile Live Scroll Ribbon / Reduced Motion Grid */}
      <div className={`skills-fallback-grid-wrap ${prefersReduced ? "force-show" : ""}`}>
        <div className="text-center mb-4 position-relative" style={{ zIndex: 2 }}>
          <span className="eyebrow-label">What I Know</span>
          <h2 className="scroll-section-heading">Every layer, in production.</h2>
          <p className="scroll-section-sub">
            Official Azure services &amp; modern engineering stack — tap any tile to filter matching projects.
          </p>
        </div>
        <div ref={mobileGridRef} className="skills-mobile-stage">
          {!prefersReduced && (
            <svg
              className="skills-mobile-ribbon-svg"
              viewBox="0 0 200 1000"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="mobileRibbonGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#0a84ff" />
                  <stop offset="50%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#e0f2fe" />
                </linearGradient>
                <filter id="mobileRibbonGlow" x="-40%" y="-10%" width="180%" height="120%">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <path
                d="M 100 0 C 185 125, 15 250, 100 375 C 185 500, 15 625, 100 750 C 185 875, 100 940, 100 1000"
                fill="none"
                stroke="rgba(56, 189, 248, 0.14)"
                strokeWidth="2.5"
              />
              <motion.path
                d="M 100 0 C 185 125, 15 250, 100 375 C 185 500, 15 625, 100 750 C 185 875, 100 940, 100 1000"
                fill="none"
                stroke="url(#mobileRibbonGrad)"
                strokeWidth="4"
                strokeLinecap="round"
                filter="url(#mobileRibbonGlow)"
                style={{ pathLength: mobileRibbonProgress }}
              />
              <motion.circle
                cx={mobileOrbX}
                cy={mobileOrbY}
                r="8"
                fill="#e0f2fe"
                filter="url(#mobileRibbonGlow)"
              />
            </svg>
          )}
          <div className="skills-compact-grid position-relative" style={{ zIndex: 2 }}>
            {ALL_GRID_ITEMS.map((item, idx) => {
              const isSelected = activeSkill?.skillName === item.skillName;
              return (
                <motion.button
                  key={item.skillName}
                  type="button"
                  className={`skills-compact-tile ${isSelected ? "selected" : ""}`}
                  onClick={() => handleSelect(item)}
                  initial={prefersReduced ? false : { opacity: 0.28, y: 18, scale: 0.94 }}
                  whileInView={prefersReduced ? undefined : { opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: (idx % 3) * 0.04, ease: [0.16, 1, 0.3, 1] }}
                >
                  <img src={item.imgSrc} alt={item.skillName} />
                  <span>{item.skillName}</span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScrollSkills;
