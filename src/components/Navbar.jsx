import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';
import { Button } from './Button';
import { Logo } from './Logo';

const navLinks = [
  { name: 'Home', href: '#hero' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Section intersection detection
      const sections = navLinks.map(link => link.href.substring(1));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleRef = useRef(null);
  const closeMobileMenu = () => setMobileMenuOpen(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      setMobileMenuOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-3 sm:px-5 pt-3">
      <motion.div aria-hidden="true" style={{ scaleX: progress }} className="fixed top-0 inset-x-0 h-0.5 origin-left bg-gradient-to-r from-blue-500 via-indigo-500 to-emerald-400" />

      <div className={`mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl border border-white/10 pl-2.5 pr-2.5 py-2 text-white backdrop-blur-xl transition-[background-color,box-shadow] duration-300 ${
        scrolled ? 'bg-[#0b1020]/90 shadow-xl shadow-slate-900/25' : 'bg-white/5'
      }`}>
        <a href="#hero" className="flex items-center gap-2.5 group rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400">
          <Logo className="w-10 h-10 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105" />
          <span className="font-bold text-base tracking-tight whitespace-nowrap">Taha Shaikh</span>
        </a>

        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.name}
                href={link.href}
                className={`relative px-3.5 py-2 text-sm font-medium rounded-full transition-colors duration-200 ${isActive ? 'text-white' : 'text-slate-400 hover:text-white'}`}
              >
                {isActive && (
                  <motion.span layoutId="activeTab" className="absolute inset-0 rounded-full bg-white/12" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
                )}
                <span className="relative z-10">{link.name}</span>
              </a>
            );
          })}
        </nav>

        <div className="hidden lg:flex">
          <Button href="/Taha_Shaikh_Resume.pdf" download="Taha_Shaikh_Resume.pdf" target="_blank" variant="primary" size="sm" icon={Download}>
            Resume
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-xl border border-white/15 text-white hover:bg-white/10 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
          ref={toggleRef}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden mt-2 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-2xl border border-white/10 bg-[#0b1020]/95 p-3 backdrop-blur-xl shadow-2xl"
            data-lenis-prevent
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} onClick={closeMobileMenu} className="px-4 py-3 rounded-xl text-base font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-colors">
                  {link.name}
                </a>
              ))}
              <div className="pt-3 mt-2 border-t border-white/10">
                <Button href="/Taha_Shaikh_Resume.pdf" download="Taha_Shaikh_Resume.pdf" target="_blank" variant="primary" size="md" icon={Download} className="w-full">
                  Download Resume (PDF)
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
