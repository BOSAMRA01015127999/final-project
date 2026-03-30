import { useState, useEffect, useContext, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ShoppingCart, ArrowLeft, Star, Check, Package, Truck, Shield } from 'lucide-react';
import { CartContext } from '../context/CartContext';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [added, setAdded] = useState(false);

  const container = useRef(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/products/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Product not found');
        return res.json();
      })
      .then(data => {
        setProduct(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    
    // Confetti-like particle burst
    const btn = document.querySelector('.add-btn');
    if (btn) {
      for (let i = 0; i < 12; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `position:absolute;width:8px;height:8px;border-radius:50%;pointer-events:none;z-index:100;`;
        particle.style.background = ['#8b5cf6', '#ec4899', '#3b82f6', '#10b981', '#f59e0b'][Math.floor(Math.random() * 5)];
        btn.parentElement.style.position = 'relative';
        btn.parentElement.appendChild(particle);
        
        const rect = btn.getBoundingClientRect();
        const parentRect = btn.parentElement.getBoundingClientRect();
        
        gsap.fromTo(particle,
          { 
            x: rect.left - parentRect.left + rect.width / 2,
            y: rect.top - parentRect.top + rect.height / 2,
            scale: 1, opacity: 1
          },
          {
            x: `+=${(Math.random() - 0.5) * 200}`,
            y: `+=${(Math.random() - 0.5) * 200}`,
            scale: 0, opacity: 0,
            duration: 0.8 + Math.random() * 0.4,
            ease: 'power2.out',
            onComplete: () => particle.remove()
          }
        );
      }
    }
    
    // Button morph animation
    gsap.to('.add-btn', {
      scale: 0.9,
      duration: 0.15,
      yoyo: true,
      repeat: 1,
      ease: 'power2.inOut'
    });

    setTimeout(() => setAdded(false), 2000);
  };

  useGSAP(() => {
    if (!loading && !error && product) {
      const tl = gsap.timeline();
      
      // Back button slides in
      tl.fromTo('.back-btn',
        { x: -40, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }
      );

      // Image reveal with clip-path wipe
      tl.fromTo('.detail-image-container',
        { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
        { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 1, ease: 'power3.inOut' },
        '-=0.2'
      );

      // Image inner zoom
      tl.fromTo('.detail-image-container img',
        { scale: 1.3 },
        { scale: 1, duration: 1.2, ease: 'power2.out' },
        '-=1'
      );

      // Info children cascade with different effects
      tl.fromTo('.detail-stars',
        { x: 30, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.4, ease: 'power2.out' },
        '-=0.5'
      );

      tl.fromTo('.detail-name',
        { y: 30, opacity: 0, filter: 'blur(8px)' },
        { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.6, ease: 'power3.out' },
        '-=0.3'
      );

      // Price counter animation
      tl.fromTo('.detail-price',
        { scale: 0.5, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5, ease: 'elastic.out(1, 0.6)' },
        '-=0.2'
      );

      tl.fromTo('.detail-desc',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
        '-=0.2'
      );

      // Trust badges stagger
      tl.fromTo('.trust-badge',
        { y: 15, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, duration: 0.4, stagger: 0.1, ease: 'back.out(1.5)' },
        '-=0.2'
      );

      // Cart dock springs up
      tl.fromTo('.glass-dock',
        { y: 40, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(2)' },
        '-=0.2'
      );

      // Scroll-based: image parallax float
      gsap.to('.detail-image-container', {
        y: -30,
        scrollTrigger: {
          trigger: '.detail-image-container',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        }
      });

      // Scroll-based: dock floats up
      gsap.to('.glass-dock', {
        y: -15,
        scrollTrigger: {
          trigger: '.glass-dock',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 2,
        }
      });

      // Trust badges slight float
      document.querySelectorAll('.trust-badge').forEach((badge, i) => {
        gsap.to(badge, {
          y: -8 - (i * 3),
          scrollTrigger: {
            trigger: badge,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          }
        });
      });
    }
  }, { scope: container, dependencies: [loading, error, product] });

  if (loading) return (
    <div className="container text-center" style={{ paddingTop: '4rem' }}>
      <div className="glass-panel" style={{ maxWidth: '400px', margin: '0 auto', padding: '3rem' }}>
        <div style={{ width: '50px', height: '50px', border: '3px solid var(--glass-border)', borderTopColor: 'var(--accent-color)', borderRadius: '50%', margin: '0 auto 1.5rem', animation: 'spin 0.8s linear infinite' }}></div>
        <h2 style={{ fontSize: '1.5rem' }}>Loading details...</h2>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    </div>
  );

  if (error) return <div className="container text-center mt-4 glass-panel"><h2 style={{color: 'var(--danger-color)'}}>{error}</h2></div>;

  return (
    <div className="container" ref={container}>
      <button onClick={() => navigate('/products')} className="btn btn-glass back-btn" style={{ marginBottom: '2rem', padding: '0.6rem 1.2rem', borderRadius: '50px' }}>
        <ArrowLeft size={18} /> Back to Products
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: '4rem', alignItems: 'start' }}>
        
        {/* Image Side */}
        <div className="detail-image-container glass-card" style={{ padding: '2rem', display: 'flex', justifyContent: 'center', background: 'rgba(255,255,255,0.02)', overflow: 'hidden', borderRadius: '20px' }}>
          <img src={product.image} alt={product.name} style={{ width: '100%', maxWidth: '500px', height: 'auto', display: 'block', borderRadius: '14px' }} />
        </div>

        {/* Info Side */}
        <div>
          <div className="detail-stars flex items-center gap-2 mb-2">
            <div className="flex" style={{ color: '#f59e0b' }}>
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} fill="#f59e0b" stroke="#f59e0b" />
              ))}
            </div>
            <span className="text-secondary" style={{ fontSize: '0.9rem' }}>(128 reviews)</span>
          </div>

          <h2 className="detail-name" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', lineHeight: 1.15, marginBottom: '1rem' }}>{product.name}</h2>
          
          <div className="detail-price" style={{ display: 'inline-block', marginBottom: '2rem', padding: '0.75rem 2rem', borderRadius: '50px', background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.3)' }}>
            <span className="text-gradient" style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>
              ${parseFloat(product.price).toFixed(2)}
            </span>
          </div>
          
          <div className="detail-desc" style={{ marginBottom: '2rem' }}>
            <h4 style={{ color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '3px', fontSize: '0.8rem', marginBottom: '1rem' }}>About this product</h4>
            <p className="text-secondary" style={{ lineHeight: 1.8, fontSize: '1.1rem' }}>{product.description}</p>
          </div>

          {/* Trust Badges */}
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
            {[
              { icon: Truck, label: 'Free Shipping' },
              { icon: Shield, label: 'Warranty' },
              { icon: Package, label: 'Easy Returns' },
            ].map((badge, i) => (
              <div key={i} className="trust-badge" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', borderRadius: '50px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <badge.icon size={16} style={{ color: 'var(--accent-color)' }} />
                {badge.label}
              </div>
            ))}
          </div>

          {/* Cart Action Dock */}
          <div className="glass-panel glass-dock" style={{ padding: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'center', background: 'rgba(139,92,246,0.05)', borderColor: 'rgba(139,92,246,0.25)', borderRadius: '16px' }}>
            <button
              onClick={handleAddToCart}
              className="btn add-btn"
              style={{
                flex: 1,
                padding: '1.1rem',
                fontSize: '1.15rem',
                borderRadius: '12px',
                background: added ? '#10b981' : 'var(--accent-color)',
                color: '#fff',
                boxShadow: added ? '0 4px 15px rgba(16,185,129,0.4)' : '0 4px 15px rgba(139,92,246,0.4)',
                transition: 'background 0.3s ease, box-shadow 0.3s ease'
              }}
            >
              {added ? <><Check size={22} /> Added!</> : <><ShoppingCart size={22} /> Add to Cart</>}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default ProductDetails;
