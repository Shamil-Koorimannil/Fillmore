import React, { useState, useEffect } from 'react';
import IntroSplash from '../components/sections/IntroSplash';
import Navbar from '../components/layout/Navbar';
import Hero from '../components/sections/Hero';
import Services from '../components/sections/Services';
import Menu from '../components/sections/Menu';
import Works from '../components/sections/Works';
import Manifesto from '../components/sections/Manifesto';
import Contact from '../components/sections/Contact';
import Location from '../components/sections/Location';
import Footer from '../components/layout/Footer';

const Home = () => {
  const [introFinished, setIntroFinished] = useState(false);

  useEffect(() => {
    if (!introFinished) {
      document.body.style.overflow = 'hidden';
      window.scrollTo(0, 0);
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [introFinished]);

  return (
    <>
      {!introFinished && <IntroSplash onFinish={() => setIntroFinished(true)} />}
      
      <div 
        className={`flex min-h-screen w-full flex-col bg-cream text-navy transition-opacity duration-1000 ${
          introFinished ? 'opacity-100' : 'opacity-0 h-screen overflow-hidden'
        }`}
      >
        <Navbar />
        <Hero />
        <Services />
        <Menu />
        <Works />
        <Manifesto />
        <Location />
        <Contact />
        <Footer />
      </div>
    </>
  );
};

export default Home;
