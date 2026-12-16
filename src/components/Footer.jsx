import { ArrowUp, Mail, Phone } from 'lucide-react';
import { GithubIcon as Github } from './GithubIcon';
import { LinkedinIcon as Linkedin } from './LinkedinIcon';
import { Logo } from './Logo';
import { getLenis } from '../lib/lenis';

export const Footer = () => {
  const scrollToTop = () => {
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0 });
  };

  return (
    <footer className="bg-[#0b1020] border-t border-white/10 pt-16 pb-12 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-white/10">
          {/* Brand & Short Intro */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <Logo className="w-9 h-9" />
              <span className="font-bold text-white text-xl tracking-tight">
                Taha Shaikh
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm mt-1 font-normal">
              Backend developer in Karachi, Pakistan, building REST APIs and full-stack products with Node.js, React and React Native.
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="flex flex-col gap-2">
            <h4 className="text-white font-bold text-xs tracking-wider uppercase mb-2">
              Quick Navigation
            </h4>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <a href="#hero" className="hover:text-blue-400 transition-colors">Home</a>
              <a href="#about" className="hover:text-blue-400 transition-colors">About Me</a>
              <a href="#skills" className="hover:text-blue-400 transition-colors">Technical Skills</a>
              <a href="#experience" className="hover:text-blue-400 transition-colors">Work Experience</a>
              <a href="#projects" className="hover:text-blue-400 transition-colors">Projects</a>
              <a href="#contact" className="hover:text-blue-400 transition-colors">Get In Touch</a>
            </div>
          </div>

          {/* Direct Contact Info */}
          <div className="flex flex-col gap-3">
            <h4 className="text-white font-bold text-xs tracking-wider uppercase mb-2">
              Direct Contact
            </h4>
            <a
              href="mailto:tahashaikh669@gmail.com"
              className="inline-flex items-center gap-2.5 text-sm hover:text-blue-400 transition-colors"
            >
              <Mail className="w-4 h-4 text-blue-400" />
              <span>tahashaikh669@gmail.com</span>
            </a>
            <a
              href="tel:+923223329946"
              className="inline-flex items-center gap-2.5 text-sm hover:text-emerald-400 transition-colors"
            >
              <Phone className="w-4 h-4 text-emerald-400" />
              <span>+92 322 3329946</span>
            </a>
            <a
              href="https://github.com/tahaaleeshaikh"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 text-sm hover:text-blue-400 transition-colors"
            >
              <Github className="w-4 h-4 text-slate-300" />
              <span>github.com/tahaaleeshaikh</span>
            </a>
            <a
              href="https://www.linkedin.com/in/taha-shaikh-2241402b9/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 text-sm hover:text-blue-400 transition-colors"
            >
              <Linkedin className="w-4 h-4 text-blue-400" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p className="flex items-center gap-1 font-normal">
            © {new Date().getFullYear()} Taha Shaikh. Built with React & Tailwind CSS.
          </p>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/5 border border-white/15 text-slate-200 hover:text-white hover:bg-white/10 transition-all cursor-pointer shadow-2xs font-medium"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
