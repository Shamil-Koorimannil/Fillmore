import React from 'react';
import { MapPin, ExternalLink } from 'lucide-react';
import calicutImg from '../../assets/images/Fillmore Calicut.png';
import thrissurImg from '../../assets/images/Fillmore Thrissur.png';

const Location = () => {
  return (
    <section id="location" className="w-full bg-[#0A235C] text-white py-20 md:py-32 px-4 md:px-8 font-sans relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-white opacity-5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white leading-[1.0] tracking-tighter">
            Find <span className="italic font-light text-brand-yellow">us</span> here
          </h2>
        </div>

        <div className="flex flex-col items-center w-full max-w-5xl mx-auto">
          {/* Header Info */}
          <div className="flex flex-col items-center text-center mb-16">
            <div className="mt-1 bg-brand-yellow p-4 rounded-2xl text-navy shadow-lg rotate-3 mb-6">
              <MapPin size={32} />
            </div>
            <p className="text-white/80 leading-relaxed text-lg md:text-xl max-w-2xl font-medium tracking-wide">
              We have two spots to serve you the best smash burgers in town. <br /> Come find us in Thrissur and Calicut!
            </p>
          </div>

          {/* Locations Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 w-full">

            {/* Thrissur Location */}
            <div className="flex flex-col items-center group">
              <img src={thrissurImg} alt="Fillmore Thrissur" className="w-full h-full object-contain filter drop-shadow-xl" />
              <h3 className="text-3xl md:text-4xl font-serif text-white mb-6 tracking-wide">Thrissur</h3>
              <a href="https://share.google/Rozh3QmWmT8ZGIEej" target="_blank" rel="noopener noreferrer" className="group/btn inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white/30 bg-white/10 text-white rounded-full hover:bg-brand-yellow hover:text-[#0A235C] hover:border-brand-yellow transition-all duration-300 font-bold tracking-widest text-xs uppercase shadow-lg hover:shadow-xl hover:-translate-y-1">
                Get Directions <ExternalLink size={16} className="opacity-70 group-hover/btn:opacity-100" />
              </a>
            </div>

            {/* Calicut Location */}
            <div className="flex flex-col items-center group">
              <img src={calicutImg} alt="Fillmore Calicut" className="w-full h-full object-contain filter drop-shadow-xl" />
              <h3 className="text-3xl md:text-4xl font-serif text-white mb-6 tracking-wide">Calicut</h3>
              <a href="https://share.google/X0RpZ0ZzVRmY8mi34" target="_blank" rel="noopener noreferrer" className="group/btn inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white/30 bg-white/10 text-white rounded-full hover:bg-brand-yellow hover:text-[#0A235C] hover:border-brand-yellow transition-all duration-300 font-bold tracking-widest text-xs uppercase shadow-lg hover:shadow-xl hover:-translate-y-1">
                Get Directions <ExternalLink size={16} className="opacity-70 group-hover/btn:opacity-100" />
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
