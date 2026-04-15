import React from 'react';

// Ab hum sirf text use kar rahe hain
const brands = [
  "Brandfulness",
  "Accenture",
  "BP",
  "University of Birmingham",
  "The University of Law"
];

export default function LogoTicker() {
  return (
    <section className="py-12 md:py-20 bg-[#FDF9F1] overflow-hidden relative w-full">
      <style>
        {`
          @keyframes marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
          .mobile-marquee {
            display: flex;
            width: max-content;
            animation: marquee 25s linear infinite;
          }
          @media (min-width: 768px) {
            .mobile-marquee {
              animation: none !important;
              transform: none !important;
              display: none !important; 
            }
          }
          .smoke-edges {
            -webkit-mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
            mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
          }
        `}
      </style>

      <div className="max-w-screen-3xl mx-auto px-4 md:px-8 mb-12">
        <h2 className="text-center font-oswald text-secondary-container text-xl md:text-3xl tracking-[0.2em] uppercase font-bold">
          Trusted By & Associated With
        </h2>
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 md:px-0">
        <div className="flex overflow-hidden relative w-full smoke-edges py-4 md:justify-center">

          {/* === MOBILE VIEW (Animated Marquee) === */}
          <div className="flex items-center md:hidden mobile-marquee">
            {/* FIRST SET */}
            <div className="flex gap-x-12 items-center px-6 flex-shrink-0">
              {brands.map((brand, index) => (
                <span
                  key={'mobile-original-' + index}
                  className="font-oswald text-2xl text-on-surface-variant tracking-wider uppercase whitespace-nowrap transition-all duration-300 hover:text-secondary cursor-default"
                >
                  {brand}
                </span>
              ))}
            </div>

            {/* DUPLICATE SET */}
            <div className="flex gap-x-12 items-center px-6 flex-shrink-0">
              {brands.map((brand, index) => (
                <span
                  key={'mobile-dup-' + index}
                  className="font-oswald text-2xl text-on-surface-variant tracking-wider uppercase whitespace-nowrap transition-all duration-300 hover:text-secondary cursor-default"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>

          {/* === DESKTOP VIEW (Centered Grid/Flex) === */}
          <div className="hidden md:flex flex-wrap items-center justify-center gap-x-16 gap-y-8 px-8 w-full max-w-6xl mx-auto">
            {brands.map((brand, index) => (
              <span
                key={'desktop-' + index}
                className="font-oswald text-2xl lg:text-3xl text-on-surface-variant tracking-widest uppercase transition-all duration-300 hover:text-secondary hover:scale-105 cursor-default"
              >
                {brand}
              </span>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}