import React from 'react';

const Footer = () => {
  // Custom Dashed Line Component for reuse
  const CustomDashedLine = () => (
    <div className="w-full h-1 flex items-center"> {/* Height reduced to h-1 */}
      <svg width="100%" height="4" className="overflow-visible">
        <line
          x1="0"
          y1="2"
          x2="100%"
          y2="2"
          stroke="#002468"
          strokeWidth="3"      // Decreased from 6 to 3 for a thinner line
          strokeDasharray="18 12" // Adjusted dash/gap ratio for the thinner width
          strokeLinecap="round"   // Keeps the ends rounded
        />
      </svg>
    </div>
  );


  return (
    <footer className="w-full bg-[#ffffff] text-[#002468] pt-24 pb-12 px-4 md:px-8 relative font-sans">
      <div className="max-w-6xl mx-auto relative border-x-[2px] border-[#002468] flex flex-col items-center min-h-[650px]">

        {/* Zig-Zag Top Border */}
        <div className="absolute top-[-10px] left-[-2px] right-[-2px] h-[14px] overflow-hidden">
          <svg width="100%" height="14" preserveAspectRatio="none" viewBox="0 0 100 24" className="fill-none stroke-[#002468]">
            <path
              d="M0,24 L1,0 L2,24 L3,0 L4,24 L5,0 L6,24 L7,0 L8,24 L9,0 L10,24 L11,0 L12,24 L13,0 L14,24 L15,0 L16,24 L17,0 L18,24 L19,0 L20,24 L21,0 L22,24 L23,0 L24,24 L25,0 L26,24 L27,0 L28,24 L29,0 L30,24 L31,0 L32,24 L33,0 L34,24 L35,0 L36,24 L37,0 L38,24 L39,0 L40,24 L41,0 L42,24 L43,0 L44,24 L45,0 L46,24 L47,0 L48,24 L49,0 L50,24 L51,0 L52,24 L53,0 L54,24 L55,0 L56,24 L57,0 L58,24 L59,0 L60,24 L61,0 L62,24 L63,0 L64,24 L65,0 L66,24 L67,0 L68,24 L69,0 L70,24 L71,0 L72,24 L73,0 L74,24 L75,0 L76,24 L77,0 L78,24 L79,0 L80,24 L81,0 L82,24 L83,0 L84,24 L85,0 L86,24 L87,0 L88,24 L89,0 L90,24 L91,0 L92,24 L93,0 L94,24 L95,0 L96,24 L97,0 L98,24 L99,0 L100,24"
              vectorEffect="non-scaling-stroke"
              strokeWidth="2"
            />
          </svg>
        </div>

        <div className="mt-20 flex flex-col items-center w-full px-4">
          <h3 className="text-4xl md:text-5xl font-serif italic mb-12">visit us again</h3>

          {/* Logo Section with Custom Dashed Lines */}
          <div className="w-full max-w-lg flex flex-col items-center">
            <CustomDashedLine />

            <h1 className="py-8 text-5xl md:text-7xl font-[900] tracking-[-0.05em] flex items-baseline leading-none font-sans">
              Fillmore
              <span className="inline-block w-3 h-3 bg-brand-red ml-2 mb-1"></span>
            </h1>

            <CustomDashedLine />
          </div>

          {/* Navigation */}
          <nav className="flex gap-8 md:gap-10 mt-16 text-xl md:text-2xl ">
            <a href="#menu" className="hover:text-brand-red transition-colors">Menu</a>
            <a href="#works" className="hover:text-brand-red transition-colors">Gallery</a>
            <a href="#contact" className="hover:text-brand-red transition-colors">Contact Us</a>
          </nav>

          {/* Social Icons */}
          <div className="flex gap-5 mt-16">
            {/* <div className="w-16 h-12 bg-[#002468] text-[#f4eedd] flex items-center justify-center rounded-xl font-black text-2xl">Bē</div>
            <div className="w-16 h-12 bg-[#002468] text-[#f4eedd] flex items-center justify-center rounded-xl font-black text-2xl">in</div> */}
            <a
              href="https://www.instagram.com/fillmore_burgers?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
              target="_blank"
              rel="noopener noreferrer"
              className="w-16 h-12 border-[4px] border-[#002468] flex items-center justify-center rounded-xl hover:bg-brand-red hover:border-brand-red hover:text-brand-yellow transition-all duration-300 cursor-pointer"
            >
              <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <line x1="17.5" y1="6.5" x2="17.5" y2="6.5" />
              </svg>
            </a>
          </div>

          {/* Footer Asterisks */}
          <div className="mt-24 text-3xl tracking-[0.3em] ">
            *********** </div>
        </div>

        {/* Zig-Zag Bottom Border */}
        <div className="absolute bottom-[-10px] left-[-2px] right-[-2px] h-[14px] overflow-hidden">
          <svg width="100%" height="14" preserveAspectRatio="none" viewBox="0 0 100 24" className="fill-none stroke-[#002468]">
            <path
              d="M0,0 L1,24 L2,0 L3,24 L4,0 L5,24 L6,0 L7,24 L8,0 L9,24 L10,0 L11,24 L12,0 L13,24 L14,0 L15,24 L16,0 L17,24 L18,0 L19,24 L20,0 L21,24 L22,0 L23,24 L24,0 L25,24 L26,0 L27,24 L28,0 L29,24 L30,0 L31,24 L32,0 L33,24 L34,0 L35,24 L36,0 L37,24 L38,0 L39,24 L40,0 L41,24 L42,0 L43,24 L44,0 L45,24 L46,0 L47,24 L48,0 L49,24 L50,0 L51,24 L52,0 L53,24 L54,0 L55,24 L56,0 L57,24 L58,0 L59,24 L60,0 L61,24 L62,0 L63,24 L64,0 L65,24 L66,0 L67,24 L68,0 L69,24 L70,0 L71,24 L72,0 L73,24 L74,0 L75,24 L76,0 L77,24 L78,0 L79,24 L80,0 L81,24 L82,0 L83,24 L84,0 L85,24 L86,0 L87,24 L88,0 L89,24 L90,0 L91,24 L92,0 L93,24 L94,0 L95,24 L96,0 L97,24 L98,0 L99,24 L100,0"
              vectorEffect="non-scaling-stroke"
              strokeWidth="2"
            />
          </svg>
        </div>

      </div>
    </footer>
  );
};

export default Footer;