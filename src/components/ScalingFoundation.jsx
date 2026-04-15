import { useState, useRef, useEffect } from "react";
import ScrollReveal from "./ScrollReveal";

export default function ScalingFoundation() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-16 md:py-24 bg-[#f8d7da]">
      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
        <ScrollReveal direction="left" distance={40}>
          <div className="relative">
            <img
              alt="Ciara O'Neil - Bio"
              className="w-full aspect-[4/5] object-cover rounded-lg editorial-shadow"
              src="https://media.licdn.com/dms/image/v2/D4E22AQFb2q8nw0qoFw/feedshare-shrink_800/B4EZ1zRWzrIgAo-/0/1775755423303?e=1778112000&v=beta&t=PkBkMBTCgbxx8wJErimX-A5IqAird7TIkimySy9v1R0"
            />
          </div>
        </ScrollReveal>
        <div>
          <ScrollReveal delay={0.15}>
            {/* Shortened Heading with circle applied only to "authority" */}
            <h3 className="text-3xl md:text-5xl font-oswald text-primary leading-tight mb-8 relative z-10">
              Transforming founders and teams into industry
              <span
                ref={sectionRef}
                className="relative inline-block z-0 ml-3"
              >
                authority
                <svg
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] md:w-[125%] h-[150%] md:h-[160%] text-secondary pointer-events-none -z-10"
                  viewBox="0 0 100 50"
                  preserveAspectRatio="none"
                >
                  <ellipse
                    cx="50"
                    cy="25"
                    rx="48"
                    ry="20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    pathLength="100"
                    className="opacity-90"
                    style={{
                      strokeDasharray: 100,
                      strokeDashoffset: isVisible ? 0 : 100,
                      transition: "stroke-dashoffset 1.5s ease-in-out",
                    }}
                  />
                </svg>
              </span>.
            </h3>
            
            {/* Shortened and combined paragraphs */}
            <p className="text-on-surface-variant text-lg md:text-xl leading-relaxed mb-6">
              Hi, I’m Ciara—creator of The Authority Architecture™. I build psychology-backed personal brands that position you as a recognized industry leader.
            </p>
            <p className="text-on-surface-variant text-lg md:text-xl leading-relaxed">
              I help you stop posting in a panic and build a sustainable visibility structure. Recently, I've helped clients grow from zero to 10K+ followers, generating consistent inbound leads and media opportunities.
            </p>
          </ScrollReveal>
          
          <ScrollReveal delay={0.3}>
            <div className="flex flex-col gap-6 mt-8 md:mt-12">
              <div className="flex items-start gap-4 text-primary font-bold text-sm md:text-base uppercase tracking-widest font-oswald">
                <span className="material-symbols-outlined text-secondary shrink-0">
                  school
                </span>
                <div>
                  <p>MSc Psychology (Distinction) — The University of Law</p>
                  <p className="text-xs opacity-60 mt-1 italic">
                    Dissertation: Personality & Psychological Needs in AI Attitudes
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 text-primary font-bold text-sm md:text-base uppercase tracking-widest font-oswald">
                <span className="material-symbols-outlined text-secondary shrink-0">
                  school
                </span>
                <div>
                  <p>
                    LLB Law with Business Studies — University of Birmingham
                  </p>
                  <p className="text-xs opacity-60 mt-1 italic">2018 – 2022</p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mt-4">
                <a
                  href="#services"
                  className="bg-secondary text-white px-8 md:px-10 py-3 md:py-4 rounded-full text-base md:text-lg font-bold hover:scale-105 transition-transform flex items-center gap-2"
                >
                  Explore Services
                  <span className="material-symbols-outlined">
                    arrow_outward
                  </span>
                </a>
                <div className="flex flex-row items-center gap-2 text-secondary-container font-script text-xl md:text-2xl">
                  <span>Greater Portsmouth, UK</span>
                  <span className="material-symbols-outlined">location_on</span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}