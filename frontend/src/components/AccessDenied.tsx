
import React from "react";
import "./AccessDenied.css";

const AccessDenied: React.FC = () => {
  return (
    <div className="access-denied-container">
      <div className="glitch-wrapper">
        <h1 className="glitch" data-text="403 🚫 ACCESS DENIED">
          403 🚫 ACCESS DENIED
        </h1>
      </div>

      <p className="denied-message">
        Whoa there! 🛑 You don't have clearance to be here.
      </p>

      <div className="lock-wrapper">
        <div className="lock"></div>
      </div>

      <a href="/" className="go-back-btn">
        🔙 Go Back Home
      </a>
    </div>
  );
};

export default AccessDenied;
