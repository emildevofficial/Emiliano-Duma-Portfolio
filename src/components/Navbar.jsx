import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../constants';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`premium-navbar ${isScrolled ? 'nav-scrolled' : ''}`}>
      <div className="container nav-content-flex">
        <a href="#home" className="nav-brand-modern">
          <span className="brand-dot"></span>
          <span className="brand-text">{PROFILE.name.split(' ')[0]}<span className="text-gold">.</span></span>
        </a>

        <ul className="nav-links-modern">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a href={link.href} className="nav-link-item-modern">{link.name}</a>
            </li>
          ))}
        </ul>

        <div className="nav-actions-modern">
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="nav-icon-link">
            <Github size={20} />
          </a>
          <button className="mobile-btn" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mobile-nav-panel"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="mobile-nav-link"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
                .premium-navbar {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    z-index: 1000;
                    padding: 2.5rem 0;
                    transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
                }

                .nav-scrolled {
                    padding: 1.25rem 0;
                    background: rgba(5, 5, 5, 0.85);
                    backdrop-filter: blur(20px);
                    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
                }

                .nav-content-flex {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                .nav-brand-modern {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    font-size: 1.5rem;
                    font-weight: 900;
                    letter-spacing: -1px;
                }

                .brand-dot {
                    width: 12px;
                    height: 12px;
                    background: #d4af37;
                    border-radius: 4px;
                    transform: rotate(45deg);
                }

                .text-gold { color: #d4af37; }

                .nav-links-modern {
                    display: flex;
                    gap: 3rem;
                    background: rgba(255, 255, 255, 0.03);
                    padding: 0.75rem 2.5rem;
                    border-radius: 100px;
                    border: 1px solid rgba(255, 255, 255, 0.05);
                }

                @media (max-width: 1024px) {
                    .nav-links-modern { display: none; }
                }

                .nav-link-item-modern {
                    font-size: 0.9rem;
                    font-weight: 700;
                    color: var(--text-muted);
                    text-transform: uppercase;
                    letter-spacing: 1px;
                }

                .nav-link-item-modern:hover {
                    color: #d4af37;
                }

                .nav-actions-modern {
                    display: flex;
                    align-items: center;
                    gap: 1.5rem;
                }

                .nav-icon-link {
                    color: var(--text-muted);
                    transition: 0.3s;
                }

                .nav-icon-link:hover {
                    color: #fff;
                    transform: scale(1.1);
                }

                .mobile-btn {
                    display: none;
                    background: none;
                    border: none;
                    color: white;
                }

                @media (max-width: 1024px) {
                    .mobile-btn { display: block; }
                }

                .mobile-nav-panel {
                    position: fixed;
                    top: 100px;
                    left: 1rem;
                    right: 1rem;
                    background: #0a0a0a;
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    border-radius: 24px;
                    padding: 2rem;
                    display: flex;
                    flex-direction: column;
                    gap: 1rem;
                    z-index: 999;
                }

                .mobile-nav-link {
                    font-size: 1.25rem;
                    font-weight: 800;
                    padding: 1rem;
                    border-radius: 12px;
                }

                .mobile-nav-link:hover {
                    background: rgba(212, 175, 55, 0.1);
                    color: #d4af37;
                }
            `}</style>
    </nav>
  );
};

export default Navbar;
