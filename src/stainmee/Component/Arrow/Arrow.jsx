import { useEffect, useRef } from 'react';
import React, { useState } from 'react';
import './Arrow.css'
function Arrow() {
  const [visible, setVisible] = useState(false);
 const lastScrollTop = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;

      if (currentScroll > lastScrollTop.current && currentScroll >150 ) {
    
        setVisible(false);
      } else if (currentScroll < lastScrollTop.current &&currentScroll >150) {
        setVisible(true);
      }

      lastScrollTop.current = currentScroll;
    };

    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


    const scrollToTop = () => {
      //time scroling
  const duration = 1000; // 2 seconds
  const start = window.scrollY;
  const startTime = performance.now();

  const animateScroll = (currentTime) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1); // between 0 and 1

    // Use ease-in-out for smoother effect
    const ease = progress < 0.5
      ? 2 * progress * progress
      : -1 + (4 - 2 * progress) * progress;

    window.scrollTo(0, start * (1 - ease));

    if (elapsed < duration) {
      requestAnimationFrame(animateScroll);
    }
  };

  requestAnimationFrame(animateScroll);
};  
  return (
    <>
      {visible && (
       <button
      onClick={scrollToTop}
      className="BackToTop">↑</button>
      )}  
    </>
  );
}

export default Arrow;
