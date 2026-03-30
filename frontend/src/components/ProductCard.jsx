import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Eye } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import './ProductCard.css';

function ProductCard({ product }) {
  const cardRef = useRef(null);
  const shineRef = useRef(null);

  useGSAP(() => {
    // No animations on mount, we use interaction-based GSAP to
  }, { scope: cardRef });

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    const shine = shineRef.current;
    if (!card || !shine) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 15;
    const rotateY = (centerX - x) / 15;

    // GSAP handles the interpolation smoothly
    gsap.to(card, {
      rotateX: rotateX,
      rotateY: rotateY,
      scale: 1.05,
      duration: 0.1,
      ease: 'power2.out',
      overwrite: 'auto'
    });

    gsap.to(shine, {
      background: `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.2), transparent 80%)`,
      duration: 0.1,
      overwrite: 'auto'
    });
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    const shine = shineRef.current;
    if (!card || !shine) return;

    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      duration: 0.6,
      ease: 'elastic.out(1, 0.3)',
      overwrite: 'auto'
    });

    gsap.to(shine, {
      background: 'transparent',
      duration: 0.6,
      overwrite: 'auto'
    });
  };

  return (
    <div
      ref={cardRef}
      className="glass-card product-card"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
    >
      {/* Shine overlay */}
      <div 
        ref={shineRef}
        className="card-shine" 
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 5, borderRadius: '16px' }}
      ></div>

      <div className="product-image-container">
        <Link to={`/product/${product.id}`}>
          <img src={product.image} alt={product.name} className="product-image" loading="lazy" />
        </Link>
        <div className="product-overlay">
          <Link to={`/product/${product.id}`} className="btn btn-glass quick-view-btn">
            <Eye size={18} /> Quick View
          </Link>
        </div>
      </div>
      <div className="product-info">
        <Link to={`/product/${product.id}`}>
          <h3 className="product-title">{product.name}</h3>
        </Link>
        <p className="product-price">${parseFloat(product.price).toFixed(2)}</p>
        <Link to={`/product/${product.id}`} className="btn btn-glass w-full text-center mt-2 view-btn" style={{ transformZ: '20px' }}>
          View Details
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;
