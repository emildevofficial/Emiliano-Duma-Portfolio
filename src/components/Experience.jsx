import { motion } from 'framer-motion';
import { PROFILE } from '../constants';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const Experience = () => {
  return (
    <section id="experience" className="experience-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center"
        >
          <h2 className="section-title">Professional <span className="gradient-text-gold">Trajectory</span></h2>
        </motion.div>

        <div className="experience-timeline-modern">
          {PROFILE.experience.map((exp, index) => (
            <motion.div
              key={index}
              className="exp-item-modern"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="exp-left">
                <div className="exp-date-pill">{exp.period}</div>
                <div className="exp-line"></div>
              </div>

              <div className="glass-card exp-content-modern">
                <div className="exp-header-modern">
                  <h3 className="exp-role-modern">{exp.role}</h3>
                  <div className="exp-company-modern">
                    <Briefcase size={16} className="icon-gold" />
                    <span>{exp.company}</span>
                  </div>
                  <div className="exp-meta-modern">
                    <MapPin size={14} /> {PROFILE.location}
                  </div>
                </div>

                <ul className="exp-points-modern">
                  {exp.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style jsx>{`
                .experience-timeline-modern {
                    max-width: 900px;
                    margin: 0 auto;
                    display: flex;
                    flex-direction: column;
                    gap: 4rem;
                }

                .exp-item-modern {
                    display: grid;
                    grid-template-columns: 200px 1fr;
                    gap: 3rem;
                }

                @media (max-width: 768px) {
                    .exp-item-modern { grid-template-columns: 1fr; gap: 1.5rem; }
                    .exp-left { display: none; }
                }

                .exp-left {
                    display: flex;
                    flex-direction: column;
                    align-items: flex-end;
                    padding-top: 2rem;
                }

                .exp-date-pill {
                    background: rgba(212, 175, 55, 0.1);
                    border: 1px solid rgba(212, 175, 55, 0.3);
                    color: #d4af37;
                    padding: 0.6rem 1.2rem;
                    border-radius: 100px;
                    font-size: 0.85rem;
                    font-weight: 800;
                    white-space: nowrap;
                }

                .exp-content-modern {
                    padding: 4rem;
                    border-radius: 40px;
                }

                .exp-header-modern {
                    margin-bottom: 2.5rem;
                }

                .exp-role-modern {
                    font-size: 2.25rem;
                    font-weight: 900;
                    margin-bottom: 0.75rem;
                    letter-spacing: -1.5px;
                }

                .exp-company-modern {
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                    font-size: 1.25rem;
                    font-weight: 700;
                    color: #fff;
                    margin-bottom: 0.5rem;
                }

                .exp-meta-modern {
                    font-size: 0.9rem;
                    color: var(--text-muted);
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                }

                .exp-points-modern {
                    display: flex;
                    flex-direction: column;
                    gap: 1.25rem;
                }

                .exp-points-modern li {
                    color: var(--text-muted);
                    font-size: 1.1rem;
                    padding-left: 2rem;
                    position: relative;
                    line-height: 1.6;
                }

                .exp-points-modern li::before {
                    content: "•";
                    position: absolute;
                    left: 0;
                    color: #d4af37;
                    font-size: 1.5rem;
                    line-height: 1;
                }

                .icon-gold { color: #d4af37; }
            `}</style>
    </section>
  );
};

export default Experience;
