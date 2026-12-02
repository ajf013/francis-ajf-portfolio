import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { initAnalytics } from "../../utils/analytics";
import "./CookieConsent.css";

const CONSENT_KEY = "fcruz_cookie_consent";

const CookieConsent = () => {
  const [status, setStatus] = useState("unknown");

  useEffect(() => {
    const saved = localStorage.getItem(CONSENT_KEY);
    if (saved === "accepted" || saved === "declined") {
      setStatus(saved);
      if (saved === "accepted") {
        initAnalytics();
      }
    } else {
      setStatus("pending");
    }
  }, []);

  if (status !== "pending") return null;

  const handleAccept = () => {
    localStorage.setItem(CONSENT_KEY, "accepted");
    setStatus("accepted");
    initAnalytics();
  };

  const handleDecline = () => {
    localStorage.setItem(CONSENT_KEY, "declined");
    setStatus("declined");
  };

  return (
    <aside className="cookie-banner" role="dialog" aria-label="Cookie consent">
      <p>
        This site uses essential storage for functionality and optional analytics to improve
        performance. Read our <Link to="/privacy">Privacy Policy</Link>.
      </p>
      <div className="cookie-actions">
        <button type="button" className="cookie-btn cookie-btn-accept" onClick={handleAccept}>
          Accept
        </button>
        <button type="button" className="cookie-btn cookie-btn-decline" onClick={handleDecline}>
          Essential Only
        </button>
      </div>
    </aside>
  );
};

export default CookieConsent;
