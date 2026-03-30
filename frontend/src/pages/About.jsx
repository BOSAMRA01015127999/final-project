import { useRef } from 'react';
import { Sparkles, Users, Globe, Target } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

function About() {
  const container = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline();
    tl.fromTo('.about-title', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, ease: 'expo.out' });
    tl.fromTo('.about-card', { opacity: 0, scale: 0.9, y: 40 }, { opacity: 1, scale: 1, y: 0, stagger: 0.2, duration: 0.8, ease: 'power3.out' }, '-=0.6');
  }, { scope: container });

  return (
    <div className="container page-wrapper" ref={container}>
      <div className="text-center mb-4">
        <h1 className="about-title text-gradient" style={{ fontSize: '4rem', fontWeight: 900 }}>Our Vision</h1>
        <p className="text-secondary" style={{ fontSize: '1.2rem', maxWidth: '700px', margin: '1rem auto' }}>
          Redefining how the world interacts with future technology.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '4rem' }}>
        {[
          { icon: Users, title: 'Expert Team', desc: 'Crafting excellence with global engineers.' },
          { icon: Sparkles, title: 'Premium Design', desc: 'Minimalist glassmorphism aesthetics.' },
          { icon: Target, title: 'Innovation', desc: 'A focus on next-generation hardware.' }
        ].map((item, i) => (
          <div key={i} className="about-card glass-panel" style={{ textAlign: 'center', padding: '3rem' }}>
            <item.icon className="text-gradient" size={40} style={{ marginBottom: '1.5rem' }} />
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{item.title}</h3>
            <p className="text-secondary">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="glass-panel mt-4" style={{ padding: '4rem', textAlign: 'center', background: 'linear-gradient(135deg, rgba(139,92,246,0.1) 0%, rgba(37,99,235,0.1) 100%)' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>The Future is Glass.</h2>
        <p className="text-secondary" style={{ fontSize: '1.1rem', maxWidth: '800px', margin: '0 auto' }}>
          TechStore was founded on the principle that hardware should be as beautiful as the data it processes. 
          Our commitment to minimalist aesthetics and powerful performance drives everything we build.
        </p>
      </div>
    </div>
  );
}

export default About;
