import React, { useState } from 'react';
import heroVideo from '../../assets/videos/Fillmore hero video.mp4';

const IntroSplash = ({ onFinish }) => {
  const [isVisible, setIsVisible] = useState(true);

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
        src={heroVideo}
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
