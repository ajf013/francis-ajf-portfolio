import React from "react";
import { Link } from "react-router-dom";
import "./footer.style.css";

const FooterPanel = () => {
  return (
    <footer className="py-3 text-center footer-style">
      <div>© FRANCIS CRUZ &nbsp; {new Date().getFullYear()}</div>
      <nav className="mt-1 d-flex justify-content-center gap-3" aria-label="Footer legal links">
        <Link to="/privacy" className="text-info small mx-2">Privacy Policy</Link>
        <Link to="/terms" className="text-info small mx-2">Terms &amp; Conditions</Link>
      </nav>
    </footer>
  );
};

export default FooterPanel;