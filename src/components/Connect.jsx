import React from 'react';
import { FaGithub, FaLinkedin, FaMedium } from 'react-icons/fa6';
import './Connect.css';

const Connect = () => {
  return (
    <section className="connect animate-fade-in stagger-3">
      <h2 className="section-title">Connect</h2>
      
      <p className="connect-text">
        I am always looking to collaborate on AI-integrated applications, scalable backend systems, or innovative hardware-software projects. If you're building products that bridge the gap between creative ideas and real-world utility, I'd love to chat.<br/>
        Reach out <a href="mailto:omkardeepak444@gmail.com" className="email-link">omkardeepak444@gmail.com</a>.
      </p>

      <div className="social-links">
        <a href="https://github.com/omkardeepak" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="GitHub">
          <FaGithub />
        </a>
        <a href="https://www.linkedin.com/in/omkar-deepak-623a55293/" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="LinkedIn">
          <FaLinkedin />
        </a>
        <a href="https://medium.com/@omkardeepak444" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="Medium">
          <FaMedium />
        </a>
      </div>
    </section>
  );
};

export default Connect;
