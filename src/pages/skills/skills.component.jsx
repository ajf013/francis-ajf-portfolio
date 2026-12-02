import React, { useEffect, useState } from "react";
import Aos from "aos";
import "aos/dist/aos.css";
import Image from "react-bootstrap/Image";

import "./skills.style.css";
import { skills } from "./skills-data";

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "cloud", label: "Cloud & Identity" },
  { id: "devops", label: "IaC & DevOps" },
  { id: "frontend", label: "Frontend & UI" },
  { id: "backend", label: "Backend & Data" },
  { id: "tools", label: "Languages & Tools" },
];

const CORE_AZURE_SKILLS = [
  { skillName: "Microsoft Entra ID", iconClass: "fas fa-shield-alt text-info", category: "cloud", link: "https://learn.microsoft.com/en-us/entra/identity/" },
  { skillName: "Azure Bicep", iconClass: "fas fa-code-branch text-info", category: "devops", link: "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/" },
  { skillName: "Defender for Cloud", iconClass: "fas fa-lock text-success", category: "cloud", link: "https://learn.microsoft.com/en-us/azure/defender-for-cloud/" },
  { skillName: "Azure Monitor", iconClass: "fas fa-chart-line text-warning", category: "devops", link: "https://learn.microsoft.com/en-us/azure/azure-monitor/" },
  { skillName: "PowerShell", iconClass: "fas fa-terminal text-info", category: "tools", link: "https://learn.microsoft.com/en-us/powershell/" },
  { skillName: "Microsoft Graph", iconClass: "fas fa-project-diagram text-info", category: "cloud", link: "https://learn.microsoft.com/en-us/graph/" },
  { skillName: "Azure OpenAI", iconClass: "fas fa-brain text-info", category: "cloud", link: "https://azure.microsoft.com/en-us/products/ai-services/openai-service" },
];

const Skills = ({ activeSkill, setActiveSkill }) => {
  const [selectedTab, setSelectedTab] = useState("all");

  useEffect(() => {
    Aos.init({ duration: 600, once: true });
  }, []);

  const tag = (list, category) => list.map((s) => ({ ...s, category }));

  const allSkills = [
    ...CORE_AZURE_SKILLS,
    ...tag(skills.cloud, "cloud"),
    ...tag(skills.devops, "devops"),
    ...tag(skills.frontend, "frontend"),
    ...tag(skills.backend, "backend"),
    ...tag(skills.databases, "backend"),
    ...tag(skills.programmingLanguages, "tools"),
    ...tag(skills.versionControl, "tools"),
    ...tag(skills.hostingPlatforms, "cloud"),
    ...tag(skills.codeEditors, "tools"),
  ];

  const visibleSkills =
    selectedTab === "all"
      ? allSkills
      : allSkills.filter((s) => s.category === selectedTab);

  return (
    <div className="pt-3 pb-3" id="skills">
      <h2 data-aos="zoom-in" className="text-center font-details-b pb-3">
        TECH SKILLS
      </h2>
      <p className="text-center text-white-50 mb-4 small">
        Filter by domain or click any skill to highlight matching projects below.
      </p>

      {/* Category Filter Tabs */}
      <div className="skills-tabs-wrapper mb-4" role="tablist" aria-label="Skill categories">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={selectedTab === cat.id}
            className={`skills-tab-btn ${selectedTab === cat.id ? "active" : ""}`}
            onClick={() => setSelectedTab(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {activeSkill && (
        <div className="text-center mb-3">
          <button
            type="button"
            className="btn btn-sm btn-outline-info rounded-pill px-3"
            onClick={() => setActiveSkill(null)}
          >
            Filtering projects by: <strong>{activeSkill.skillName}</strong> &times; Clear
          </button>
        </div>
      )}

      {/* Categorized Grid */}
      <div className="skills-grid-container" data-aos="fade-up">
        {visibleSkills.map((skill, index) => {
          const isSelected = activeSkill?.skillName === skill.skillName;
          return (
            <button
              type="button"
              key={`${skill.skillName}-${index}`}
              className={`skill-pill ${isSelected ? "active-skill" : ""}`}
              onClick={() => setActiveSkill(isSelected ? null : skill)}
              title={`Filter projects by ${skill.skillName}`}
            >
              {skill.imgSrc ? (
                <Image src={skill.imgSrc} alt={skill.imgAltText || skill.skillName} className="skill-icon" loading="lazy" />
              ) : (
                <i className={`${skill.iconClass} skill-fa-icon`} aria-hidden="true"></i>
              )}
              <span className="skill-name">{skill.skillName}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Skills;
