import { useState, useEffect, useRef } from 'react';
import { Search } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  const container = useRef(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then(res => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Fetch error:', err);
        setError('Failed to load products. Make sure your local backend is running (localhost:5000).');
        setLoading(false);
      });
  }, []);

  useGSAP(() => {
    if (!loading && !error && products.length > 0) {
      const tl = gsap.timeline();
      
      // Page header slides down with blur
      tl.fromTo('.page-header',
        { y: -50, opacity: 0, filter: 'blur(10px)' },
        { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.8, ease: 'power3.out' }
      );

      // Search bar scales in
      tl.fromTo('.search-bar',
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 1, duration: 0.6, ease: 'power3.out' },
        '-=0.3'
      );

      // Product count badge
      tl.fromTo('.product-count',
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5, ease: 'elastic.out(1, 0.5)' },
        '-=0.3'
      );

      // First batch of cards come in with 3D flip stagger
      const allCards = gsap.utils.toArray('.product-card');
      const firstBatch = allCards.slice(0, 3);
      const restCards = allCards.slice(3);

      tl.fromTo(firstBatch,
        { y: 80, opacity: 0, rotateX: -15, scale: 0.9 },
        {
          y: 0, opacity: 1, rotateX: 0, scale: 1,
          duration: 0.7,
          stagger: { each: 0.08 },
          ease: 'power3.out'
        },
        '-=0.2'
      );

      // Remaining cards reveal on scroll with parallax
      restCards.forEach((card, i) => {
        gsap.fromTo(card,
          { y: 100, opacity: 0, scale: 0.85, rotateY: i % 2 === 0 ? -10 : 10 },
          {
            y: 0, opacity: 1, scale: 1, rotateY: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              end: 'top 60%',
              toggleActions: 'play none none none',
            }
          }
        );
      });

      // Parallax float on scroll for all cards
      allCards.forEach((card) => {
        gsap.to(card, {
          y: -15,
          scrollTrigger: {
            trigger: card,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5,
          }
        });
      });
    }
  }, { scope: container, dependencies: [loading, error, products] });

  const filtered = products.filter(p =>
    p.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return (
    <div className="container text-center" style={{ paddingTop: '4rem' }}>
      <div className="glass-panel" style={{ maxWidth: '400px', margin: '0 auto', padding: '3rem' }}>
        <div style={{ width: '50px', height: '50px', border: '3px solid var(--glass-border)', borderTopColor: 'var(--accent-color)', borderRadius: '50%', margin: '0 auto 1.5rem', animation: 'spin 0.8s linear infinite' }}></div>
        <h2 style={{ fontSize: '1.5rem' }}>Loading products...</h2>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    </div>
  );

  if (error) return (
    <div className="container text-center mt-4 glass-panel">
      <h2 style={{color: 'var(--danger-color)'}}>{error}</h2>
    </div>
  );

  return (
    <div className="container" ref={container} style={{ perspective: '1200px' }}>
      {/* Header */}
      <div className="page-header" style={{ margin: '2rem 0 3rem', textAlign: 'center' }}>
        <h2 className="text-gradient" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', marginBottom: '0.5rem' }}>
          Our Collection
        </h2>
        <p className="text-secondary" style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
          Discover our premium, hand-picked collection just for you.
        </p>

        {/* Search Bar */}
        <div className="search-bar" style={{ maxWidth: '500px', margin: '0 auto', position: 'relative', transformOrigin: 'center' }}>
          <Search size={20} style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
          <input
            type="text"
            placeholder="Search products..."
            className="glass-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ paddingLeft: '3.5rem', borderRadius: '50px', padding: '1rem 1.5rem 1rem 3.5rem', fontSize: '1.05rem' }}
          />
        </div>

        <div className="product-count" style={{ display: 'inline-block', marginTop: '1.5rem', padding: '0.4rem 1.2rem', borderRadius: '50px', background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.3)', fontSize: '0.9rem', color: 'var(--accent-hover)' }}>
          {filtered.length} products found
        </div>
      </div>
      
      {/* Products Grid */}
      <div className="product-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2.5rem', paddingBottom: '4rem' }}>
        {filtered.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default Products;
