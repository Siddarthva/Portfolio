import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { FaGraduationCap, FaCalendarAlt, FaBook, FaCertificate, FaLaptopCode } from 'react-icons/fa';
import Reveal from './Reveal';
import './Education.css';

const Education = () => {
  const sectionRef = useRef(null);

  // Scroll-driven timeline progress line
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end 0.7'],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  const smoothHeight = useSpring(lineHeight, { stiffness: 80, damping: 25 });

  return (
    <section id="education" className="education" ref={sectionRef}>
      <div className="container">
        {/* Step-by-step guide preset (placed on top) */}
        <Reveal className="step-guide">
          <div className="steps-row">
            <div className="step">
              <div className="step-icon">1</div>
              <div className="step-body">
                <h5>Overview</h5>
                <p>Quick summary of my academic focus and trajectory.</p>
              </div>
            </div>

            <div className="step">
              <div className="step-icon">2</div>
              <div className="step-body">
                <h5>Core Coursework</h5>
                <p>AI / ML, Data Structures, Algorithms and Systems.</p>
              </div>
            </div>

            <div className="step">
              <div className="step-icon">3</div>
              <div className="step-body">
                <h5>Projects</h5>
                <p>Hands-on apps demonstrating applied learning.</p>
              </div>
            </div>

            <div className="step">
              <div className="step-icon">4</div>
              <div className="step-body">
                <h5>Next Steps</h5>
                <p>What I'm learning next and how to connect.</p>
              </div>
            </div>
          </div>
        </Reveal>
        <Reveal className="edu-header">
          <p className="section-label">04 — Education</p>
          <h2 className="section-heading">Education</h2>
        </Reveal>

        <div className="timeline">
          {/* Animated progress line driven by scroll */}
          <div className="timeline-track">
            <motion.div className="timeline-progress" style={{ height: smoothHeight }} />
          </div>

          <Reveal direction="left" className="timeline-item">
            <div className="timeline-dot"><FaGraduationCap /></div>
            <div className="timeline-card glass-card">
              <div className="edu-top">
                <h3>B.E Computer Science (AI &amp; ML)</h3>
                <span className="edu-badge font-accent">In Progress</span>
              </div>
              <h4 className="edu-institution">Sahyadri College of Engineering and Management</h4>
              <div className="edu-meta font-accent">
                <span><FaCalendarAlt /> 2023 – 2027</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Education;
