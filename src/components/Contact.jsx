import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Send, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../constants';

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center"
        >
          <h2 className="section-title">Initiate <span className="gradient-text-gold">Collaboration</span></h2>
        </motion.div>

        <div className="contact-grid-modern">
          <motion.div
            className="contact-details-panel"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="panel-title-modern">Direct Links</h3>
            <p className="panel-sub-modern">I'm currently responding to inquiries regarding Fullstack & Backend roles.</p>

            <div className="contact-info-list-modern">
              <a href={`mailto:${PROFILE.email}`} className="contact-card-link-modern glass-card">
                <div className="card-icon-gold"><Mail size={24} /></div>
                <div className="card-label-modern">
                  <span>Primary Email</span>
                  <p>{PROFILE.email}</p>
                </div>
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="contact-card-link-modern glass-card">
                <div className="card-icon-gold"><Linkedin size={24} /></div>
                <div className="card-label-modern">
                  <span>Professional Network</span>
                  <p>LinkedIn Profile</p>
                </div>
              </a>
              <div className="contact-card-link-modern glass-card no-hover">
                <div className="card-icon-gold"><MapPin size={24} /></div>
                <div className="card-label-modern">
                  <span>Current Location</span>
                  <p>{PROFILE.location}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="contact-form-panel glass-card"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form onSubmit={(e) => e.preventDefault()} className="premium-form">
              <div className="form-row-modern">
                <div className="input-group-modern">
                  <label>Full Name</label>
                  <input type="text" placeholder="John Doe" />
                </div>
                <div className="input-group-modern">
                  <label>Email Address</label>
                  <input type="email" placeholder="john@example.com" />
                </div>
              </div>
              <div className="input-group-modern">
                <label>Subject</label>
                <input type="text" placeholder="Project Inquiry" />
              </div>
              <div className="input-group-modern">
                <label>Your Message</label>
                <textarea placeholder="Describe how we can work together..." rows="6"></textarea>
              </div>
              <button type="submit" className="p-btn-gold large">
                <span>Send Transformation Proposal</span>
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      <style jsx>{`
                .contact-section {
                    background: radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.03) 0%, transparent 60%);
                }

                .contact-grid-modern {
                    display: grid;
                    grid-template-columns: 0.8fr 1.2fr;
                    gap: 6rem;
                    align-items: start;
                }

                @media (max-width: 1024px) {
                    .contact-grid-modern {
                        grid-template-columns: 1fr;
                        gap: 4rem;
                    }
                }

                .panel-title-modern {
                    font-size: 2.5rem;
                    font-weight: 900;
                    margin-bottom: 1rem;
                    letter-spacing: -1.5px;
                }

                .panel-sub-modern {
                    color: var(--text-muted);
                    font-size: 1.1rem;
                    margin-bottom: 3.5rem;
                }

                .contact-info-list-modern {
                    display: flex;
                    flex-direction: column;
                    gap: 1.5rem;
                }

                .contact-card-link-modern {
                    display: flex;
                    align-items: center;
                    gap: 2rem;
                    padding: 2.5rem;
                    border-radius: 28px;
                }

                .card-icon-gold {
                    color: #d4af37;
                    background: rgba(212, 175, 55, 0.05);
                    padding: 1rem;
                    border-radius: 16px;
                }

                .card-label-modern span {
                    display: block;
                    font-size: 0.8rem;
                    font-weight: 800;
                    color: var(--text-muted);
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    margin-bottom: 0.5rem;
                }

                .card-label-modern p {
                    font-size: 1.2rem;
                    font-weight: 700;
                    color: #fff;
                }

                .contact-form-panel {
                    padding: 4rem;
                    border-radius: 40px;
                }

                .premium-form {
                    display: flex;
                    flex-direction: column;
                    gap: 2rem;
                }

                .form-row-modern {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 2rem;
                }

                @media (max-width: 640px) {
                    .form-row-modern { grid-template-columns: 1fr; }
                }

                .input-group-modern {
                    display: flex;
                    flex-direction: column;
                    gap: 0.75rem;
                }

                .input-group-modern label {
                    font-size: 0.9rem;
                    font-weight: 800;
                    color: #fff;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                }

                input, textarea {
                    background: rgba(255, 255, 255, 0.03);
                    border: 1px solid var(--glass-border);
                    padding: 1.25rem;
                    border-radius: 16px;
                    color: #fff;
                    font-family: inherit;
                    font-size: 1rem;
                }

                input:focus, textarea:focus {
                    outline: none;
                    border-color: #d4af37;
                    background: rgba(212, 175, 55, 0.02);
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
                    font-size: 1.1rem;
                    transition: var(--transition-smooth);
                    border: 1px solid #d4af37;
                }

                .p-btn-gold:hover {
                    background: transparent;
                    color: #d4af37;
                }
            `}</style>
    </section>
  );
};

export default Contact;
