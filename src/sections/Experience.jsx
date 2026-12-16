import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';
import { SectionTitle } from '../components/SectionTitle';
import { experienceData } from '../data/experience';

export const Experience = () => {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ['start 70%', 'end 60%'] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });

  return (
    <section id="experience" className="py-20 md:py-28 bg-[#0b1020]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionTitle
          dark
          title="Where I've worked"
        />

        {/* Experience Timeline */}
        <div ref={timelineRef} className="relative max-w-4xl mx-auto">
          {/* Vertical Connecting Line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-white/10 -translate-x-1/2 hidden sm:block"></div>
          <motion.div style={{ scaleY: lineScale }} className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 origin-top -translate-x-1/2 bg-gradient-to-b from-blue-500 to-emerald-400 hidden sm:block" />

          <div className="space-y-12">
            {experienceData.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={item.company}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative flex flex-col sm:flex-row items-center ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Point Icon */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white border-2 border-blue-600 text-blue-600 flex items-center justify-center shadow-md shadow-blue-500/20 z-10 hidden sm:flex">
                    <Briefcase className="w-4 h-4" />
                  </div>

                  {/* Card Content Container */}
                  <div className="w-full sm:w-[calc(50%-2rem)]">
                    <div className="spotlight bg-white p-6 sm:p-7 rounded-3xl border border-slate-200/90 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-500/20 transition-[border-color,box-shadow] duration-300 shadow-sm">
                      
                      {/* Header info */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-100">
                          {item.role}
                        </span>
                        <span className="flex items-center gap-1.5 text-xs text-slate-500 font-mono">
                          <Calendar className="w-3.5 h-3.5 text-blue-600" />
                          {item.duration}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-slate-900">{item.company}</h3>

                      {/* Bullet Highlights */}
                      <ul className="mt-4 space-y-2.5">
                        {item.highlights.map((point, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                            <span aria-hidden="true" className="mt-[0.65em] h-px w-3 shrink-0 bg-slate-400" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Applied Skills Tags */}
                      <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap gap-1.5">
                        {item.skills.map((skill, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-slate-50 text-slate-700 border border-slate-200/70"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                    </div>
                  </div>

                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
