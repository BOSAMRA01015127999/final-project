import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

function CustomCursor() {
  const mainCursor = useRef(null);
  const secondaryCursor = useRef(null);
  const labelRef = useRef(null);
  const [labelText, setLabelText] = useState('');

  useEffect(() => {
    const main = mainCursor.current;
    const secondary = secondaryCursor.current;
    const label = labelRef.current;
    if (!main || !secondary) return;

    const mainPos = { x: 0, y: 0 };
    const secondaryPos = { x: 0, y: 0 };
    const mouse = { x: 0, y: 0 };

    const setMainX = gsap.quickSetter(main, 'x', 'px');
    const setMainY = gsap.quickSetter(main, 'y', 'px');
    const setSecondaryX = gsap.quickSetter(secondary, 'x', 'px');
    const setSecondaryY = gsap.quickSetter(secondary, 'y', 'px');

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const render = () => {
      // Main cursor follows instantly
      mainPos.x = mouse.x;
      mainPos.y = mouse.y;
      
      // Secondary cursor follows with delay (interpolation)
      secondaryPos.x += (mouse.x - secondaryPos.x) * 0.15;
      secondaryPos.y += (mouse.y - secondaryPos.y) * 0.15;

      setMainX(mainPos.x);
      setMainY(mainPos.y);
      setSecondaryX(secondaryPos.x);
      setSecondaryY(secondaryPos.y);

      requestAnimationFrame(render);
    };
    render();

    // Hover logic
    const handleMouseEnter = (e) => {
      const el = e.currentTarget;
      const isCard = el.classList.contains('product-card') || el.classList.contains('glass-card');
      const isButton = el.tagName === 'BUTTON' || el.closest('button') || el.classList.contains('btn');

      gsap.to(secondary, {
        width: 80,
        height: 80,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderColor: 'rgba(255, 255, 255, 0.5)',
        duration: 0.3,
        ease: 'power2.out'
      });

      gsap.to(main, {
        scale: 0,
        duration: 0.2
      });

      if (isCard) setLabelText('VIEW');
      else if (isButton) setLabelText('●');
      
      if (label) gsap.to(label, { opacity: 1, scale: 1, duration: 0.3 });
    };

    const handleMouseLeave = () => {
      gsap.to(secondary, {
        width: 40,
        height: 40,
        backgroundColor: 'transparent',
        borderColor: 'rgba(255, 255, 255, 0.3)',
        duration: 0.3,
        ease: 'power2.out'
      });

      gsap.to(main, {
        scale: 1,
        duration: 0.2
      });

      setLabelText('');
      if (label) gsap.to(label, { opacity: 0, scale: 0.5, duration: 0.2 });
    };

    const interactives = document.querySelectorAll('a, button, input, .product-card, .glass-card, .btn');
    interactives.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      interactives.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  return (
    <>
      {/* Main Focus Dot */}
      <div
        ref={mainCursor}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '8px',
          height: '8px',
          backgroundColor: 'var(--accent-color)',
          borderRadius: '50%',
          zIndex: 100001,
          pointerEvents: 'none',
          transform: 'translate(-50%, -50%)',
        }}
      />

      {/* Outer Lens Ring */}
      <div
        ref={secondaryCursor}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '40px',
          height: '40px',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          borderRadius: '50%',
          zIndex: 100000,
          pointerEvents: 'none',
          transform: 'translate(-50%, -50%)',
          mixBlendMode: 'difference',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'width 0.3s, height 0.3s, background-color 0.3s, border-color 0.3s'
        }}
      >
        <span
          ref={labelRef}
          style={{
            opacity: 0,
            color: 'white',
            fontSize: '10px',
            fontWeight: 'bold',
            letterSpacing: '1px',
            transform: 'scale(0.5)',
          }}
        >
          {labelText}
        </span>
      </div>
    </>
  );
}

export default CustomCursor;
