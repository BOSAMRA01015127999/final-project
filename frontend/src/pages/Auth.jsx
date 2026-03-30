import { useState, useContext, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn, UserPlus, Eye, EyeOff } from 'lucide-react';
import { CartContext } from '../context/CartContext';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const { setUser } = useContext(CartContext);
  const navigate = useNavigate();
  const container = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline();

    // Background glow pulse in
    tl.fromTo('.auth-glow',
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 0.3, duration: 1, ease: 'power2.out' }
    );

    // Panel drops in with rotation
    tl.fromTo('.auth-panel',
      { y: -60, opacity: 0, rotateX: 15, scale: 0.9 },
      { y: 0, opacity: 1, rotateX: 0, scale: 1, duration: 0.8, ease: 'power3.out' },
      '-=0.5'
    );

    // Title chars stagger
    tl.fromTo('.auth-title',
      { y: 20, opacity: 0, filter: 'blur(6px)' },
      { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.5, ease: 'power2.out' },
      '-=0.3'
    );

    // Form fields cascade
    tl.fromTo('.auth-field',
      { x: -20, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.4, stagger: 0.1, ease: 'power2.out' },
      '-=0.2'
    );

    // Submit button elastic pop
    tl.fromTo('.auth-submit',
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.5, ease: 'elastic.out(1, 0.6)' },
      '-=0.1'
    );

    // Toggle text fade
    tl.fromTo('.auth-toggle',
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' },
      '-=0.2'
    );
  }, { scope: container });

  const handleToggle = () => {
    // Flip animation on mode switch
    gsap.to('.auth-panel', {
      rotateY: 90,
      opacity: 0,
      duration: 0.25,
      ease: 'power2.in',
      onComplete: () => {
        setIsLogin(!isLogin);
        setError(null);
        gsap.fromTo('.auth-panel',
          { rotateY: -90, opacity: 0 },
          { rotateY: 0, opacity: 1, duration: 0.35, ease: 'power2.out' }
        );
      }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const endpoint = isLogin ? '/api/login' : '/api/signup';
    
    try {
      const response = await fetch(`http://localhost:5000${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Authentication failed');
      }

      if (isLogin || data.message === 'User created successfully') {
        const usernameToSet = data.username || username;
        setUser({ id: data.userId, username: usernameToSet });
        
        // Success animation before navigate
        gsap.to('.auth-panel', {
          scale: 0.95,
          opacity: 0,
          y: -20,
          duration: 0.3,
          ease: 'power2.in',
          onComplete: () => navigate('/')
        });
      }

    } catch (err) {
      setError(err.message);
      // Shake animation on error
      gsap.fromTo('.auth-panel',
        { x: 0 },
        { x: [-8, 8, -6, 6, -3, 3, 0], duration: 0.5, ease: 'power2.out' }
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" ref={container} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', perspective: '1200px' }}>
      {/* Background glow */}
      <div className="auth-glow" style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '500px', height: '500px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,0.2), transparent 70%)', filter: 'blur(60px)', pointerEvents: 'none' }}></div>

      <div className="auth-panel glass-panel" style={{ width: '100%', maxWidth: '440px', padding: '3rem 2.5rem', borderRadius: '24px', boxShadow: '0 25px 60px rgba(0,0,0,0.4)', background: 'linear-gradient(145deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.01) 100%)', position: 'relative', overflow: 'hidden', transformStyle: 'preserve-3d' }}>
        
        {/* Decorative corner accent */}
        <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '150px', height: '150px', borderRadius: '50%', background: 'var(--accent-color)', filter: 'blur(80px)', opacity: 0.15 }}></div>

        <h2 className="auth-title text-center text-gradient" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
          {isLogin ? 'Welcome Back' : 'Join Us'}
        </h2>
        <p className="auth-title text-center text-secondary" style={{ marginBottom: '2rem', fontSize: '1rem' }}>
          {isLogin ? 'Sign in to your account' : 'Create your account'}
        </p>

        {error && (
          <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', padding: '0.75rem 1rem', borderRadius: '12px', marginBottom: '1.5rem' }}>
            <p style={{ color: '#fca5a5', margin: 0, fontSize: '0.95rem', textAlign: 'center' }}>{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div className="auth-field">
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontWeight: '500', fontSize: '0.9rem' }}>Username</label>
            <input 
              type="text" 
              className="glass-input" 
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required 
              style={{ padding: '1rem', borderRadius: '14px' }}
              onFocus={(e) => gsap.to(e.target, { borderColor: 'rgba(139,92,246,0.6)', duration: 0.3 })}
              onBlur={(e) => gsap.to(e.target, { borderColor: 'rgba(255,255,255,0.15)', duration: 0.3 })}
            />
          </div>
          <div className="auth-field">
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontWeight: '500', fontSize: '0.9rem' }}>Password</label>
            <div style={{ position: 'relative' }}>
              <input 
                type={showPass ? 'text' : 'password'}
                className="glass-input" 
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
                style={{ padding: '1rem', paddingRight: '3rem', borderRadius: '14px' }}
                onFocus={(e) => gsap.to(e.target, { borderColor: 'rgba(139,92,246,0.6)', duration: 0.3 })}
                onBlur={(e) => gsap.to(e.target, { borderColor: 'rgba(255,255,255,0.15)', duration: 0.3 })}
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
              >
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary auth-submit"
            style={{ width: '100%', marginTop: '0.5rem', padding: '1.1rem', fontSize: '1.1rem', borderRadius: '14px' }}
            disabled={loading}
            onMouseEnter={(e) => gsap.to(e.currentTarget, { scale: 1.03, duration: 0.2 })}
            onMouseLeave={(e) => gsap.to(e.currentTarget, { scale: 1, duration: 0.2 })}
          >
            {loading ? (
              <span style={{ display: 'inline-block', width: '20px', height: '20px', border: '2px solid white', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.6s linear infinite' }}></span>
            ) : isLogin ? (
              <><LogIn size={22} /> Sign In</>
            ) : (
              <><UserPlus size={22} /> Create Account</>
            )}
          </button>
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </form>

        <div className="auth-toggle" style={{ textAlign: 'center', marginTop: '2rem' }}>
          <span className="text-secondary" style={{ fontSize: '1rem' }}>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
          </span>
          <button 
            onClick={handleToggle}
            style={{ background: 'none', border: 'none', cursor: 'pointer', fontWeight: 'bold', fontSize: '1rem', padding: 0 }}
            className="text-gradient"
          >
            {isLogin ? 'Sign up' : 'Sign in'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Auth;
