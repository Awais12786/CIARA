export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-transparent backdrop-blur-xl border-b border-surface/20">
      <div className="flex justify-between items-center px-4 md:px-8 py-4 md:py-6 w-full max-w-screen-2xl mx-auto">
        <a
          href="#hero"
          className="text-xl md:text-2xl font-black text-primary hover:text-secondary mb-0 transition-colors uppercase"
        >
          CIARA.O
        </a>
        <div className="hidden md:flex gap-12">
          <a
            href="#experience"
            className="text-sm font-bold uppercase tracking-widest text-primary/70 hover:text-primary transition-colors"
          >
            Experience
          </a>
          <a
            href="#services"
            className="text-sm font-bold uppercase tracking-widest text-primary/70 hover:text-primary transition-colors"
          >
            Services
          </a>
          <a
            href="#contact"
            className="text-sm font-bold uppercase tracking-widest text-primary/70 hover:text-primary transition-colors"
          >
            Contact
          </a>
        </div>
        <a
          href="#contact"
          className="bg-primary text-white px-5 md:px-8 py-2 md:py-3 rounded-full text-[10px] md:text-sm font-bold hover:bg-secondary transition-colors uppercase whitespace-nowrap"
        >
          Work With Me
        </a>
      </div>
    </nav>
  );
}
