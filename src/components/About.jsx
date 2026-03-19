import { motion } from 'framer-motion';
import Reveal from './Reveal';
import './About.css';

const storyBlocks = [
  { label: 'ML Profile', text: 'CS (AI & ML) undergrad with hands-on experience across Classical ML, XGBoost, Ensemble methods, and Deep Learning — currently working with 1D CNNs for signal and time-series data.' },
  { label: 'Problem Solving', text: 'Consistent competitive coder with 200+ LeetCode problems solved. Strongest in Dynamic Programming and Array patterns, actively expanding into Graphs, Tries, and Linked Lists.' },
  { label: 'Mission', text: 'DevOps-aware ML engineer with hands-on experience in Docker, Jenkins, GitHub Actions, AWS, Azure, and modern deployment platforms like Vercel,Render and Netlify' },
];

const blockVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.15, ease: [0.4, 0, 0.2, 1] },
  }),
};

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <Reveal className="about-header">
          <p className="section-label">01 — About</p>
          <h2 className="section-heading">About Me</h2>
        </Reveal>

        <div className="about-blocks">
          {storyBlocks.map((block, i) => (
            <motion.div
              key={i}
              className="about-block"
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              variants={blockVariants}
            >
              <span className="about-block-label font-accent">{block.label}</span>
              <p>{block.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
