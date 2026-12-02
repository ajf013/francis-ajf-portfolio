import React from "react";
import TitleMessage from "../title-message/title-message.component";
import "./my-carousal.style.css";

const MyCarousal = () => {
  return (
    <section id="home" className="hero-architectural">
      <div className="hero-grid-bg" aria-hidden="true"></div>
      <div className="hero-spotlight" aria-hidden="true"></div>
      <div className="hero-content-wrapper">
        <TitleMessage />
      </div>
    </section>
  );
};

export default MyCarousal;
