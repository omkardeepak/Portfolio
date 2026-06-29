import React, { useState, useEffect } from 'react';
import { SiGo } from 'react-icons/si';
import './Hero.css';

const words = ['Tinkering', 'Building', 'Learning'];

const Hero = () => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setCurrentWordIndex((prev) => (prev + 1) % words.length);
        setFade(true);
      }, 300);
    }, 1700);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="hero animate-fade-in stagger-1">
      <div className="hero-avatar">
        {/* Using the provided avatar image */}
        <img src="/avatar.png" alt="Omkar Deepak" />
      </div>

      <h1 className="hero-title">Omkar Deepak</h1>

      <div className="hero-subtitle">
        <span className={`fade-text ${fade ? 'fade-in' : 'fade-out'}`}>
          {words[currentWordIndex]}
        </span>
      </div>

      <div className="hero-content">
        <p>
          I am a software engineer focused on building <span className="highlight-underline">AI-integrated applications</span> and
          robust backend services. My recent work spans hardware-software ecosystems, LLM-powered
          trainers, document analysis (RAG) pipelines, and event management platforms, built with
          an emphasis on scalable architectures.
        </p>

        <p>
          I enjoy solving complex problems, whether that involves <span className="highlight-underline">integrating hardware</span>, orchestrating
          data pipelines, or crafting responsive user interfaces. I like building products that
          bridge the gap between innovative ideas and real-world utility.
        </p>
      </div>

      <ul className="hero-bullets">
        <li>
          <strong>First Prize,MakeATon 2026</strong>, selected from 2000+ applicants.
        </li>
        <li>
          <strong>Core Technical Member at IEDC CUSAT</strong>, contributing to the official chapter website.
        </li>
      </ul>
    </section>
  );
};

export default Hero;
