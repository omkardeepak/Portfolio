import React from 'react';
import { 
  SiGo, SiPython, SiPostgresql, SiRedis, SiDocker, SiPrometheus, SiGrafana, SiKubernetes,
  SiFastapi, SiFlask, SiGithubactions, SiNginx, SiLinux, SiGnubash, SiTerraform, SiHelm, SiApachekafka, 
  SiOpentelemetry, SiGooglegemini, SiPytorch, SiHuggingface, SiVault,
  SiNextdotjs, SiTailwindcss, SiTypescript, SiJupyter, SiGit
} from 'react-icons/si';
import Badge from './Badge';
import './Skills.css';

const Skills = () => {
  return (
    <section className="skills animate-fade-in stagger-2">
      <h2 className="section-title">Tools & Technologies</h2>
      


      <div className="skills-group">
        <h3 className="group-title">WORKED WITH</h3>
        <p className="group-subtitle">Used meaningfully across projects</p>
        <div className="badge-container">
          <Badge icon={<SiPython />} text="Python" color="#3776AB" />
          <Badge icon={<SiDocker />} text="Docker" color="#2496ED" />
          <Badge icon={<SiRedis />} text="Redis" color="#DC382D" />
          <Badge icon={<SiFastapi />} text="FastAPI" color="#009688" />
          <Badge icon={<SiFlask />} text="Flask" color="#000000" />
          <Badge icon={<SiGithubactions />} text="GitHub Actions" color="#2088FF" />
          <Badge icon={<SiNginx />} text="Nginx" color="#009639" />
          <Badge icon={<SiLinux />} text="Linux" color="#FCC624" />
          <Badge icon={<SiGnubash />} text="Bash" color="#4EAA25" />
          <Badge icon={<SiTerraform />} text="Terraform" color="#7B42BC" />
          <Badge icon={<SiHelm />} text="Helm" color="#0F1689" />
          <Badge icon={<SiApachekafka />} text="Kafka" color="#231F20" />
          <Badge icon={<SiOpentelemetry />} text="OpenTelemetry" color="#000000" />
          <Badge text="TimescaleDB" color="#FDB515" />
          <Badge text="ChromaDB" />
          <Badge text="Ollama" />
          <Badge icon={<SiGooglegemini />} text="Gemini" color="#8E75B2" />
          <Badge icon={<SiPytorch />} text="PyTorch" color="#EE4C2C" />
          <Badge icon={<SiHuggingface />} text="Hugging Face" color="#FFD21E" />
          <Badge icon={<SiVault />} text="Vault" color="#FFD800" />
          <Badge icon={<SiNextdotjs />} text="Next.js" color="#000000" />
          <Badge icon={<SiTailwindcss />} text="TailwindCSS" color="#06B6D4" />
          <Badge icon={<SiTypescript />} text="TypeScript" color="#3178C6" />
          <Badge icon={<SiJupyter />} text="Jupyter" color="#F37626" />
          <Badge icon={<SiGit />} text="Git" color="#F05032" />
        </div>
      </div>
    </section>
  );
};

export default Skills;
