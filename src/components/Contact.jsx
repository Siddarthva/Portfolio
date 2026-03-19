import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaPaperPlane } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import Reveal, { StaggerContainer, StaggerItem } from './Reveal';
import './Contact.css';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('Message sent successfully!');
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setStatus(''), 3000);
  };

  const socials = [
    { href: 'https://github.com/Siddarthva', icon: <FaGithub />, label: 'GitHub', value: '@Siddarthva' },
    { href: 'https://linkedin.com/in/siddarth-v-acharya-a72247293', icon: <FaLinkedin />, label: 'LinkedIn', value: 'Siddarth V Acharya' },
    { href: 'mailto:siddharthacharyaa@gmail.com', icon: <FaEnvelope />, label: 'Email', value: 'siddharthacharyaa@gmail.com' },
    { href: 'https://leetcode.com/u/sidarthvacharyaa/', icon: <SiLeetcode />, label: 'LeetCode', value: 'sidarthvacharyaa' },
  ];

  return (
    <section id="contact" className="contact">
      <div className="container">
        <Reveal direction="blur" className="contact-header">
          <p className="section-label">06 — Contact</p>
          <h2 className="section-heading">Let's Work Together</h2>
          <p className="section-sub" style={{ margin: '0 auto' }}>
            I'm currently seeking internship opportunities in software engineering and machine learning.
            Feel free to reach out!
          </p>
        </Reveal>

        <div className="contact-grid">
          {/* Social list */}
          <Reveal direction="left" delay={0.1}>
            <StaggerContainer className="contact-links" stagger={0.1}>
              {socials.map(({ href, icon, label, value }) => (
                <StaggerItem key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="contact-card">
                    <div className="contact-icon-wrap">
                      <span className="contact-icon">{icon}</span>
                    </div>
                    <div>
                      <span className="contact-card-label">{label}</span>
                      <span className="contact-card-value">{value}</span>
                    </div>
                  </a>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </Reveal>

          {/* Form */}
          <Reveal direction="right" delay={0.2}>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <label htmlFor="name">Name</label>
                <input type="text" id="name" name="name" value={form.name}
                  onChange={handleChange} required placeholder="Your name" />
              </div>
              <div className="form-row">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" value={form.email}
                  onChange={handleChange} required placeholder="your.email@example.com" />
              </div>
              <div className="form-row">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" value={form.message}
                  onChange={handleChange} required rows="5" placeholder="Your message..." />
              </div>
              <button type="submit" className="form-submit">Send Message <FaPaperPlane /></button>
              {status && (
                <motion.div
                  className="form-status"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {status}
                </motion.div>
              )}
            </form>
          </Reveal>
        </div>
      </div>

      <footer className="footer">
        <p>&copy; 2026 Siddarth V Acharya. All rights reserved.</p>
      </footer>
    </section>
  );
};

export default Contact;
