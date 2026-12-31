import React, { useState, Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import Container from "react-bootstrap/Container";

import MyNavbar from "./components/my-navbar/mynavbar.component";
import ScrollHero from "./components/scroll-hero/ScrollHero";
import ScrollExperience from "./components/scroll-experience/ScrollExperience";
import ScrollRoles from "./components/scroll-roles/ScrollRoles";
import ScrollSkills from "./components/scroll-skills/ScrollSkills";
import Contact from "./pages/contact-form/contact-form.component";
import FooterPanel from "./components/footer/footer.component";
import CopilotWidget from "./components/copilot/CopilotWidget";
import CookieConsent from "./components/cookie-consent/CookieConsent";

import "./App.css";

const ProjectTimeLine = lazy(() => import("./components/projects-timeline/project-timeline.component"));
const FinOpsSimulator = lazy(() => import("./components/finops-simulator/FinOpsSimulator"));
const Certifications = lazy(() => import("./pages/certifications/certifications.component"));
const PrivacyPolicy = lazy(() => import("./pages/legal/PrivacyPolicy"));
const TermsAndConditions = lazy(() => import("./pages/legal/TermsAndConditions"));
const NotFound = lazy(() => import("./pages/not-found/NotFound"));

const SectionFallback = () => (
  <div className="py-5 text-center text-white-50">Loading section...</div>
);

const HomePage = ({ activeSkill, setActiveSkill }) => (
  <>
    {/* Stage 1 & 2: Full-bleed Hero morphing into glowing Portrait + SVG Connector Cards */}
    <ScrollHero />

    {/* Stage 3: Scroll-Driven Chronometer Experience Timeline */}
    <ScrollExperience />

    {/* Stage 4: 3D Curved Spotlight Roles Stage */}
    <ScrollRoles />

    {/* Stage 5: Energy-Ribbon Official Azure + Engineering Skills */}
    <ScrollSkills activeSkill={activeSkill} setActiveSkill={setActiveSkill} />

    {/* Projects Showcase */}
    <section id="projects" className="electric-section-shell">
      <Container>
        <div className="text-center mb-4">
          <span className="eyebrow-label">Selected Work</span>
          <h2 className="scroll-section-heading">Projects in production.</h2>
        </div>
        <Suspense fallback={<SectionFallback />}>
          <ProjectTimeLine activeSkill={activeSkill} />
        </Suspense>
      </Container>
    </section>

    {/* Interactive FinOps Cost Simulator */}
    <section id="finops" className="electric-section-shell">
      <Container>
        <div className="text-center mb-4">
          <span className="eyebrow-label">Interactive Tool</span>
          <h2 className="scroll-section-heading">FinOps Cost Simulator.</h2>
        </div>
        <Suspense fallback={<SectionFallback />}>
          <FinOpsSimulator />
        </Suspense>
      </Container>
    </section>

    {/* Certifications */}
    <section id="certifications" className="electric-section-shell">
      <Container>
        <Suspense fallback={<SectionFallback />}>
          <Certifications />
        </Suspense>
      </Container>
    </section>

    {/* Stage 6: Split Interactive Contact Card */}
    <Contact />
  </>
);

const App = () => {
  const [activeSkill, setActiveSkill] = useState(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="App" style={{ position: "relative" }}>
        <div className="glow-orb-container" aria-hidden="true">
          <div className="glow-orb glow-orb-1"></div>
          <div className="glow-orb glow-orb-2"></div>
          <div className="glow-orb glow-orb-3"></div>
        </div>

        <MyNavbar />

        <Suspense fallback={<SectionFallback />}>
          <Routes>
            <Route
              path="/"
              element={<HomePage activeSkill={activeSkill} setActiveSkill={setActiveSkill} />}
            />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsAndConditions />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>

        <FooterPanel />
        <CopilotWidget />
        <CookieConsent />
      </div>
    </MotionConfig>
  );
};

export default App;
