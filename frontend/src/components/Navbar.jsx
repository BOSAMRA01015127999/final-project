import { useContext, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, LogOut, Hexagon } from 'lucide-react';
import { CartContext } from '../context/CartContext';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import './Navbar.css';

function Navbar() {
  const { cartItems, user, logout } = useContext(CartContext);
  const navigate = useNavigate();
  const location = useLocation();
  const navRef = useRef(null);
  
  const handleLogout = () => {
    // Spin out animation
    gsap.to('.nav-user-section', {
      scale: 0, opacity: 0, rotation: -90,
      duration: 0.3, ease: 'power2.in',
      onComplete: () => {
        logout();
        navigate('/');
      }
    });
  };

  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  useGSAP(() => {
    const tl = gsap.timeline();

    // Navbar glass panel materializes
    tl.fromTo(navRef.current,
      { yPercent: -100, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
    );

    // Logo icon spins in
    tl.fromTo('.logo-icon',
      { rotation: -360, scale: 0, opacity: 0 },
      { rotation: 0, scale: 1, opacity: 1, duration: 0.8, ease: 'elastic.out(1, 0.5)' },
      '-=0.4'
    );

    // Logo text slides from left
    tl.fromTo('.logo-text',
      { x: -20, opacity: 0, filter: 'blur(4px)' },
      { x: 0, opacity: 1, filter: 'blur(0px)', duration: 0.5, ease: 'power2.out' },
      '-=0.5'
    );

    // Nav links pop in one by one
    tl.fromTo('.nav-links > *',
      { y: -15, opacity: 0, scale: 0.9 },
      { y: 0, opacity: 1, scale: 1, duration: 0.35, stagger: 0.08, ease: 'back.out(1.5)' },
      '-=0.3'
    );
  }, { scope: navRef });

  return (
    <nav className="glass-navbar" ref={navRef}>
      <div className="container nav-container">
        <Link to="/" className="nav-logo flex items-center gap-2"
          onMouseEnter={(e) => {
            gsap.to(e.currentTarget.querySelector('.logo-icon'), { rotation: 360, duration: 0.6, ease: 'power2.out' });
          }}
          onMouseLeave={(e) => {
            gsap.to(e.currentTarget.querySelector('.logo-icon'), { rotation: 0, duration: 0.4, ease: 'power2.out' });
          }}
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            gsap.to(e.currentTarget, {
              x: x * 0.3,
              y: y * 0.3,
              duration: 0.4,
              ease: 'power2.out'
            });
          }}
        >
          <Hexagon className="logo-icon" size={28} />
          <span className="logo-text text-gradient" style={{ fontWeight: 'bold', letterSpacing: '1px', fontSize: '1.4rem' }}>TechStore</span>
        </Link>
        
        <div className="nav-links" style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          {['Home', 'Products'].map((name) => {
            const path = name === 'Home' ? '/' : `/${name.toLowerCase()}`;
            return (
              <Link 
                key={name}
                to={path} 
                className={`nav-link ${location.pathname === path ? 'nav-link-active' : ''}`}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = e.clientX - rect.left - rect.width / 2;
                  const y = e.clientY - rect.top - rect.height / 2;
                  gsap.to(e.currentTarget, {
                    x: x * 0.5,
                    y: y * 0.5,
                    duration: 0.4,
                    ease: 'power2.out'
                  });
                }}
                onMouseLeave={(e) => {
                  gsap.to(e.currentTarget, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
                }}
              >
                {name}
              </Link>
            );
          })}
          
          {user ? (
            <div className="nav-user-section flex items-center gap-4">
              <span className="nav-greeting" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                Hi, <span className="text-gradient" style={{ fontWeight: '600' }}>{user.username}</span>
              </span>
              <button
                onClick={handleLogout}
                className="nav-logout-btn"
                style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#f87171', padding: '0.4rem', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                onMouseEnter={(e) => gsap.to(e.currentTarget, { scale: 1.1, rotation: 10, duration: 0.2 })}
                onMouseLeave={(e) => gsap.to(e.currentTarget, { scale: 1, rotation: 0, duration: 0.2 })}
              >
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <Link to="/auth" className="nav-link nav-login-link">
              <span className="text-gradient" style={{ fontWeight: '600' }}>Login</span>
            </Link>
          )}

          <Link
            to="/cart"
            className="cart-link"
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1.2rem', borderRadius: '50px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', transition: 'all 0.3s ease' }}
            onMouseEnter={(e) => gsap.to(e.currentTarget, { scale: 1.05, borderColor: 'rgba(139,92,246,0.4)', duration: 0.2 })}
            onMouseLeave={(e) => gsap.to(e.currentTarget, { scale: 1, borderColor: 'rgba(255,255,255,0.1)', duration: 0.2 })}
          >
            <ShoppingCart size={20} style={{ color: 'var(--text-primary)' }} />
            {totalItems > 0 && (
              <span style={{
                background: 'var(--accent-color)',
                color: 'white',
                borderRadius: '50%',
                minWidth: '22px',
                height: '22px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.8rem',
                fontWeight: 'bold',
                animation: 'pulse-glow 2s infinite'
              }}>
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
