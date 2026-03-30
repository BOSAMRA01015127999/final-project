import { useContext, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { CartContext } from '../context/CartContext';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function Cart() {
  const { cartItems, removeFromCart, updateQuantity } = useContext(CartContext);
  const navigate = useNavigate();
  const container = useRef(null);

  const total = cartItems.reduce((acc, item) => acc + (parseFloat(item.price) * item.quantity), 0);

  useGSAP(() => {
    if (cartItems.length > 0) {
      const tl = gsap.timeline();
      
      tl.fromTo('.cart-header',
        { y: -30, opacity: 0, filter: 'blur(8px)' },
        { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.6, ease: 'power3.out' }
      );

      tl.fromTo('.cart-count-badge',
        { scale: 0 },
        { scale: 1, duration: 0.5, ease: 'elastic.out(1, 0.5)' },
        '-=0.3'
      );

      // Items slide in from alternating sides
      tl.fromTo('.cart-item',
        (i) => ({ x: i % 2 === 0 ? -60 : 60, opacity: 0 }),
        { x: 0, opacity: 1, duration: 0.6, stagger: 0.12, ease: 'power3.out' },
        '-=0.3'
      );

      // Summary panel springs up
      tl.fromTo('.cart-summary',
        { y: 40, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(1.5)' },
        '-=0.3'
      );

      // Scroll-based: cart items float up as you scroll
      document.querySelectorAll('.cart-item').forEach((item) => {
        gsap.to(item, {
          y: -10,
          scrollTrigger: {
            trigger: item,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5,
          }
        });
      });

      // Summary sticks and scales slightly on scroll
      gsap.to('.cart-summary', {
        y: -15,
        scrollTrigger: {
          trigger: '.cart-summary',
          start: 'top 80%',
          end: 'bottom top',
          scrub: 2,
        }
      });
    } else {
      const tl = gsap.timeline();
      tl.fromTo('.empty-icon',
        { scale: 0, rotation: -90 },
        { scale: 1, rotation: 0, duration: 0.8, ease: 'elastic.out(1, 0.5)' }
      );
      tl.fromTo('.empty-text',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.15, ease: 'power2.out' },
        '-=0.3'
      );
    }
  }, { scope: container, dependencies: [cartItems.length] });

  const handleRemove = (id) => {
    const el = document.querySelector(`[data-cart-id="${id}"]`);
    if (el) {
      gsap.to(el, {
        x: 100, opacity: 0, height: 0, padding: 0, margin: 0,
        duration: 0.4, ease: 'power2.in',
        onComplete: () => removeFromCart(id)
      });
    } else {
      removeFromCart(id);
    }
  };

  const handleQuantityChange = (id, newQty, direction) => {
    const el = document.querySelector(`[data-cart-id="${id}"] .qty-display`);
    if (el) {
      gsap.fromTo(el,
        { scale: 1.3, color: 'var(--accent-color)' },
        { scale: 1, color: 'var(--text-primary)', duration: 0.3, ease: 'power2.out' }
      );
    }
    updateQuantity(id, newQty);
  };

  if (cartItems.length === 0) {
    return (
      <div className="container" ref={container} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <div className="glass-panel text-center" style={{ width: '100%', maxWidth: '500px', padding: '4rem 2.5rem' }}>
          <ShoppingBag size={80} className="empty-icon" style={{ color: 'var(--text-secondary)', margin: '0 auto 2rem', opacity: 0.4 }} />
          <h2 className="empty-text" style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>Your Cart is Empty</h2>
          <p className="empty-text text-secondary" style={{ marginBottom: '2rem', fontSize: '1.1rem' }}>Looks like you haven't added anything yet.</p>
          <Link to="/products" className="btn btn-primary empty-text" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem', borderRadius: '50px' }}>
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container" ref={container} style={{ paddingTop: '1rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
        <h2 className="text-gradient cart-header" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>Shopping Cart</h2>
        <span className="cart-count-badge" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '36px', height: '36px', borderRadius: '50%', background: 'var(--accent-color)', color: 'white', fontWeight: 'bold', fontSize: '1rem' }}>
          {cartItems.length}
        </span>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '3rem', alignItems: 'start' }}>
        {/* Items List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {cartItems.map((item) => (
            <div key={item.id} data-cart-id={item.id} className="cart-item glass-panel" style={{ display: 'flex', alignItems: 'center', padding: '1.5rem', gap: '1.5rem', flexWrap: 'wrap', borderRadius: '16px' }}>
              <div style={{ width: '90px', height: '90px', borderRadius: '12px', overflow: 'hidden', flexShrink: 0, boxShadow: '0 4px 12px rgba(0,0,0,0.3)' }}>
                <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              
              <div style={{ flex: 1, minWidth: '180px' }}>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.25rem' }}>{item.name}</h3>
                <p style={{ color: 'var(--accent-color)', fontWeight: 'bold', fontSize: '1.15rem' }}>
                  ${parseFloat(item.price).toFixed(2)}
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                {/* Quantity Controls */}
                <div style={{ display: 'flex', alignItems: 'center', background: 'rgba(0,0,0,0.2)', borderRadius: '12px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <button
                    onClick={() => handleQuantityChange(item.id, item.quantity - 1, 'down')}
                    style={{ background: 'none', border: 'none', color: 'var(--text-primary)', padding: '0.6rem 0.8rem', cursor: 'pointer', transition: 'color 0.2s' }}
                  >
                    <Minus size={16} />
                  </button>
                  <span className="qty-display" style={{ width: '40px', textAlign: 'center', fontWeight: 'bold', fontSize: '1.1rem' }}>
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => handleQuantityChange(item.id, item.quantity + 1, 'up')}
                    style={{ background: 'none', border: 'none', color: 'var(--text-primary)', padding: '0.6rem 0.8rem', cursor: 'pointer', transition: 'color 0.2s' }}
                  >
                    <Plus size={16} />
                  </button>
                </div>
                
                {/* Subtotal */}
                <span style={{ minWidth: '90px', textAlign: 'right', fontSize: '1.2rem', fontWeight: 'bold' }}>
                  ${(parseFloat(item.price) * item.quantity).toFixed(2)}
                </span>

                {/* Delete with animation */}
                <button
                  onClick={() => handleRemove(item.id)}
                  style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: 'var(--danger-color)', padding: '0.6rem', borderRadius: '10px', cursor: 'pointer', transition: 'all 0.2s' }}
                  onMouseEnter={(e) => gsap.to(e.currentTarget, { scale: 1.15, rotation: 10, duration: 0.2 })}
                  onMouseLeave={(e) => gsap.to(e.currentTarget, { scale: 1, rotation: 0, duration: 0.2 })}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="cart-summary glass-panel" style={{ position: 'sticky', top: '100px', padding: '2.5rem', background: 'linear-gradient(145deg, rgba(139,92,246,0.06) 0%, rgba(59,130,246,0.03) 100%)', borderColor: 'rgba(139,92,246,0.2)', borderRadius: '20px' }}>
          <h3 style={{ fontSize: '1.4rem', marginBottom: '2rem', letterSpacing: '-0.02em' }}>Order Summary</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '1.5rem', marginBottom: '1.5rem' }}>
            <div className="flex justify-between text-secondary">
              <span>Subtotal ({cartItems.reduce((a, i) => a + i.quantity, 0)} items)</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-secondary">
              <span>Shipping</span>
              <span style={{ color: '#10b981' }}>Free</span>
            </div>
          </div>

          <div className="flex justify-between items-center" style={{ fontSize: '1.6rem', fontWeight: 'bold', marginBottom: '2rem' }}>
            <span>Total</span>
            <span className="text-gradient" style={{ fontSize: '2rem' }}>${total.toFixed(2)}</span>
          </div>

          <button
            onClick={() => navigate('/checkout')}
            className="btn btn-primary"
            style={{ width: '100%', padding: '1.2rem', fontSize: '1.15rem', borderRadius: '14px' }}
            onMouseEnter={(e) => gsap.to(e.currentTarget, { scale: 1.03, duration: 0.2 })}
            onMouseLeave={(e) => gsap.to(e.currentTarget, { scale: 1, duration: 0.2 })}
          >
            Checkout <ArrowRight size={22} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
