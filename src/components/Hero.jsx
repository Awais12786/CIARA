import ScrollReveal from "./ScrollReveal";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative pt-20 md:pt-32 pb-16 lg:pb-24 overflow-hidden bg-surface flex items-center min-h-[85vh]"
    >
      {/* Background text — outside grid so it spans full viewport */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none overflow-hidden w-full max-w-screen-2xl mx-auto px-4 md:px-8 @container">
        <h1 className="absolute -bottom-4 left-4 md:left-8 origin-bottom-left -rotate-[15deg] font-oswald text-[clamp(2.5rem,11cqw,15rem)] text-primary whitespace-nowrap leading-none uppercase">
          CIARA O'NEIL
        </h1>
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10 w-full">
        <div className="lg:col-span-5 z-10 relative order-2 lg:order-1">
          <ScrollReveal delay={0.1}>
            <div className="relative inline-block mb-4">
              <p className="font-script text-xl md:text-3xl text-secondary-container rotate-[-5deg] mb-4">
                Founder of Brandfulness | Psychology-Led Personal Branding 🧠
              </p>
              <svg
                className="absolute -top-6 -left-10 w-24 h-24 text-accent-pink opacity-50"
                viewBox="0 0 100 100"
              >
                <circle
                  cx="50"
                  cy="50"
                  fill="none"
                  r="40"
                  stroke="currentColor"
                  strokeDasharray="5 5"
                  strokeWidth="2"
                ></circle>
              </svg>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.25}>
           <h2 className="text-5xl md:text-7xl font-oswald text-primary leading-tight uppercase mb-8">
  Turn your expertise <br />
  <span className="text-secondary">
    into industry authority
  </span>
</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.35}>
            <p className="text-base md:text-lg text-on-surface-variant max-w-xl leading-relaxed mb-8">
              Build the reputation that earns you a seat at the table. Turning
              founder + team expertise into personal brands that drive
              influence, trust, and opportunities.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.45}>
            <a
              href="#contact"
              className="inline-block bg-secondary text-white px-8 md:px-10 py-3 md:py-4 rounded-full text-base md:text-lg font-bold hover:scale-105 transition-transform editorial-shadow"
            >
              Work With Me
            </a>
          </ScrollReveal>
        </div>

        <div className="lg:col-span-7 z-10 flex justify-center lg:justify-end order-1 lg:order-2">
          <ScrollReveal direction="right" distance={50} delay={0.2}>
            <div className="relative inline-block mt-4 lg:mt-0 w-full max-w-[500px]">
              <img
                alt="Ciara O'Neil - Founder of Brandfulness"
                className="w-full h-auto object-cover rounded-xl grayscale-0 opacity-[0.85] hover:opacity-100 transition-opacity duration-500 aspect-[5/6]"
                src="https://media.licdn.com/dms/image/v2/D4E03AQFBaq7s4xMPPA/profile-displayphoto-scale_400_400/B4EZxnUCY5IYAg-/0/1771259833704?e=1778112000&v=beta&t=fhZ3ijgKpDCzsvMKkBEDSPFkfQYKecmBV799gjc2DpU"
              />

              <div className="absolute -bottom-4 -right-4 md:-bottom-8 md:-right-8 w-32 h-32 md:w-48 md:h-48 bg-secondary-container rounded-full flex items-center justify-center border-4 md:border-8 border-surface shadow-xl group">
                <div className="text-white font-oswald text-sm md:text-2xl text-center leading-tight -rotate-12 z-10 uppercase">
                  PERSONAL <br /> BRANDING
                </div>

                <svg
                  viewBox="0 0 150 150"
                  className="absolute inset-0 w-full h-full pointer-events-none animate-spin-slow"
                >
                  <defs>
                    <path
                      id="circlePathText"
                      d="M 75, 14 A 61, 61 0 1, 1 74.9, 14"
                    />
                  </defs>
                  <text
                    fontSize="11"
                    fill="white"
                    fontFamily="Oswald, sans-serif"
                    letterSpacing="3"
                    opacity="0.9"
                  >
                    <textPath href="#circlePathText" startOffset="0%">
                      PERSONAL BRAND · LINKEDIN · STRATEGY · PSYCHOLOGY ·
                    </textPath>
                  </text>
                </svg>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
