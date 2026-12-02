import React, { useState, Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import { Parallax } from "react-parallax";
import Container from "react-bootstrap/Container";

import Skills from "./pages/skills/skills.component";
import MyNavbar from "./components/my-navbar/mynavbar.component";
import MyCarousal from "./components/my-carousal/my-carousal.component";
import TitleMessage from "./components/title-message/title-message.component";
import About from "./pages/about/about.components";
import Contact from "./pages/contact-form/contact-form.component";
import FooterPanel from "./components/footer/footer.component";
import Experience from "./pages/experience/experience.component";
import CopilotWidget from "./components/copilot/CopilotWidget";
import CookieConsent from "./components/cookie-consent/CookieConsent";

import backgroundImage from "./assets/img/parallex/background.webp";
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
    <MyCarousal />
    <TitleMessage />

    <div>
      <Container className="container-box rounded fade-up">
        <About />
      </Container>
    </div>

    <div>
      <Container className="container-box rounded fade-up">
        <Skills activeSkill={activeSkill} setActiveSkill={setActiveSkill} />
      </Container>
    </div>

    <div>
      <Parallax
        blur={{ min: -30, max: 30 }}
        bgImage={backgroundImage}
        bgImageAlt=""
        strength={-200}
      >
        <div style={{ background: "rgba(10, 15, 30, 0.7)", padding: "40px 0" }}>
          <Container className="container-box rounded slide-up">
            <hr />
            <Experience />
          </Container>
        </div>
      </Parallax>
    </div>

    <div>
      <Container className="container-box rounded fade-up">
        <Suspense fallback={<SectionFallback />}>
          <ProjectTimeLine activeSkill={activeSkill} />
        </Suspense>
      </Container>
    </div>

    <div>
      <Container className="container-box rounded fade-up">
        <Suspense fallback={<SectionFallback />}>
          <FinOpsSimulator />
        </Suspense>
      </Container>
    </div>

    <div id="certifications">
      <Container className="container-box rounded fade-up">
        <Suspense fallback={<SectionFallback />}>
          <Certifications />
        </Suspense>
      </Container>
    </div>

    <div>
      <Container className="container-box rounded fade-up">
        <hr />
        <Contact />
      </Container>
    </div>
  </>
);

const App = () => {
  const [activeSkill, setActiveSkill] = useState(null);

  return (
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

      <hr />
      <FooterPanel />
      <CopilotWidget />
      <CookieConsent />
    </div>
  );
};

export default App;
