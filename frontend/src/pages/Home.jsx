import { useRef, useEffect } from 'react';
import { ArrowRight, ShoppingCart, Star, Zap, Shield, Sparkles, Layers, MousePointer2, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function Home() {
  const container = useRef(null);

  useGSAP(() => {
    // ============ MINIMALIST HERO ENTRANCE ============
    const tl = gsap.timeline();

    tl.fromTo('.hero-title',
      { letterSpacing: '-0.1em', filter: 'blur(20px)', opacity: 0 },
      { letterSpacing: '0.05em', filter: 'blur(0px)', opacity: 1, duration: 1.5, ease: 'expo.out' }
    );

    tl.fromTo('.hero-sub',
      { y: 20, opacity: 0 },
      { y: 0, opacity: 0.7, duration: 1, ease: 'power3.out' },
      '-=1'
    );

    tl.fromTo('.hero-cta',
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.8, ease: 'back.out(1.7)' },
      '-=0.8'
    );

    // ============ NATIVE STICKY OVERLAP ANIMATIONS ============
    const sections = gsap.utils.toArray('.stack-section');
    
    sections.forEach((section, i) => {
      if (i > 0) {
        // As the current section comes in, the previous section fades slightly
        gsap.to(sections[i - 1], {
          scale: 0.9,
          opacity: 0.1, // Reduced opacity for more focus on current section
          filter: "blur(8px)",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "top top",
            scrub: true,
          }
        });
      }
    });

    // ============ VERTICAL CARD STACKING (FOR FEATURES) ============
    const featureCards = gsap.utils.toArray('.feature-stack-card');
    
    featureCards.forEach((card, i) => {
      gsap.fromTo(card,
        { y: 800, opacity: 0, scale: 0.8, rotateX: -20 },
        {
          y: i * 60, // Better staircase offset for clarity
          opacity: 1, scale: 1, rotateX: 0,
          scrollTrigger: {
            trigger: '.features-section',
            start: () => `top+=${i * 400} top`,
            end: () => `top+=${(i + 1) * 400} top`,
            scrub: 1,
            invalidateOnRefresh: true
          }
        }
      );
    });

    // ============ IMMERSIVE STATS POP ============
    gsap.fromTo('.stat-box',
      { scale: 0, opacity: 0, rotationY: 90 },
      {
        scale: 1, opacity: 1, rotationY: 0,
        scrollTrigger: {
          trigger: '.stats-section',
          start: 'top 80%',
          end: 'top 20%',
          scrub: 1
        },
        stagger: 0.2,
        ease: 'power3.out'
      }
    );

    // ============ REFINED MOUSE TRACKING ============
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const xPos = (clientX / window.innerWidth - 0.5) * 2;
      const yPos = (clientY / window.innerHeight - 0.5) * 2;

      gsap.to('.parallax-bg', {
        x: xPos * 40,
        y: yPos * 40,
        duration: 2,
        ease: 'power2.out'
      });

      gsap.to('.hero-card', {
        x: xPos * 20,
        y: yPos * 20,
        rotateX: -yPos * 10,
        rotateY: xPos * 10,
        duration: 1,
        ease: 'power2.out'
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);

  }, { scope: container });

  return (
    <div className="home-root" ref={container} style={{ backgroundColor: '#020617', marginTop: '-100px' }}>
      {/* Dynamic Background */}
      <div className="parallax-bg" style={{ position: 'fixed', inset: 0, zIndex: -1 }}>
        <div style={{ position: 'absolute', top: '10%', left: '10%', width: '40vw', height: '40vw', background: 'var(--accent-color)', opacity: 0.1, filter: 'blur(150px)', borderRadius: '50%' }}></div>
        <div style={{ position: 'absolute', bottom: '15%', right: '10%', width: '35vw', height: '35vw', background: '#2563eb', opacity: 0.1, filter: 'blur(120px)', borderRadius: '50%' }}></div>
      </div>

      {/* Hero Section */}
      <section className="stack-section hero-section" style={{ height: '100vh', position: 'sticky', top: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1, paddingTop: '100px' }}>
        <div className="container text-center">
          <h1 className="hero-title text-gradient" style={{ fontSize: 'clamp(4rem, 15vw, 12rem)', fontWeight: 900, textTransform: 'uppercase', lineHeight: 0.85 }}>
            Future
          </h1>
          <p className="hero-sub" style={{ fontSize: 'clamp(1rem, 3vw, 1.8rem)', fontWeight: 300, letterSpacing: '0.4em', textTransform: 'uppercase', marginBottom: '3rem', marginTop: '1rem' }}>
            Next-Gen Lifestyle
          </p>
          <div className="hero-cta">
            <Link to="/products" className="btn btn-primary" style={{ padding: '1.2rem 3rem', borderRadius: '50px', fontSize: '1.1rem', boxShadow: '0 10px 40px rgba(139,92,246,0.3)' }}>
              Get Started <ArrowRight size={22} />
            </Link>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="hero-card glass-panel" style={{ position: 'absolute', top: '15%', right: '15%', width: '180px', padding: '1.2rem', rotate: '12deg' }}>
          <Sparkles className="text-gradient" size={24} />
          <p style={{ fontSize: '0.75rem', marginTop: '0.5rem', opacity: 0.6 }}>Design System v.4.0</p>
        </div>
      </section>

      {/* Features Section (Card Stacker) */}
      <section className="stack-section features-section" style={{ height: '300vh', position: 'relative', background: '#020617', borderTop: '1px solid rgba(255,255,255,0.08)', zIndex: 2 }}>
        <div className="container" style={{ position: 'sticky', top: '0', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ width: '100%', maxWidth: '900px' }}>
            <div style={{ marginBottom: '3rem' }}>
              <h2 className="text-gradient" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: 900 }}>The Ecosystem</h2>
              <p className="text-secondary" style={{ fontSize: '1.2rem' }}>Experience the ultimate in digital integration.</p>
            </div>
            
            <div className="feature-stack-container" style={{ position: 'relative', height: '400px' }}>
              {[
                { title: 'Neural Engine', desc: 'Real-time optimization powered by advanced AI nodes.', icon: Zap },
                { title: 'Iron Clad', desc: 'Secure encryption that keeps your data private.', icon: Shield },
                { title: 'Multi Stack', desc: 'Highly extensible architecture for complex systems.', icon: Layers },
              ].map((f, i) => (
                <div key={i} className="feature-stack-card glass-panel" style={{ 
                  position: 'absolute', 
                  top: 0, 
                  left: 0, 
                  width: '100%', 
                  padding: '3rem', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '2rem',
                  zIndex: i + 1,
                  boxShadow: `0 ${20 + i * 10}px 50px rgba(0,0,0,0.5)`
                }}>
                  <div className="icon-box" style={{ width: '70px', height: '70px', borderRadius: '15px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <f.icon className="text-gradient" size={32} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.6rem', marginBottom: '0.5rem' }}>{f.title}</h3>
                    <p className="text-secondary" style={{ fontSize: '1.1rem' }}>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stack-section stats-section" style={{ height: '100vh', position: 'sticky', top: 0, background: '#000', display: 'flex', alignItems: 'center', zIndex: 3 }}>
        <div className="container">
          <div className="grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '4rem' }}>
            {[
              { val: '450K+', label: 'Active Devices' },
              { val: '1.2ms', label: 'Processing Time' },
              { val: '24/7', label: 'Support Nodes' },
            ].map((s, i) => (
              <div key={i} className="stat-box glass-panel" style={{ textAlign: 'center', padding: '3rem' }}>
                <h2 style={{ fontSize: '5rem', fontWeight: 900, marginBottom: '0.5rem' }} className="text-gradient">{s.val}</h2>
                <p className="text-secondary" style={{ textTransform: 'uppercase', letterSpacing: '4px', fontSize: '0.9rem' }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="stack-section cta-vision" style={{ height: '100vh', position: 'sticky', top: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', zIndex: 4 }}>
        <div className="container">
          <h2 style={{ fontSize: 'clamp(3rem, 10vw, 6rem)', fontWeight: 900, marginBottom: '2rem' }}>Start Your Future</h2>
          <Link to="/products" className="btn btn-primary" style={{ padding: '1.5rem 5rem', borderRadius: '100px', fontSize: '1.5rem', background: 'white', color: 'black' }}>
            Explore Now
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
