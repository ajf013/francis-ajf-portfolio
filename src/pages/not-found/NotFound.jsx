import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";
import "../legal/LegalPage.css";

const NotFound = () => {
  useEffect(() => {
    document.title = "404 — Page Not Found | Francis Cruz (MCT)";
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="legal-page d-flex align-items-center">
      <Container className="text-center">
        <div className="legal-card mx-auto" style={{ maxWidth: "560px" }}>
          <p className="text-info font-weight-bold mb-2" style={{ letterSpacing: "3px" }}>
            ERROR 404
          </p>
          <h1>Page Not Found</h1>
          <p className="mb-4">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <Link to="/">
            <Button variant="primary" className="px-4 py-2 rounded-pill">
              <i className="fas fa-arrow-left mr-2"></i>Back to Portfolio
            </Button>
          </Link>
        </div>
      </Container>
    </main>
  );
};

export default NotFound;
