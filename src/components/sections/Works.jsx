import React from 'react';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import classicBeef from '../../assets/images/Products/Classic Beef Burger.png';
import classicChicken from '../../assets/images/Products/Classic Chicken Burger.png';
import mushroomBeef from '../../assets/images/Products/Mushroom Beef Burger.png';
import nashvilleChicken from '../../assets/images/Products/Nashville Chicken Burger.png';
import oklahomaBeef from '../../assets/images/Products/Oklahoma Beef Burger.png';

const products = [
  {
    id: 1,
    name: "Classic Beef Burger",
    image: classicBeef,
    contents: "Smashed beef patty, American cheese, crisp lettuce, fresh tomato, pickles, and our signature Fillmore sauce on a toasted brioche bun."
  },
  {
    id: 2,
    name: "Classic Chicken Burger",
    image: classicChicken,
    contents: "Crispy fried chicken breast, shredded lettuce, mayo, and pickles on a buttery toasted brioche bun."
  },
  {
    id: 3,
    name: "Mushroom Beef Burger",
    image: mushroomBeef,
    contents: "Smashed beef patty, melted Swiss cheese, savory sautéed mushrooms, caramelized onions, and truffle mayo."
  },
  {
    id: 4,
    name: "Nashville Chicken Burger",
    image: nashvilleChicken,
    contents: "Spicy Nashville hot chicken breast, creamy coleslaw, sweet pickles, and spicy mayo on a toasted brioche bun."
  },
  {
    id: 5,
    name: "Oklahoma Beef Burger",
    image: oklahomaBeef,
    contents: "Smashed beef patty cooked with thinly sliced sweet onions right on the grill, double American cheese, mustard, and pickles."
  }
];

const Works = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 700,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: true,
  };

  return (
    <section id="works" className="w-full bg-cream py-20 px-4 md:px-8 font-sans overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-serif text-navy leading-[1.0] tracking-tighter">
            Our <span className="italic font-light text-brand-red">Products</span>
          </h2>
          <p className="mt-6 text-navy/60 font-medium tracking-wide uppercase text-sm">
            Swipe to explore our menu
          </p>
        </div>

        <div className="works-slider relative">
          <Slider {...settings}>
            {products.map((product) => (
              <div key={product.id} className="outline-none pb-12">
                <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16 group px-4">
                  {/* Left Column: Image and Name */}
                  <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-110"
                    />
                    <h3 className="text-3xl md:text-4xl font-serif text-navy mt-8 tracking-wide font-bold group-hover:text-brand-red transition-colors duration-200">
                      {product.name}
                    </h3>
                  </div>

                  {/* Right Column: Contents */}
                  <div className="w-full md:w-1/2 flex flex-col justify-center text-center md:text-left">
                    <div className="w-12 h-1 bg-brand-yellow mb-6 mx-auto md:mx-0"></div>
                    <h4 className="text-xl font-bold text-navy mb-4 tracking-widest uppercase text-sm opacity-50">
                      Contents
                    </h4>
                    <p className="text-xl md:text-2xl text-navy/80 leading-relaxed font-medium">
                      {product.contents}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
};

export default Works;
