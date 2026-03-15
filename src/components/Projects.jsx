import { useState, useCallback } from 'react';
import projectsData from '../data/projects';
import Reveal from './Reveal';
import ProjectCard from './ProjectCard';
import ProjectDetailsModal from './ProjectDetailsModal';
import './Projects.css';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const openModal = useCallback((project) => {
    setSelectedProject(project);
    setModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setModalOpen(false);
  }, []);

  return (
    <section id="projects" className="projects">
      <div className="container">
        <Reveal className="proj-header">
          <p className="section-label">03 — Work</p>
          <h2 className="section-heading">Featured Projects</h2>
          <p className="section-sub">
            A selection of projects I&rsquo;ve built — click any card to explore the details.
          </p>
        </Reveal>

        <div className="proj-grid">
          {projectsData.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onClick={() => openModal(project)}
            />
          ))}
        </div>
      </div>

      <ProjectDetailsModal
        project={selectedProject}
        isOpen={modalOpen}
        onClose={closeModal}
      />
    </section>
  );
};

export default Projects;