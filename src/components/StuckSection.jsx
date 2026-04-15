import { motion } from 'framer-motion';
import ScrollReveal from './ScrollReveal';

const marqueeItems = [
  "Personal Branding",
  "LinkedIn Strategy",
  "Psychology-Led Content",
  "Thought Leadership",
  "Founder Brands",
  "Employee Generated Content",
  "Team Visibility",
  "Brand Audits",
  "Ghostwriting",
  "Authority Architecture"
];

export default function StuckSection() {
  return (
    <section id="strategy" className="pt-8 md:pt-12 pb-16 md:pb-32 bg-primary overflow-hidden text-surface">
      <div className="overflow-hidden mb-10 md:mb-16 py-2">
        
        {/* Duration ko 150 kar diya hai ultra-smooth aur slow speed k liye */}
        <motion.div
          className="flex whitespace-nowrap font-oswald italic text-2xl md:text-4xl uppercase tracking-tighter text-secondary-container items-center w-max"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ repeat: Infinity, ease: 'linear', duration: 150 }}
          style={{ willChange: "transform" }}
        >
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <div key={index} className="flex items-center">
              <span className="px-6 md:px-10">{item}</span>
              <span className="text-xl md:text-2xl">•</span>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div>
          <ScrollReveal>
            <h3 className="text-4xl md:text-6xl font-oswald leading-[1.1] mb-8 uppercase">
              PSYCHOLOGY-LED PERSONAL BRANDING & LINKEDIN STRATEGY
            </h3>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <ul className="space-y-6 mb-12">
              <li className="flex items-start gap-4">
                <span className="text-secondary-container text-2xl">◆</span>
                <p className="text-lg md:text-xl opacity-80 leading-relaxed">
                  Building psychology-backed personal brands that position founders and executives as known industry leaders.
                </p>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-secondary-container text-2xl">◆</span>
                <p className="text-lg md:text-xl opacity-80 leading-relaxed">
                  Aligning company brand, founder, and employee voices through strategic Employee Generated Content (EGC).
                </p>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-secondary-container text-2xl">◆</span>
                <p className="text-lg md:text-xl opacity-80 leading-relaxed">
                  Developing scalable visibility systems that attract inbound leads, partnerships, and media opportunities.
                </p>
              </li>
            </ul>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <a href="#services" className="inline-block bg-secondary text-white px-8 md:px-10 py-3 md:py-4 rounded-full text-base md:text-lg font-bold hover:scale-105 transition-transform uppercase">
              View Services
            </a>
          </ScrollReveal>
        </div>
        <ScrollReveal direction="right" distance={40}>
          <div className="relative flex justify-center mt-10 md:mt-0">
            <img 
              alt="Ciara O'Neil - Strategy" 
              className="w-full max-w-md aspect-square object-cover rounded-xl shadow-2xl" 
              src="https://eventsby8.com/wp-content/uploads/2025/06/event-managers-1353x900.jpg" 
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}