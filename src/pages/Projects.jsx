import React, { useState } from 'react';
import { FiSearch, FiExternalLink } from 'react-icons/fi';
import { FaGithub } from 'react-icons/fa6';
import { 
  SiGo, SiRedis, SiPrometheus, SiGrafana, SiDocker, SiPython, 
  SiFastapi, SiNextdotjs, SiTypescript, SiTailwindcss, SiPostgresql, SiJupyter,
  SiSupabase, SiFramer, SiLeaflet, SiFlask, SiOpencv, SiGooglegemini,
  SiCplusplus, SiReact, SiMongodb
} from 'react-icons/si';
import Badge from '../components/Badge';
import './Projects.css';

const projectsData = [
  {
    id: 1,
    title: '1. Traq-Smart Railway Ecosystem',
    description: 'A hardware-integrated railway ecosystem modernizing unreserved ticketing. It replaces paper tickets with a smart, Bluetooth-enabled Railway Card (ESP32-based) for automated ticket validation via bluetooth receivers and to trace the number of people traveling without a valid ticket, without a ticket collector.',
    tags: [
      { text: 'Next.js', icon: <SiNextdotjs />, color: '#000000' },
      { text: 'Python', icon: <SiPython />, color: '#3776AB' },
      { text: 'FastAPI', icon: <SiFastapi />, color: '#009688' },
      { text: 'Supabase', icon: <SiSupabase />, color: '#3FCF8E' },
      { text: 'ESP32' },
      { text: 'C++', icon: <SiCplusplus />, color: '#00599C' },
      { text: 'IoT' }
    ],
    repoLink: 'https://github.com/omkardeepak/Traq-backup'
  },
  {
    id: 2,
    title: '2. AI-Interview Trainer',
    description: 'An LLM-powered trainer that conducts dynamic mock interviews tailored to custom job roles across various companies. It provides users with a comprehensive, personalized feedback report evaluating their response style, technical accuracy, and overall communication skills.',
    tags: [
      { text: 'Next.js', icon: <SiNextdotjs />, color: '#000000' },
      { text: 'Python', icon: <SiPython />, color: '#3776AB' },
      { text: 'Gemini', icon: <SiGooglegemini />, color: '#8E75B2' },
      { text: 'Tailwind CSS', icon: <SiTailwindcss />, color: '#06B6D4' },
      { text: 'FastAPI', icon: <SiFastapi />, color: '#009688' }
    ],
    repoLink: 'https://github.com/omkardeepak/interview-app/tree/main'
  },
  {
    id: 3,
    title: '3. RAG service',
    description: 'A robust Document Retrieval-Augmented Generation (RAG) service designed specifically for analyzing complex company annual reports. It allows stock traders and financial analysts to quickly extract key insights, query financial data, and make informed market decisions.',
    tags: [
      { text: 'Python', icon: <SiPython />, color: '#3776AB' },
      { text: 'FastAPI', icon: <SiFastapi />, color: '#009688' },
      { text: 'ChromaDB' },
      { text: 'LangChain' },
      { text: 'Docker', icon: <SiDocker />, color: '#2496ED' }
    ]
  },
  {
    id: 4,
    title: '4. FEM Chatbot',
    description: 'An intelligent assistant built for Finite Element Method (FEM) software. It effectively parses natural language user prompts and converts them into structured parameters and commands to automatically set up and solve complex engineering simulations.',
    tags: [
      { text: 'Python', icon: <SiPython />, color: '#3776AB' },
      { text: 'React', icon: <SiReact />, color: '#61DAFB' },
      { text: 'Flask', icon: <SiFlask />, color: '#000000' },
      { text: 'LLM' }
    ],
    repoLink: 'https://github.com/omkardeepak/FEM-Chatbot'
  },
  {
    id: 5,
    title: '5. VoiceAssist',
    description: 'An AI-powered assistant for campus admissions that answers queries and streamlines applications by guiding users through an interactive Q&A process.',
    tags: [
      { text: 'Next.js', icon: <SiNextdotjs />, color: '#000000' },
      { text: 'Python', icon: <SiPython />, color: '#3776AB' },
      { text: 'Gemini', icon: <SiGooglegemini />, color: '#8E75B2' },
      { text: 'Hume' },
      { text: 'Tailwind CSS', icon: <SiTailwindcss />, color: '#06B6D4' },
      { text: 'Flask', icon: <SiFlask />, color: '#000000' }
    ],
    repoLink: 'https://github.com/omkardeepak/AI-assistant2'
  },
  {
    id: 6,
    title: '6. Event Management Website',
    description: 'A comprehensive platform enabling event organizers to effortlessly create events, manage ticketing, and handle user registrations, complete with real-time attendee tracking and secure payment processing.',
    tags: [
      { text: 'Next.js', icon: <SiNextdotjs />, color: '#000000' },
      { text: 'TypeScript', icon: <SiTypescript />, color: '#3178C6' },
      { text: 'PostgreSQL', icon: <SiPostgresql />, color: '#4169E1' },
      { text: 'MongoDB', icon: <SiMongodb />, color: '#47A248' },
      { text: 'Tailwind CSS', icon: <SiTailwindcss />, color: '#06B6D4' }
    ],
    repoLink: 'https://github.com/omkardeepak/Event-Nosql'
  }
];

const Projects = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProjects = projectsData.filter(project => 
    project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.tags.some(tag => tag.text.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <section className="projects-page animate-fade-in stagger-1">
      <div className="projects-header">
        <div className="projects-title-col">
          <h1 className="section-title">Projects</h1>
          <p className="projects-subtitle">
            Primarily engineering projects focusing on architecture, identifying bottlenecks, reducing latency, and evaluating system tradeoffs.
          </p>
        </div>
        <div className="projects-search-col">
          <div className="search-bar">
            <FiSearch className="search-icon" />
            <input 
              type="text" 
              placeholder="Search..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="projects-grid">
        {filteredProjects.map((project, index) => (
          <div className="project-card animate-fade-in" style={{ animationDelay: `${0.1 * (index + 1)}s` }} key={project.id}>
            <h2 className="project-title">{project.title}</h2>
            <div className="project-tags">
              {project.tags.map((tag, idx) => (
                <Badge key={idx} icon={tag.icon} text={tag.text} color={tag.color} style={{ fontSize: '0.75rem', padding: '0.25rem 0.6rem' }} />
              ))}
            </div>
            <div className="project-links">
              {project.liveLink && (
                <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="project-link">
                  <FiExternalLink /> Live
                </a>
              )}
              {project.repoLink && (
                <a href={project.repoLink} target="_blank" rel="noopener noreferrer" className="project-link">
                  <FaGithub /> Repo
                </a>
              )}
            </div>
            <p className="project-desc">{project.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
