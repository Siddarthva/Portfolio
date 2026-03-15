import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaTimes } from 'react-icons/fa';
import './ProjectDetailsModal.css';

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const modalVariants = {
  hidden: { opacity: 0, scale: 0.92, y: 30 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
  },
  exit: {
    opacity: 0,
    scale: 0.92,
    y: 20,
    transition: { duration: 0.25, ease: [0.4, 0, 1, 1] },
  },
};

const ProjectDetailsModal = ({ project, isOpen, onClose }) => {
  const contentRef = useRef(null);

  // Close on Escape key and handle scroll lock
  useEffect(() => {
    if (!isOpen) return;
    
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    
    window.addEventListener('keydown', handleKey);
    
    // Prevent body scroll and stop Lenis if present
    document.body.style.overflow = 'hidden';
    if (window.__lenis) window.__lenis.stop();
    
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
      if (window.__lenis) window.__lenis.start();
    };
  }, [isOpen, onClose]);

  // Scroll content to top when project changes
  useEffect(() => {
    if (isOpen && contentRef.current) {
      contentRef.current.scrollTop = 0;
    }
  }, [project, isOpen]);

  return (
    <AnimatePresence>
      {isOpen && project && (
        <motion.div
          className="modal-backdrop"
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          onClick={onClose}
        >
          <motion.div
            className="modal-container"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button className="modal-close" onClick={onClose} aria-label="Close modal">
              <FaTimes />
            </button>

            <div className="modal-content" ref={contentRef} data-lenis-prevent>
              {/* Hero image */}
              <div className="modal-hero">
                {project.image ? (
                  <img src={project.image} alt={project.title} className="modal-hero-img" />
                ) : (
                  <div className="modal-hero-placeholder">
                    <span className="modal-hero-icon">{project.title.charAt(0)}</span>
                  </div>
                )}
              </div>

              {/* Header */}
              <div className="modal-header">
                <div className="modal-header-meta">
                  <span className="modal-status font-accent">{project.status}</span>
                  <span className="modal-creator font-accent">{project.creator}</span>
                </div>
                <h2 className="modal-title">{project.title}</h2>
              </div>

              {/* Description */}
              <div className="modal-section">
                <h4 className="modal-section-label font-accent">About</h4>
                <p className="modal-description">{project.longDescription}</p>
              </div>

              {/* Tech stack */}
              <div className="modal-section">
                <h4 className="modal-section-label font-accent">Tech Stack</h4>
                <div className="modal-tags">
                  {project.techStack.map((tech, i) => (
                    <motion.span
                      key={i}
                      className="modal-tag font-accent"
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.15 + i * 0.04, duration: 0.3 }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div className="modal-section">
                <h4 className="modal-section-label font-accent">Key Features</h4>
                <ul className="modal-features">
                  {project.features.map((feat, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + i * 0.06, duration: 0.35 }}
                    >
                      <span className="modal-feat-bullet">▹</span>
                      {feat}
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Links */}
              <div className="modal-actions">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="modal-btn modal-btn-outline"
                >
                  <FaGithub /> View Code
                </a>
                {project.live && project.live !== '#' && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="modal-btn modal-btn-primary"
                  >
                    <FaExternalLinkAlt /> Live Demo
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectDetailsModal;
