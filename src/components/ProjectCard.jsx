import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import './ProjectCard.css';

const ProjectCard = ({ project, index, onClick }) => {
  return (
    <motion.div
      className="pcard"
      onClick={onClick}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {/* Mock browser bar */}
      <div className="pcard-browser-bar">
        <span className="browser-dot" />
        <span className="browser-dot" />
        <span className="browser-dot" />
      </div>

      {/* Image area */}
      <div className="pcard-img-wrap">
        {project.image ? (
          <img src={project.image} alt={project.title} className="pcard-img" />
        ) : (
          <div className="pcard-img-placeholder">
            <span className="pcard-img-icon">{project.title.charAt(0)}</span>
          </div>
        )}
        <div className="pcard-img-overlay">
          <span className="pcard-view-label">View Details</span>
        </div>
      </div>

      {/* Card body */}
      <div className="pcard-body">
        <div className="pcard-meta">
          <span className="pcard-status">{project.status}</span>
        </div>
        <h3 className="pcard-title">{project.title}</h3>
        <p className="pcard-desc">{project.description}</p>

        {/* Tech tags */}
        <div className="pcard-tags">
          {project.techStack.slice(0, 4).map((tech, i) => (
            <span key={i} className="pcard-tag">{tech}</span>
          ))}
          {project.techStack.length > 4 && (
            <span className="pcard-tag pcard-tag-more">
              +{project.techStack.length - 4}
            </span>
          )}
        </div>

        {/* Links */}
        <div className="pcard-links">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="pcard-link"
            onClick={(e) => e.stopPropagation()}
          >
            <FaGithub />
          </a>
          {project.live && project.live !== '#' && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="pcard-link"
              onClick={(e) => e.stopPropagation()}
            >
              <FaExternalLinkAlt />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
