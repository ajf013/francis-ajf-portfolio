import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Container from "react-bootstrap/Container";
import "./LegalPage.css";

const PrivacyPolicy = () => {
  useEffect(() => {
    document.title = "Privacy Policy | Francis Cruz (MCT)";
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="legal-page">
      <Container>
        <div className="legal-card">
          <nav className="legal-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Privacy Policy</span>
          </nav>

          <h1>Privacy Policy</h1>
          <p className="legal-updated">Last updated: December 2026</p>

          <h2>1. Information Collected</h2>
          <p>
            This portfolio website (fcruz.org) collects minimal information. If you submit the
            contact form, your name, email address, and message are processed via Netlify Forms
            solely to respond to your inquiry.
          </p>

          <h2>2. Microsoft Entra ID (FinOps Simulator)</h2>
          <p>
            The interactive FinOps Cost Simulator allows optional sign-in via Microsoft Entra ID
            (MSAL). Authentication tokens are stored only in your browser&apos;s session storage and
            are used exclusively to read your selected Azure subscription&apos;s Advisor
            recommendations directly from Microsoft Azure APIs. No Azure credentials or subscription
            data are stored on any backend server.
          </p>

          <h2>3. CruzOps AI Copilot</h2>
          <p>
            Messages sent to CruzOps AI are forwarded through a serverless proxy to generate
            responses about Francis Cruz&apos;s public portfolio. Do not share confidential,
            personal, or sensitive information in chat prompts.
          </p>

          <h2>4. Cookies &amp; Analytics</h2>
          <p>
            Essential browser storage is used to remember your cookie consent preference and
            optional MSAL session state. Optional privacy-friendly analytics run only if you accept
            cookies in the consent banner.
          </p>

          <h2>5. Contact</h2>
          <p>
            For privacy questions or data removal requests, email{" "}
            <a href="mailto:fcruz1301@icloud.com" className="text-info">
              fcruz1301@icloud.com
            </a>
            .
          </p>
        </div>
      </Container>
    </main>
  );
};

export default PrivacyPolicy;
