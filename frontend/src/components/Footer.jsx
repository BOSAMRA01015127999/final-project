import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Code, Layers, Globe, Send, Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Footer.css';

gsap.registerPlugin(ScrollTrigger);

function Footer() {
  const footerRef = useRef(null);

  useGSAP(() => {
    // Huge text parallax
    gsap.fromTo('.footer-mega-text', 
      { xPercent: -20, opacity: 0 },
      {
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top bottom',
          end: 'bottom bottom',
          scrub: 1,
        },
        xPercent: 0, opacity: 0.1
      }
    );

    // Grid reveal
    gsap.fromTo('.footer-content-main > *',
      { y: 30, opacity: 0 },
      {
        scrollTrigger: {
          trigger: '.footer-content-main',
          start: 'top 90%',
        },
        y: 0, opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out'
      }
    );
  }, { scope: footerRef });

  return (
    <footer className="mega-footer" ref={footerRef}>
      <div className="footer-bg-text-wrapper">
        <h1 className="footer-mega-text">TECHSTORE</h1>
      </div>

      <div className="container footer-content-main">
        <div className="footer-top-row flex justify-between items-start flex-wrap gap-8">
          <div className="footer-brand-section">
            <h2 className="text-gradient">TechStore</h2>
            <p className="text-secondary mt-2" style={{ maxWidth: '300px' }}>
              Defining the future of digital interaction through premium hardware and minimal design.
            </p>
            <div className="social-links-minimal mt-4 flex gap-4">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-link-item" title="GitHub">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link-item" title="LinkedIn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
              <a href="#" className="social-link-item" title="Website">
                <Globe size={20} />
              </a>
            </div>
          </div>

          <div className="footer-links-grid">
            <div className="link-group">
              <h4>Navigation</h4>
              <ul>
                <li><Link to="/">Home <ArrowUpRight size={14} /></Link></li>
                <li><Link to="/products">Shop <ArrowUpRight size={14} /></Link></li>
                <li><Link to="/cart">Cart <ArrowUpRight size={14} /></Link></li>
              </ul>
            </div>
            <div className="link-group">
              <h4>Legal</h4>
              <ul>
                <li><a href="#">Privacy <ArrowUpRight size={14} /></a></li>
                <li><a href="#">Terms <ArrowUpRight size={14} /></a></li>
              </ul>
            </div>
            <div className="link-group">
              <h4>Contact</h4>
              <ul>
                <li><span>support@techstore.io</span></li>
                <li><span>+1 (234) 567 8900</span></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom-bar flex justify-between items-center mt-4">
          <p className="text-secondary" style={{ fontSize: '0.8rem' }}>© 2026 TechStore Systems. Built for Excellence.</p>
          <div className="back-to-top" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} style={{ cursor: 'pointer', fontSize: '0.8rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            BACK TO TOP <ArrowUpRight size={14} />
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
