import { useState } from "react";
import ScrollReveal from "./ScrollReveal";

export default function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <section
      id="contact"
      className="py-16 md:py-32 bg-secondary-container relative overflow-hidden"
    >
      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
        {/* Left Column — Contact Content */}
        <div>
          <ScrollReveal>
            <p className="font-script text-2xl md:text-3xl text-secondary-container mb-4">
              Let's Connect
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-oswald text-primary leading-[1.1] uppercase mb-8">
              READY TO <br /> BUILD YOUR AUTHORITY?
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-lg md:text-xl text-primary/80 font-body mb-10 max-w-md leading-relaxed">
              Get in touch to discuss psychology-led personal branding, team
              story strategy, or a tailored content system that makes
              consistency inevitable.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <div className="flex flex-col gap-5">
              <a
                href="mailto:hello@brandfulness.co.uk"
                className="flex items-center gap-4 text-primary font-bold text-sm md:text-base hover:text-secondary transition-colors"
              >
                <span className="material-symbols-outlined text-secondary text-2xl md:text-3xl">
                  mail
                </span>
                hello@brandfulness.co.uk
              </a>
              <div className="flex items-center gap-4 text-primary font-bold text-sm md:text-base">
                <span className="material-symbols-outlined text-secondary text-2xl md:text-3xl">
                  location_on
                </span>
                Greater Portsmouth Area, UK
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Right Column — Contact Form */}
        <ScrollReveal direction="right" distance={40}>
          <div className="bg-surface-container-lowest p-6 md:p-10 lg:p-14 rounded-[2rem] shadow-2xl editorial-shadow">
            {isSuccess ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-secondary shadow-lg">
                  <span className="material-symbols-outlined text-secondary text-3xl md:text-4xl">
                    check_circle
                  </span>
                </div>
                <h3 className="text-2xl md:text-3xl font-oswald text-primary mb-3 uppercase">
                  Message Sent!
                </h3>
                <p className="text-primary/80 font-body text-base md:text-lg leading-relaxed max-w-sm mx-auto">
                  Thank you for reaching out. I've received your message and
                  will respond as soon as possible.
                </p>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="mt-8 text-xs font-oswald font-bold uppercase tracking-widest text-secondary hover:text-primary transition-all border-b border-secondary hover:border-primary pb-1"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form className="flex flex-col gap-8" onSubmit={handleSubmit}>
                <input
                  type="text"
                  placeholder="YOUR NAME"
                  required
                  className="w-full bg-transparent border-0 border-b-2 border-primary/20 focus:border-b-secondary focus:ring-0 outline-none shadow-none py-3 text-primary font-body text-lg font-semibold placeholder:font-oswald placeholder:uppercase placeholder:tracking-widest placeholder:font-normal placeholder:text-primary/40 transition-colors px-0"
                />
                <input
                  type="email"
                  placeholder="YOUR EMAIL ADDRESS"
                  required
                  className="w-full bg-transparent border-0 border-b-2 border-primary/20 focus:border-b-secondary focus:ring-0 outline-none shadow-none py-3 text-primary font-body text-lg font-semibold placeholder:font-oswald placeholder:uppercase placeholder:tracking-widest placeholder:font-normal placeholder:text-primary/40 transition-colors px-0"
                />
                <textarea
                  rows={4}
                  placeholder="YOUR MESSAGE"
                  required
                  className="w-full bg-transparent border-0 border-b-2 border-primary/20 focus:border-b-secondary focus:ring-0 outline-none shadow-none py-3 text-primary font-body text-lg font-semibold placeholder:font-oswald placeholder:uppercase placeholder:tracking-widest placeholder:font-normal placeholder:text-primary/40 transition-colors resize-none px-0"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full bg-secondary text-white px-10 py-5 rounded-full text-xl font-oswald tracking-widest uppercase hover:bg-secondary/90 hover:scale-[1.02] hover:-translate-y-1 transition-all duration-300 editorial-shadow mt-4 flex items-center justify-center${isSubmitting ? " opacity-80 cursor-not-allowed" : ""}`}
                >
                  {isSubmitting ? (
                    <>
                      <span className="material-symbols-outlined animate-spin mr-2">
                        progress_activity
                      </span>
                      Sending...
                    </>
                  ) : (
                    "Send Message"
                  )}
                </button>
              </form>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
