import { useRef } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

function Contact() {
  const container = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline();
    tl.fromTo('.contact-title', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, ease: 'expo.out' });
    tl.fromTo('.contact-card', { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5');
    tl.fromTo('.contact-form', { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' }, '-=0.8');
  }, { scope: container });

  return (
    <div className="container page-wrapper" ref={container}>
      <h1 className="contact-title text-gradient text-center mb-4" style={{ fontSize: '4rem', fontWeight: 900 }}>Get In Touch</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', marginTop: '4rem' }}>
        {/* Info Column */}
        <div className="contact-card space-y-4">
          <div className="glass-panel" style={{ padding: '2rem', display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '1.5rem' }}>
            <div style={{ background: 'rgba(139,92,246,0.1)', padding: '1rem', borderRadius: '12px' }}>
              <Mail className="text-gradient" size={24} />
            </div>
            <div>
              <h4 style={{ margin: 0 }}>Email Us</h4>
              <p className="text-secondary" style={{ margin: 0 }}>support@techstore.io</p>
            </div>
          </div>
          <div className="glass-panel" style={{ padding: '2rem', display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '1.5rem' }}>
            <div style={{ background: 'rgba(37,99,235,0.1)', padding: '1rem', borderRadius: '12px' }}>
              <Phone className="text-gradient" size={24} />
            </div>
            <div>
              <h4 style={{ margin: 0 }}>Direct Line</h4>
              <p className="text-secondary" style={{ margin: 0 }}>+1 (234) 567 8900</p>
            </div>
          </div>
        </div>

        {/* Form Column */}
        <div className="contact-form glass-panel" style={{ padding: '3rem' }}>
          <h3 style={{ marginBottom: '2rem' }}>Send a Message</h3>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="mb-2">
              <label className="text-secondary" style={{ fontSize: '0.9rem', marginBottom: '0.5rem', display: 'block' }}>Name</label>
              <input type="text" className="glass-input" placeholder="Your Name" />
            </div>
            <div className="mb-2">
              <label className="text-secondary" style={{ fontSize: '0.9rem', marginBottom: '0.5rem', display: 'block' }}>Email</label>
              <input type="email" className="glass-input" placeholder="Your Email" />
            </div>
            <div className="mb-4">
              <label className="text-secondary" style={{ fontSize: '0.9rem', marginBottom: '0.5rem', display: 'block' }}>Message</label>
              <textarea className="glass-input" rows="4" placeholder="How can we help?"></textarea>
            </div>
            <button className="btn btn-primary w-full" style={{ padding: '1rem' }}>
              Send Message <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
