import { motion, useScroll, useTransform } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowRight, Terminal, Code, Sparkles } from 'lucide-react';
import { PROFILE } from '../constants';

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 100]); // Reduced parallax intensity

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="hero-content">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="hero-text-area"
          >
            <motion.div variants={itemVariants} className="badge-premium">
              <Sparkles size={14} className="icon-gold" />
              <span>Fullstack Developer</span>
            </motion.div>

            <motion.h1 variants={itemVariants} className="hero-name">
              Hi, I'm <br />
              <span className="gradient-text-gold">{PROFILE.name}</span>
            </motion.h1>

            <motion.p variants={itemVariants} className="hero-intro-text">
              {PROFILE.summary}
            </motion.p>

            <motion.div variants={itemVariants} className="hero-btns-wrapper">
              <a href="#projects" className="btn btn-gold">
                <span>Selected Work</span>
                <ArrowRight size={18} />
              </a>
              <a href="#contact" className="btn btn-glass">
                Reach Out
              </a>
            </motion.div>

            <motion.div variants={itemVariants} className="social-links-container">
              {[
                { icon: <Github />, href: PROFILE.github },
                { icon: <Linkedin />, href: PROFILE.linkedin },
                { icon: <Mail />, href: `mailto:${PROFILE.email}` }
              ].map((social, idx) => (
                <motion.a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="social-link-item"
                  whileHover={{ y: -3, scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-visual-area"
            style={{ y: y1 }}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="floating-elements">
              <motion.div
                className="main-code-card"
                animate={{
                  rotateY: [-2, 2, -2],
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="card-header-premium">
                  <div className="window-dots">
                    <span className="d-red"></span>
                    <span className="d-amber"></span>
                    <span className="d-green"></span>
                  </div>
                  <div className="tab-premium active">
                    <Terminal size={12} />
                    <span>profile.php</span>
                  </div>
                </div>
                <div className="card-body-premium">
                  <pre>
                    <code>
                      <span className="c-key">class</span> <span className="c-obj">Developer</span> {'{'}<br />
                      &nbsp;&nbsp;<span className="c-key">public</span> <span className="c-prop">$name</span> = <span className="c-str">'{PROFILE.name.split(' ')[0]}'</span>;<br />
                      &nbsp;&nbsp;<span className="c-key">public</span> <span className="c-prop">$stack</span> = [<span className="c-str">'Laravel'</span>, <span className="c-str">'React'</span>];<br />
                      &nbsp;&nbsp;<span className="c-key">public</span> <span className="c-prop">$focus</span> = <span className="c-str">'Scalability'</span>;<br />
                      {'}'}
                    </code>
                  </pre>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <style jsx>{`
                .hero-section {
                    min-height: 100vh;
                    display: flex;
                    align-items: center;
                    padding: 100px 0 80px;
                    overflow: hidden;
                }

                .hero-content {
                    display: grid;
                    grid-template-columns: 1.1fr 0.9fr;
                    gap: 4rem;
                    align-items: center;
                    position: relative;
                }

                @media (max-width: 1024px) {
                    .hero-content { grid-template-columns: 1fr; text-align: center; }
                    .hero-btns-wrapper, .social-links-container { justify-content: center; }
                    .hero-visual-area { display: none; }
                }

                .badge-premium {
                    display: inline-flex;
                    align-items: center;
                    gap: 0.75rem;
                    padding: 0.4rem 1.1rem;
                    background: rgba(212, 175, 55, 0.08);
                    border: 1px solid rgba(212, 175, 55, 0.15);
                    border-radius: 100px;
                    font-size: 0.8rem;
                    font-weight: 700;
                    color: #d4af37;
                    margin-bottom: 1.5rem;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                }

                .hero-name {
                    font-size: clamp(3.5rem, 8vw, 5.5rem);
                    line-height: 1;
                    font-weight: 900;
                    margin-bottom: 1.5rem;
                    letter-spacing: -3px;
                }

                .hero-intro-text {
                    font-size: 1.15rem;
                    color: var(--text-muted);
                    max-width: 540px;
                    margin-bottom: 3rem;
                    line-height: 1.6;
                }

                .hero-btns-wrapper {
                    display: flex;
                    gap: 1.25rem;
                    margin-bottom: 4rem;
                }

                .btn-gold {
                    background: #d4af37;
                    color: #000;
                    padding: 1rem 2.5rem;
                    border-radius: 100px;
                    font-weight: 800;
                    box-shadow: 0 8px 24px rgba(212, 175, 55, 0.2);
                }

                .btn-glass {
                    border: 1px solid var(--glass-border);
                    background: rgba(255, 255, 255, 0.02);
                    color: #fff;
                    padding: 1rem 2.5rem;
                    border-radius: 100px;
                    font-weight: 700;
                }

                .social-links-container {
                    display: flex;
                    gap: 1.25rem;
                }

                .social-link-item {
                    width: 50px;
                    height: 50px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: var(--glass);
                    border: 1px solid var(--glass-border);
                    border-radius: 15px;
                    color: var(--text-muted);
                }

                .hero-visual-area {
                    perspective: 1000px;
                    will-change: transform;
                }

                .main-code-card {
                    background: #0a0a0a;
                    border: 1px solid var(--glass-border);
                    border-radius: 24px;
                    overflow: hidden;
                    box-shadow: 0 30px 60px rgba(0,0,0,0.5);
                    will-change: transform;
                }

                .card-header-premium {
                    background: rgba(255,255,255,0.02);
                    padding: 0.75rem 1.25rem;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    border-bottom: 1px solid var(--glass-border);
                }

                .window-dots { display: flex; gap: 6px; }
                .window-dots span { width: 8px; height: 8px; border-radius: 50%; }
                .d-red { background: #ff5f56; }
                .d-amber { background: #ffbd2e; }
                .d-green { background: #27c93f; }

                .tab-premium {
                    background: rgba(212, 175, 55, 0.05);
                    padding: 0.3rem 0.8rem;
                    border-radius: 6px;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    color: #d4af37;
                    font-size: 0.7rem;
                    font-weight: 600;
                    font-family: monospace;
                }

                .card-body-premium {
                    padding: 2rem;
                    font-family: 'Fira Code', monospace;
                    font-size: 0.9rem;
                    line-height: 1.6;
                }

                .c-key { color: #f472b6; }
                .c-obj { color: #38bdf8; }
                .c-prop { color: #d4af37; }
                .c-str { color: #4ade80; }
            `}</style>
    </section>
  );
};

export default Hero;
