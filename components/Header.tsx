import React from "react";

const Header = () => {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="logo">
          <div className="logo-icon">QR</div>
          <div className="logo-text">
            <span>QR</span> Tool
          </div>
        </div>
        <div className="header-profile">
          <div className="profile-avatar">HP</div>
          <div className="profile-details">
            <span className="profile-name">Hirdesh Prajapati</span>
            <a
              href="mailto:hirdeshprajapati311@gmail.com"
              className="profile-email"
            >
              hirdeshprajapati311@gmail.com
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;