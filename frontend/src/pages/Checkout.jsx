import { useContext, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, CreditCard, Lock, MapPin, Truck } from 'lucide-react';
import { CartContext } from '../context/CartContext';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function Checkout() {
  const { cartItems, clearCart, user } = useContext(CartContext);
  const navigate = useNavigate();
  const [success, setSuccess] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const container = useRef(null);

  const total = cartItems.reduce((acc, item) => acc + (parseFloat(item.price) * item.quantity), 0);

  useGSAP(() => {
    if (success) {
      // Success celebration animation
      const tl = gsap.timeline();
      
      tl.fromTo('.success-circle',
        { scale: 0, rotation: -90 },
        { scale: 1, rotation: 0, duration: 0.8, ease: 'elastic.out(1, 0.5)' }
      );

      tl.fromTo('.success-check',
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(2)' },
        '-=0.3'
      );

      // Confetti-like ring pulse
      tl.fromTo('.success-ring',
        { scale: 0.5, opacity: 1 },
        { scale: 2, opacity: 0, duration: 1, ease: 'power2.out' },
        '-=0.5'
      );

      tl.fromTo('.success-text > *',
        { y: 25, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.15, ease: 'power3.out' },
        '-=0.5'
      );
    } else if (cartItems.length > 0) {
      const tl = gsap.timeline();
      
      // Steps indicator
      tl.fromTo('.step-indicator',
        { y: -20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out' }
      );

      tl.fromTo('.checkout-panel',
        { x: -40, opacity: 0, rotateY: 5 },
        { x: 0, opacity: 1, rotateY: 0, duration: 0.7, ease: 'power3.out' },
        '-=0.3'
      );

      tl.fromTo('.summary-panel',
        { x: 40, opacity: 0, rotateY: -5 },
        { x: 0, opacity: 1, rotateY: 0, duration: 0.7, ease: 'power3.out' },
        '-=0.5'
      );

      // Form fields stagger
      tl.fromTo('.form-field',
        { y: 15, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, stagger: 0.06, ease: 'power2.out' },
        '-=0.4'
      );

      // Scroll-based: panels float with parallax
      gsap.to('.checkout-panel', {
        y: -20,
        scrollTrigger: {
          trigger: '.checkout-panel',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        }
      });

      gsap.to('.summary-panel', {
        y: -15,
        scrollTrigger: {
          trigger: '.summary-panel',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 2,
        }
      });
    }
  }, { scope: container, dependencies: [success] });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Button animation before success
    gsap.to('.pay-btn', {
      scale: 0.95,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      onComplete: () => {
        setSuccess(true);
        clearCart();
        setTimeout(() => navigate('/'), 4000);
      }
    });
  };

  if (success) {
    return (
      <div className="container" ref={container} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '70vh' }}>
        <div className="glass-panel text-center" style={{ maxWidth: '500px', padding: '4rem 3rem', position: 'relative', overflow: 'hidden' }}>
          {/* Animated ring */}
          <div className="success-ring" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '120px', height: '120px', borderRadius: '50%', border: '3px solid #10b981', pointerEvents: 'none' }}></div>
          
          <div className="success-circle" style={{ width: '100px', height: '100px', borderRadius: '50%', background: 'rgba(16,185,129,0.15)', border: '2px solid rgba(16,185,129,0.3)', margin: '0 auto 2rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <CheckCircle size={50} className="success-check" style={{ color: '#10b981' }} />
          </div>
          
          <div className="success-text">
            <h2 style={{ fontSize: '2.5rem', marginBottom: '0.75rem', background: 'linear-gradient(to right, #10b981, #34d399)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Order Confirmed!
            </h2>
            <p className="text-secondary" style={{ fontSize: '1.15rem', lineHeight: 1.6 }}>
              Thank you for your purchase. Redirecting you home...
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="container" ref={container} style={{ perspective: '1200px' }}>
      {/* Steps Indicator */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginBottom: '3rem', alignItems: 'center' }}>
        {[
          { num: 1, icon: MapPin, label: 'Shipping' },
          { num: 2, icon: CreditCard, label: 'Payment' },
          { num: 3, icon: Truck, label: 'Confirm' },
        ].map((step, i) => (
          <div key={i} className="step-indicator" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{
              width: '40px', height: '40px', borderRadius: '50%',
              background: currentStep >= step.num ? 'var(--accent-color)' : 'rgba(255,255,255,0.05)',
              border: `2px solid ${currentStep >= step.num ? 'var(--accent-color)' : 'rgba(255,255,255,0.15)'}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.3s ease', fontSize: '0.9rem', fontWeight: 'bold',
              color: currentStep >= step.num ? 'white' : 'var(--text-secondary)'
            }}>
              {step.num}
            </div>
            <span style={{ fontSize: '0.9rem', color: currentStep >= step.num ? 'var(--text-primary)' : 'var(--text-secondary)', fontWeight: currentStep >= step.num ? '600' : '400' }}>
              {step.label}
            </span>
            {i < 2 && <div style={{ width: '60px', height: '2px', background: currentStep > step.num ? 'var(--accent-color)' : 'rgba(255,255,255,0.1)', margin: '0 0.5rem', transition: 'background 0.3s' }}></div>}
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) minmax(300px, 400px)', gap: '3rem' }}>
        
        {/* Form Panel */}
        <div className="glass-panel checkout-panel" style={{ padding: '2.5rem', borderRadius: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
            <Lock size={20} style={{ color: 'var(--accent-color)' }} />
            <h3 style={{ fontSize: '1.4rem', margin: 0 }}>Secure Checkout</h3>
          </div>
          
          {!user && (
            <div className="form-field glass-panel" style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.25)', padding: '1rem', marginBottom: '1.5rem', borderRadius: '12px' }}>
              <p style={{ margin: 0, fontSize: '0.95rem' }}>Guest checkout. <a href="/auth" style={{ color: '#f59e0b', fontWeight: 'bold', textDecoration: 'underline' }}>Login here</a></p>
            </div>
          )}

          <form id="checkoutForm" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div className="form-field flex gap-4">
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: '500' }}>First Name</label>
                <input type="text" className="glass-input" required style={{ borderRadius: '12px' }} />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: '500' }}>Last Name</label>
                <input type="text" className="glass-input" required style={{ borderRadius: '12px' }} />
              </div>
            </div>
            
            <div className="form-field">
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: '500' }}>Address</label>
              <input type="text" className="glass-input" required style={{ borderRadius: '12px' }} />
            </div>
            
            <div className="form-field flex gap-4">
              <div style={{ flex: 2 }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: '500' }}>City</label>
                <input type="text" className="glass-input" required style={{ borderRadius: '12px' }} />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: '500' }}>ZIP</label>
                <input type="text" className="glass-input" required style={{ borderRadius: '12px' }} />
              </div>
            </div>
            
            <hr className="form-field" style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,0.06)', margin: '0.75rem 0' }} />
            
            <div className="form-field" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
              <CreditCard size={20} style={{ color: 'var(--accent-color)' }} />
              <h3 style={{ fontSize: '1.3rem', margin: 0 }}>Payment</h3>
            </div>

            <div className="form-field">
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: '500' }}>Card Number</label>
              <input type="text" placeholder="0000 0000 0000 0000" className="glass-input" required style={{ fontFamily: 'monospace', fontSize: '1.1rem', letterSpacing: '3px', borderRadius: '12px' }} />
            </div>

            <div className="form-field flex gap-4">
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: '500' }}>Expiry</label>
                <input type="text" placeholder="MM/YY" className="glass-input" required style={{ fontFamily: 'monospace', borderRadius: '12px' }} />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: '500' }}>CVV</label>
                <input type="text" placeholder="•••" className="glass-input" required style={{ fontFamily: 'monospace', borderRadius: '12px' }} />
              </div>
            </div>
          </form>
        </div>

        {/* Summary Panel */}
        <div className="glass-panel summary-panel" style={{ alignSelf: 'start', position: 'sticky', top: '100px', padding: '2.5rem', background: 'linear-gradient(145deg, rgba(139,92,246,0.06) 0%, rgba(59,130,246,0.03) 100%)', borderColor: 'rgba(139,92,246,0.2)', borderRadius: '20px' }}>
          <h3 style={{ fontSize: '1.4rem', marginBottom: '2rem' }}>Order Summary</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '1.5rem', marginBottom: '1.5rem' }}>
            {cartItems.map(item => (
              <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <img src={item.image} alt={item.name} style={{ width: '50px', height: '50px', borderRadius: '10px', objectFit: 'cover' }} />
                <div style={{ flex: 1 }}>
                  <p style={{ margin: 0, fontWeight: '500', fontSize: '0.95rem' }}>{item.name}</p>
                  <p className="text-secondary" style={{ margin: 0, fontSize: '0.85rem' }}>Qty: {item.quantity}</p>
                </div>
                <span style={{ fontWeight: 'bold', color: 'var(--accent-hover)' }}>${(parseFloat(item.price) * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
            <div className="flex justify-between text-secondary" style={{ fontSize: '0.95rem' }}>
              <span>Subtotal</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-secondary" style={{ fontSize: '0.95rem' }}>
              <span>Shipping</span>
              <span style={{ color: '#10b981' }}>Free</span>
            </div>
            <div style={{ height: '1px', background: 'rgba(255,255,255,0.06)' }}></div>
            <div className="flex justify-between items-center" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
              <span>Total</span>
              <span className="text-gradient" style={{ fontSize: '1.8rem' }}>${total.toFixed(2)}</span>
            </div>
          </div>

          <button
            form="checkoutForm"
            type="submit"
            className="btn btn-primary pay-btn"
            style={{ width: '100%', padding: '1.2rem', fontSize: '1.15rem', borderRadius: '14px' }}
            onMouseEnter={(e) => gsap.to(e.currentTarget, { scale: 1.03, duration: 0.2 })}
            onMouseLeave={(e) => gsap.to(e.currentTarget, { scale: 1, duration: 0.2 })}
          >
            <Lock size={18} /> Pay ${total.toFixed(2)}
          </button>
          
          <p className="text-secondary text-center" style={{ fontSize: '0.8rem', marginTop: '1rem' }}>
            🔒 Secured with 256-bit SSL encryption
          </p>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
