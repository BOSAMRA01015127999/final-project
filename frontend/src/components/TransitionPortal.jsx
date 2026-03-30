import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import './TransitionPortal.css';

function TransitionPortal() {
  const location = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const transitionRef = useRef(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    if (location.pathname !== displayLocation.pathname) {
      handleTransition();
    }
  }, [location, displayLocation]);

  const handleTransition = () => {
    setIsTransitioning(true);
    const tl = gsap.timeline({
      onComplete: () => {
        setIsTransitioning(false);
      }
    });

    // Wipe in
    tl.to('.transition-layer', {
      xPercent: 0,
      duration: 0.6,
      ease: 'power3.inOut',
      stagger: 0.1
    });

    // Middle point: change the actual route content
    tl.add(() => {
      setDisplayLocation(location);
      window.scrollTo(0, 0);
    });

    // Wipe out
    tl.to('.transition-layer', {
      xPercent: 100,
      duration: 0.6,
      ease: 'power3.inOut',
      stagger: 0.1,
      delay: 0.1
    });

    // Reset for next time
    tl.set('.transition-layer', { xPercent: -100 });
  };

  return (
    <>
      <div className="transition-container" ref={transitionRef}>
        <div className="transition-layer layer-1"></div>
        <div className="transition-layer layer-2"></div>
        <div className="transition-layer layer-3">
          <div className="transition-logo">
            <span className="text-gradient">TechStore</span>
          </div>
        </div>
      </div>
    </>
  );
}

export default TransitionPortal;
