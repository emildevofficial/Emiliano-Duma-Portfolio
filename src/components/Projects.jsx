import { motion } from 'framer-motion';
import { Github, Code2, ArrowUpRight, ShieldCheck, Globe } from 'lucide-react';
import { PROFILE } from '../constants';

const Projects = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center"
        >
          <h2 className="section-title">
            Selected <span className="gradient-text-gold">Works</span>
          </h2>
        </motion.div>

        <motion.div
          className="projects-grid-modern"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {PROFILE.projects.map((project, index) => (
            <motion.div
              key={index}
              className="glass-card project-card-modern"
              variants={cardVariants}
            >
              <div className="project-media">
                {project.image ? (
                  <img src={project.image} alt={project.title} className="p-img" />
                ) : (
                  <div className="p-placeholder">
                    <Code2 size={60} strokeWidth={1} />
                  </div>
                )}
                <div className="p-overlay"></div>
                <div className="p-tech-tag">{project.tech.split('+')[0]}</div>
              </div>

              <div className="project-info-modern">
                <div className="p-header-flex">
                  <h3 className="p-title-modern">{project.title}</h3>
                  <ShieldCheck size={20} className="text-gold" />
                </div>
                <p className="p-desc-modern">{project.description}</p>

                <div className="p-tech-stack-modern">
                  {project.tech.split('+').map((t, i) => (
                    <span key={i} className="tech-pill-modern">{t.trim()}</span>
                  ))}
                </div>

                <motion.a
                  href={project.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-btn-gold"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Github size={20} />
                  <span>View Source Repository</span>
                  <ArrowUpRight size={16} className="arrow-icon" />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <style jsx>{`
                .projects-section {
                    background: radial-gradient(circle at 100% 0%, rgba(212, 175, 55, 0.03) 0%, transparent 40%);
                }

                .projects-grid-modern {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(420px, 1fr));
                    gap: 3.5rem;
                }

                @media (max-width: 640px) {
                    .projects-grid-modern { grid-template-columns: 1fr; }
                }

                .project-card-modern {
                    padding: 0;
                    border-radius: 40px;
                    display: flex;
                    flex-direction: column;
                    background: rgba(255,255,255,0.01);
                }

                .project-media {
                    position: relative;
                    height: 280px;
                    overflow: hidden;
                    border-radius: 40px 40px 0 0;
                }

                .p-img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    transition: transform 1.2s cubic-bezier(0.16, 1, 0.3, 1);
                }

                .p-placeholder {
                    width: 100%;
                    height: 100%;
                    background: #111;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: rgba(212, 175, 55, 0.2);
                }

                .project-card-modern:hover .p-img {
                    transform: scale(1.1);
                }

                .p-tech-tag {
                    position: absolute;
                    top: 1.5rem;
                    right: 1.5rem;
                    background: rgba(212, 175, 55, 0.1);
                    border: 1px solid rgba(212, 175, 55, 0.3);
                    color: #d4af37;
                    padding: 0.5rem 1rem;
                    border-radius: 12px;
                    font-size: 0.75rem;
                    font-weight: 800;
                    text-transform: uppercase;
                    z-index: 2;
                    backdrop-filter: blur(10px);
                }

                .project-info-modern {
                    padding: 3rem;
                    display: flex;
                    flex-direction: column;
                    flex-grow: 1;
                }

                .p-header-flex {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 1rem;
                }

                .p-title-modern {
                    font-size: 2rem;
                    font-weight: 800;
                    letter-spacing: -1px;
                }

                .text-gold { color: #d4af37; }

                .p-desc-modern {
                    color: var(--text-muted);
                    font-size: 1.1rem;
                    line-height: 1.7;
                    margin-bottom: 2.5rem;
                    flex-grow: 1;
                }

                .p-tech-stack-modern {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 0.75rem;
                    margin-bottom: 3rem;
                }

                .tech-pill-modern {
                    font-size: 0.8rem;
                    font-weight: 700;
                    background: rgba(255,255,255,0.03);
                    padding: 0.5rem 1.2rem;
                    border-radius: 100px;
                    border: 1px solid var(--glass-border);
                }

                .p-btn-gold {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 1rem;
                    padding: 1.2rem;
                    background: #d4af37;
                    color: #000;
                    border-radius: 20px;
                    font-weight: 800;
                    font-size: 1rem;
                    transition: var(--transition-smooth);
                    border: 1px solid #d4af37;
                }

                .p-btn-gold:hover {
                    background: transparent;
                    color: #d4af37;
                }

                .arrow-icon {
                    transition: transform 0.3s ease;
                }

                .p-btn-gold:hover .arrow-icon {
                    transform: translate(3px, -3px);
                }
            `}</style>
    </section>
  );
};

export default Projects;
