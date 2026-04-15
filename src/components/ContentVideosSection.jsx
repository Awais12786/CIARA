import { motion } from "framer-motion";

const testimonials = [
  {
    initials: "EM",
    name: "Emily Morley",
    role: "Founder & Marketing Partner",
    quote:
      "Ciara provided complete clarity around the direction to take my brand strategy that closely aligned to my core values. I would highly recommend Ciara for supporting with branding and LinkedIn strategic work.",
  },
  {
    initials: "CO",
    name: "Ciara O'Neil",
    role: "The Brandfulness Philosophy",
    quote:
      "There's a big difference between showing up and showing up with direction. Visibility is never about volume. It's about saying the right things, consistently.",
    highlight: true, // This will give the middle card a special premium look
  },
  {
    initials: "EB",
    name: "Ellie B",
    role: "Co-owner, Gather + Grow",
    quote:
      "Ciara’s knowledge and expertise really shine through. She has a unique ability to break complex topics down into clear, easy-to-understand lessons. It’s obvious she genuinely cares.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

export default function ContentVideosSection() {
  return (
    <section className="py-20 md:py-32 bg-[#1A1A1A] relative overflow-hidden text-white">
      {/* Modern Gradient Orbs for Background Depth */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] bg-secondary/20 rounded-full blur-[120px] opacity-60 mix-blend-screen" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] bg-accent-pink/20 rounded-full blur-[100px] opacity-50 mix-blend-screen" />
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 relative z-10">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-16 md:mb-24 text-center flex flex-col items-center"
        >
          <p className="font-script text-3xl md:text-5xl mb-6 text-secondary tracking-wide">
            Client Stories & Philosophy
          </p>
          <h2 className="text-5xl md:text-7xl lg:text-[6rem] font-oswald tracking-tighter leading-none uppercase mb-8 text-transparent bg-clip-text bg-gradient-to-r from-white via-white/90 to-white/50">
            THE REPUTATION ENGINE
          </h2>
          <p className="text-white/60 text-lg md:text-xl max-w-2xl leading-relaxed font-light">
            Reflections from founders and leaders who chose a psychology-led
            personal brand to build trust, authority, and industry influence.
          </p>
        </motion.div>

        {/* 3-Column Glassmorphism Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-10 items-stretch"
        >
          {testimonials.map((item, index) => {
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`group relative flex flex-col p-8 md:p-10 rounded-[2rem] backdrop-blur-xl border transition-all duration-500 hover:-translate-y-3 h-full
                  ${
                    item.highlight
                      ? "bg-white/10 border-secondary/50 shadow-[0_0_40px_rgba(var(--color-secondary),0.15)] hover:shadow-[0_0_60px_rgba(var(--color-secondary),0.25)] md:-translate-y-4"
                      : "bg-white/5 border-white/10 hover:border-white/20 hover:bg-white/[0.07]"
                  }
                `}
              >
                {/* Quote Icon watermark */}
                <span className="material-symbols-outlined absolute top-6 right-6 text-6xl opacity-10 text-white font-serif pointer-events-none transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-12">
                  format_quote
                </span>

                <div className="flex-1 flex flex-col justify-center relative z-10 mb-10">
                  <p className={`text-xl md:text-2xl leading-relaxed italic font-light ${item.highlight ? "text-white" : "text-white/80"}`}>
                    "{item.quote}"
                  </p>
                </div>

                {/* Author Info */}
                <div className="mt-auto pt-6 border-t border-white/10 flex items-center gap-5 relative z-10">
                  <div className={`w-14 h-14 rounded-full flex items-center justify-center font-oswald text-lg tracking-wider
                    ${item.highlight ? "bg-secondary text-white shadow-lg" : "bg-white/10 text-white/70 group-hover:bg-white/20 group-hover:text-white transition-colors"}`}
                  >
                    {item.initials}
                  </div>
                  <div>
                    <h4 className="text-base uppercase tracking-widest font-bold text-white mb-1">
                      {item.name}
                    </h4>
                    <p className="text-xs md:text-sm text-secondary font-medium tracking-wider">
                      {item.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Prominent Brand Link Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-20 md:mt-28 text-center"
        >
          <a
            href="https://brandfulness.co.uk"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center gap-3 bg-secondary text-white px-10 md:px-14 py-4 md:py-5 rounded-full text-lg md:text-xl font-oswald uppercase tracking-widest overflow-hidden transition-all hover:scale-105 shadow-[0_10px_40px_rgba(0,0,0,0.3)] hover:shadow-[0_15px_50px_rgba(var(--color-secondary),0.4)]"
          >
            <span className="relative z-10">Visit Brandfulness</span>
            <span className="material-symbols-outlined relative z-10 transition-transform duration-300 group-hover:translate-x-1">
              arrow_forward
            </span>
            {/* Button Hover Glow */}
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out rounded-full" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}