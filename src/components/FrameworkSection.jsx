import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

const marqueeItems = [
  "WORK EXPERIENCE",
  "WORK EXPERIENCE",
  "WORK EXPERIENCE",
  "WORK EXPERIENCE",
  "WORK EXPERIENCE",
  "WORK EXPERIENCE",
  "WORK EXPERIENCE",
  "WORK EXPERIENCE",
];

export default function FrameworkSection() {
  return (
    // Yahan pt-8 md:pt-12 kar diya gaya hai top padding kam karne k liye
    <section
      id="experience"
      className="pt-8 md:pt-12 pb-16 md:pb-32 bg-surface"
    >
      <div className="py-4 mb-12 md:mb-20 overflow-hidden">
        <motion.div
          className="flex whitespace-nowrap font-oswald text-2xl md:text-4xl uppercase text-primary items-center w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 150 }}
          style={{ willChange: "transform" }}
        >
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <div key={index} className="flex items-center">
              <span className="px-8">{item}</span>
              <span className="text-xl md:text-3xl opacity-50">•</span>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 md:px-8">
        <div className="flex flex-col gap-16 md:gap-24 lg:gap-32 relative">
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-12 relative z-10">
              <div className="w-full lg:w-5/12 group cursor-pointer relative">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] shadow-2xl">
                  <img
                    alt="Brandfulness"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    src="https://media.licdn.com/dms/image/v2/D4E22AQESLDOfPHeIlw/feedshare-shrink_800/B4EZzhBrVVIIAc-/0/1773301839621?e=1778112000&v=beta&t=_i3dECcYMm8_lNNV7O0gkqtw2_aFL6a95F3eDrl9bbA"
                  />
                </div>
                <div className="absolute -right-4 md:-right-6 top-6 md:top-10 w-16 h-16 md:w-20 md:h-20 bg-secondary-container rounded-full flex items-center justify-center border-4 border-surface shadow-lg z-20">
                  <span className="font-oswald text-primary text-2xl md:text-3xl">
                    01
                  </span>
                </div>
              </div>
              <div className="w-full lg:w-5/12 flex flex-col justify-center">
                <span className="text-accent-pink font-bold uppercase tracking-widest mb-4 block text-sm md:text-base">
                  Nov 2024 - Present
                </span>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-oswald text-primary mb-6 leading-tight uppercase">
                  Brandfulness
                </h3>
                <p className="text-primary font-bold mb-2 uppercase tracking-wide text-sm md:text-base">
                  Personal Brand & LinkedIn Strategist / Founder
                </p>
                <p className="text-on-surface-variant text-base md:text-lg leading-relaxed">
                  Greater Portsmouth Area, UK
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="flex flex-col lg:flex-row-reverse items-center justify-between gap-8 md:gap-12 relative z-10">
              <div className="w-full lg:w-5/12 group cursor-pointer relative">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] shadow-2xl">
                  <img
                    alt="The University of Law"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    src="https://media.licdn.com/dms/image/v2/D4E22AQEQdjP_ODvUqw/feedshare-shrink_800/B4EZy30yIcJsAk-/0/1772610596060?e=1778112000&v=beta&t=vjH9soF2EIXs0Dm7AWdIrsRJKQd1HIcO0HmrzVXi7K0"
                  />
                </div>
                <div className="absolute -left-4 md:-left-6 top-6 md:top-10 w-16 h-16 md:w-20 md:h-20 bg-secondary-container rounded-full flex items-center justify-center border-4 border-surface shadow-lg z-20">
                  <span className="font-oswald text-primary text-2xl md:text-3xl">
                    02
                  </span>
                </div>
              </div>
              <div className="w-full lg:w-5/12 flex flex-col justify-center text-left lg:text-right">
                <span className="text-accent-pink font-bold uppercase tracking-widest mb-4 block text-sm md:text-base">
                  2023 - 2024
                </span>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-oswald text-primary mb-6 leading-tight uppercase">
                  The University of Law
                </h3>
                <p className="text-primary font-bold mb-2 uppercase tracking-wide text-sm md:text-base">
                  MSc Psychology (Distinction)
                </p>
                <p className="text-on-surface-variant text-base md:text-lg leading-relaxed mb-4">
                  Dissertation: Personality and Basic Psychological Needs as
                  Predictors of Attitudes Towards AI.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-12 relative z-10">
              <div className="w-full lg:w-5/12 group cursor-pointer relative">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] shadow-2xl">
                  <img
                    alt="University of Birmingham"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    src="https://media.licdn.com/dms/image/v2/D4E22AQGqAb7VH9RT9w/feedshare-shrink_800/B4EZyOnjDVHoAg-/0/1771919258554?e=1778112000&v=beta&t=iDI9zMXmzHXU29LtU-pVYVgzgMSTRCGBZmWTbyUJxKQ"
                  />
                </div>
                <div className="absolute -right-4 md:-right-6 top-6 md:top-10 w-16 h-16 md:w-20 md:h-20 bg-secondary-container rounded-full flex items-center justify-center border-4 border-surface shadow-lg z-20">
                  <span className="font-oswald text-primary text-2xl md:text-3xl">
                    03
                  </span>
                </div>
              </div>
              <div className="w-full lg:w-5/12 flex flex-col justify-center">
                <span className="text-accent-pink font-bold uppercase tracking-widest mb-4 block text-sm md:text-base">
                  2018 - 2022
                </span>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-oswald text-primary mb-6 leading-tight uppercase">
                  University of Birmingham
                </h3>
                <p className="text-primary font-bold mb-2 uppercase tracking-wide text-sm md:text-base">
                  LLB Law with Business Studies
                </p>
                <p className="text-on-surface-variant text-base md:text-lg leading-relaxed mt-4 opacity-80">
                  Focused on legal strategy, business systems, and
                  narrative-driven positioning.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
