import React from "react";
import ReactTypingEffect from "react-typing-effect";
import styled from "styled-components";

const HeroTitleWrap = styled.div`
  text-align: center;
  padding: 0 1rem;
  color: #ffffff;

  .hero-eyebrow {
    display: inline-block;
    padding: 6px 16px;
    border-radius: 999px;
    background: rgba(10, 132, 255, 0.14);
    border: 1px solid rgba(100, 210, 255, 0.35);
    color: #64d2ff;
    font-size: 0.78rem;
    font-weight: 600;
    letter-spacing: 2px;
    text-transform: uppercase;
    margin-bottom: 1.25rem;
  }

  h1 {
    font-size: clamp(2.1rem, 5vw, 3.8rem);
    font-weight: 700;
    line-height: 1.15;
    letter-spacing: 0.5px;
    margin-bottom: 0.75rem;
    text-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
  }

  .hero-greeting {
    display: block;
    font-size: clamp(1.1rem, 2.2vw, 1.5rem);
    font-weight: 400;
    color: rgba(255, 255, 255, 0.8);
    margin-bottom: 0.35rem;
  }

  .sub {
    font-size: clamp(1.15rem, 2.5vw, 1.75rem);
    font-weight: 500;
    color: #cbd5e1;
    min-height: 2.2rem;
    letter-spacing: 1px;
  }

  .hero-actions {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    gap: 14px;
    margin-top: 2rem;
  }

  .hero-cta-primary {
    background: var(--ios-blue, #0a84ff);
    color: #ffffff;
    border: none;
    border-radius: 999px;
    padding: 12px 28px;
    font-weight: 600;
    font-size: 1rem;
    text-decoration: none;
    box-shadow: 0 8px 24px rgba(10, 132, 255, 0.4);
    transition: transform 0.15s ease, box-shadow 0.2s ease;
  }

  .hero-cta-primary:hover {
    color: #ffffff;
    box-shadow: 0 12px 28px rgba(10, 132, 255, 0.55);
  }

  .hero-cta-secondary {
    background: rgba(255, 255, 255, 0.06);
    color: #e2e8f0;
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 999px;
    padding: 12px 26px;
    font-weight: 600;
    font-size: 1rem;
    text-decoration: none;
    transition: transform 0.15s ease, background 0.2s ease;
  }

  .hero-cta-secondary:hover {
    color: #ffffff;
    background: rgba(255, 255, 255, 0.12);
  }

  .hero-cta-primary:active,
  .hero-cta-secondary:active {
    transform: scale(0.97);
  }

  .hero-credentials {
    margin-top: 2.25rem;
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 10px 20px;
    color: rgba(255, 255, 255, 0.72);
    font-size: 0.88rem;
  }
`;

const TitleMessage = () => {
  return (
    <HeroTitleWrap className="titleMessage">
      <div className="hero-eyebrow">Azure Architect &amp; DevOps Specialist</div>
      <h1>
        <span className="hero-greeting">Hi, I am</span>
        Francis Cruz (MCT)
      </h1>
      <div className="sub">
        <ReactTypingEffect
          text={[
            "Azure Solutions Architect",
            "DevOps & IaC Engineer",
            "Microsoft Certified Trainer",
          ]}
          cursorRenderer={(cursor) => <span>{cursor}</span>}
          displayTextRenderer={(text) => <span>{text}</span>}
        />
      </div>

      <div className="hero-actions">
        <a href="#contact" className="hero-cta-primary">
          Let&apos;s Talk
        </a>
        <a href="#projects" className="hero-cta-secondary">
          View Projects
        </a>
      </div>

      <div className="hero-credentials">
        <span><i className="fas fa-award text-info mr-1" aria-hidden="true"></i> 10x Azure Certified</span>
        <span><i className="fas fa-graduation-cap text-info mr-1" aria-hidden="true"></i> M.Tech BITS Pilani</span>
        <span><i className="fas fa-shield-alt text-info mr-1" aria-hidden="true"></i> Zero-Trust &amp; FinOps</span>
      </div>
    </HeroTitleWrap>
  );
};

export default TitleMessage;
