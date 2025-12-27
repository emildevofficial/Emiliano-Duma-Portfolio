import { motion } from 'framer-motion';
import { PROFILE } from '../constants';
import { Database, Layout, Server, Wrench, ShieldCheck, Zap } from 'lucide-react';

const Skills = () => {
    const categories = [
        { title: "Backend Architecture", icon: <Server size={32} />, skills: PROFILE.skills.backend, color: "#d4af37" },
        { title: "Frontend Engineering", icon: <Layout size={32} />, skills: PROFILE.skills.frontend, color: "#fff" },
        { title: "Data Systems", icon: <Database size={32} />, skills: PROFILE.skills.database, color: "#d4af37" },
        { title: "Tooling & DevOps", icon: <Wrench size={32} />, skills: PROFILE.skills.tools, color: "#fff" },
    ];

    return (
        <section id="skills" className="skills-section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="text-center"
                >
                    <h2 className="section-title">Technical <span className="gradient-text-gold">Expertise</span></h2>
                </motion.div>

                <div className="skills-grid-modern">
                    {categories.map((cat, idx) => (
                        <motion.div
                            key={idx}
                            className="skill-card-premium glass-card"
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: idx * 0.15 }}
                        >
                            <div className="skill-card-icon-wrapper" style={{ color: cat.color }}>
                                {cat.icon}
                            </div>
                            <h3 className="skill-cat-title">{cat.title}</h3>

                            <div className="skill-items-list">
                                {cat.skills.map((skill, sIdx) => (
                                    <div key={sIdx} className="skill-item-modern">
                                        <Zap size={14} className="icon-gold" />
                                        <span>{skill}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <style jsx>{`
                .skills-section {
                    background: radial-gradient(circle at 0% 100%, rgba(212, 175, 55, 0.02) 0%, transparent 40%);
                }

                .skills-grid-modern {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                    gap: 3rem;
                }

                .skill-card-premium {
                    padding: 3.5rem;
                    text-align: center;
                    border-radius: 40px;
                }

                .skill-card-icon-wrapper {
                    margin-bottom: 2rem;
                    display: inline-flex;
                    padding: 1.5rem;
                    background: rgba(255, 255, 255, 0.02);
                    border-radius: 24px;
                }

                .skill-cat-title {
                    font-size: 1.75rem;
                    font-weight: 800;
                    margin-bottom: 2.5rem;
                    letter-spacing: -1px;
                }

                .skill-items-list {
                    display: flex;
                    flex-direction: column;
                    gap: 1.25rem;
                }

                .skill-item-modern {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 1rem;
                    font-size: 1.05rem;
                    font-weight: 600;
                    color: var(--text-muted);
                    transition: var(--transition-smooth);
                }

                .skill-card-premium:hover .skill-item-modern {
                    color: #fff;
                }

                .icon-gold { color: #d4af37; }
            `}</style>
        </section>
    );
};

export default Skills;
