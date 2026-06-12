import React, { useState, useEffect } from 'react';
import heroVideo from '../../assets/videos/Fillmore hero video.mp4';
import mobileVideo from '../../assets/videos/Fillmore mobile.mp4';

const IntroSplash = ({ onFinish }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [videoSrc, setVideoSrc] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth < 768 ? mobileVideo : heroVideo;
    }
    return heroVideo;
  });

  useEffect(() => {
    const handleResize = () => {
      const isMobile = window.innerWidth < 768;
      setVideoSrc(isMobile ? mobileVideo : heroVideo);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleVideoEnd = () => {
    setIsVisible(false);
    setTimeout(() => {
      onFinish();
    }, 800); // Wait for fade out transition
  };

  return (
    <div 
      className={`fixed inset-0 z-[100] bg-[#002468] flex items-center justify-center transition-opacity duration-700 ease-in-out ${
        isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
    >
      <video
        src={videoSrc}
        autoPlay
        muted
        playsInline
        onEnded={handleVideoEnd}
        className="w-full h-full object-cover"
      />
      
      <button 
        onClick={handleVideoEnd}
        className="absolute bottom-8 right-8 text-white/40 hover:text-white font-sans text-xs tracking-widest uppercase transition-colors z-10"
      >
        Skip
      </button>
    </div>
  );
};

export default IntroSplash;
