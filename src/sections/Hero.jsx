import { useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Mail, Phone, Download } from 'lucide-react';
import { GithubIcon as Github } from '../components/GithubIcon';
import { Button } from '../components/Button';

const screens = [
  { src: '/assets/ServiceApp/Bonzer/1.webp', alt: 'Bonzer app screen', depth: 14, className: 'left-0 top-14 w-[34%] -rotate-9', delay: '-2s', duration: '8s' },
  { src: '/assets/ServiceApp/Beline/1.webp', alt: 'Beline app screen', depth: 22, className: 'right-0 top-24 w-[34%] rotate-9', delay: '-4s', duration: '9s' },
  { src: '/assets/ServiceApp/ServEaseHub/feature.jpg', alt: 'ServEaseHub app screen', depth: 34, className: 'left-1/2 top-0 z-10 w-[44%] -translate-x-1/2', delay: '0s', duration: '7s' },
];

const Words = ({ text, start = 0, className = '' }) =>
  text.split(' ').map((word, index) => (
    <span key={word}>
      <span className={`rise inline-block ${className}`} style={{ animationDelay: `${start + index * 90}ms` }}>
        {word}
      </span>{' '}
    </span>
  ));

const Screen = ({ screen, x, y }) => {
  const moveX = useTransform(x, (value) => value * screen.depth);
  const moveY = useTransform(y, (value) => value * screen.depth);

  return (
    <div className={`absolute ${screen.className}`}>
      <motion.div style={{ x: moveX, y: moveY }}>
        <div className="floating" style={{ animationDelay: screen.delay, animationDuration: screen.duration }}>
          <img
            src={screen.src}
            alt={screen.alt}
            width="230"
            height="499"
            className="w-full rounded-[1.75rem] border border-white/15 shadow-2xl shadow-blue-950/60"
          />
        </div>
      </motion.div>
    </div>
  );
};

export const Hero = () => {
  const sectionRef = useRef(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 60, damping: 18 });
  const y = useSpring(pointerY, { stiffness: 60, damping: 18 });
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const drift = useTransform(scrollYProgress, [0, 1], [0, 120]);

  const handlePointerMove = (event) => {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    pointerX.set(event.clientX / window.innerWidth - 0.5);
    pointerY.set(event.clientY / window.innerHeight - 0.5);
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      className="relative overflow-hidden bg-[#0b1020] pt-32 pb-16 md:pt-40 md:pb-24 text-white"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="aurora -top-40 -left-32 bg-blue-600/45" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-8 items-center">
        <div className="lg:col-span-7">
          <p className="rise mb-5 text-base font-medium text-emerald-400">Open to new projects</p>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.08]">
            <Words text="Hi, I'm" start={100} />
            <br />
            <Words text="Taha Shaikh" start={280} />
          </h1>

          <h2 className="rise mt-5 text-xl sm:text-2xl lg:text-3xl font-bold text-slate-200" style={{ animationDelay: '520ms' }}>
            I'm a full-stack developer who ships products from design to deployment.
          </h2>

          <p className="rise mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-slate-300" style={{ animationDelay: '640ms' }}>
            I have hands-on experience on both sides: REST APIs and server-side logic with Node.js, Express and MongoDB, and the React / React Native interfaces that sit on top of them. The backend is where I'm strongest, and I deploy the whole thing myself with Docker, Nginx and AWS, so a feature is mine from the database to the screen. A few of the apps I've worked on are on this screen, and the rest are further down.
          </p>

          <div className="rise mt-9 flex flex-wrap items-center gap-4" style={{ animationDelay: '760ms' }}>
            <Button href="#projects" variant="light" size="lg" icon={ArrowRight} iconPosition="right">
              See my work
            </Button>
            <Button href="#contact" variant="glass" size="lg" icon={Mail}>
              Say hello
            </Button>
            <Button href="/Taha_Shaikh_Resume.pdf" download="Taha_Shaikh_Resume.pdf" target="_blank" variant="glass" size="lg" icon={Download}>
              Resume
            </Button>
          </div>

          <div className="rise mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-sm font-medium text-slate-400" style={{ animationDelay: '880ms' }}>
            <a href="https://github.com/tahaaleeshaikh" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 py-2 hover:text-white transition-colors">
              <Github className="w-4 h-4" /> GitHub
            </a>
            <a href="mailto:tahashaikh669@gmail.com" className="flex items-center gap-2 py-2 hover:text-white transition-colors">
              <Mail className="w-4 h-4" /> Email
            </a>
            <a href="tel:+923223329946" className="flex items-center gap-2 py-2 hover:text-white transition-colors">
              <Phone className="w-4 h-4" /> +92 322 3329946
            </a>
          </div>
        </div>

        <motion.div style={{ y: drift }} className="lg:col-span-5">
          <div className="rise relative mx-auto h-[360px] w-full max-w-[340px] sm:h-[470px] sm:max-w-[440px]" style={{ animationDelay: '400ms' }}>
            {screens.map((screen) => (
              <Screen key={screen.src} screen={screen} x={x} y={y} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
