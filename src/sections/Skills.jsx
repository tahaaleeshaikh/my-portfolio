import { motion } from 'framer-motion';
import { Database, Wrench, Cloud, Smartphone } from 'lucide-react';
import { SectionTitle } from '../components/SectionTitle';
import { skillsData, educationData } from '../data/skills';

// Card styles, in the same order as skillsData.
const cards = [
  {
    icon: Database,
    note: 'Where I spend most of my time.',
    box: 'lg:col-span-7 bg-[#0b1020] text-white sm:pr-52',
    icoBox: 'bg-emerald-400 text-[#0b1020]',
    noteText: 'text-slate-400',
    chip: 'bg-white/10 border-white/15 text-slate-100 hover:bg-emerald-400 hover:text-[#0b1020]',
  },
  {
    icon: Wrench,
    note: 'Containers, pipelines and keeping things running.',
    box: 'lg:col-span-5 bg-white border border-slate-200 text-slate-900',
    icoBox: 'bg-indigo-600 text-white',
    noteText: 'text-slate-500',
    chip: 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-indigo-600 hover:text-white',
  },
  {
    icon: Cloud,
    note: 'Where the backend actually lives.',
    box: 'lg:col-span-5 bg-blue-600 text-white',
    icoBox: 'bg-white text-blue-600',
    noteText: 'text-blue-100',
    chip: 'bg-white/15 border-white/25 text-white hover:bg-white hover:text-blue-700',
  },
  {
    icon: Smartphone,
    note: 'React on the web, React Native on mobile.',
    box: 'lg:col-span-7 bg-emerald-50 border border-emerald-200 text-slate-900',
    icoBox: 'bg-emerald-700 text-white',
    noteText: 'text-slate-600',
    chip: 'bg-white border-emerald-200 text-slate-700 hover:bg-emerald-700 hover:text-white',
  },
];

const list = { show: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } } };
const item = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } };

export const Skills = () => (
  <section id="skills" className="py-20 md:py-28 bg-slate-50 border-t border-slate-200">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionTitle title="What I work with" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {skillsData.map((group, index) => {
          const card = cards[index % cards.length];
          const Icon = card.icon;
          return (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (index % 2) * 0.1, ease: [0.2, 0.7, 0.2, 1] }}
              className={`spotlight relative overflow-hidden rounded-3xl p-6 sm:p-8 ${card.box}`}
            >
              <div className={`mb-5 flex size-12 items-center justify-center rounded-2xl ${card.icoBox}`}>
                <Icon className="size-6" />
              </div>
              <h3 className="text-2xl font-bold">{group.category}</h3>
              <p className={`mt-1 ${card.noteText}`}>{card.note}</p>

              <motion.ul variants={list} initial="hidden" whileInView="show" viewport={{ once: true }} className="mt-6 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <motion.li key={skill} variants={item}>
                    <span className={`inline-block rounded-full border px-4 py-2 text-sm font-medium transition-[background-color,color,translate] duration-200 hover:-translate-y-1 ${card.chip}`}>
                      {skill}
                    </span>
                  </motion.li>
                ))}
              </motion.ul>

              {index === 0 && (
                <img
                  src="/assets/ServiceApp/Bonzer/1.webp"
                  alt=""
                  width="230"
                  height="499"
                  loading="lazy"
                  className="absolute -bottom-24 right-6 hidden w-40 rotate-6 rounded-3xl border border-white/15 shadow-2xl sm:block"
                />
              )}
            </motion.div>
          );
        })}
      </div>

      <h3 className="mt-16 mb-5 text-2xl font-bold text-slate-900">Where I learned</h3>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {educationData.map((edu, index) => (
          <motion.li
            key={edu.degree}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            className="rounded-2xl border border-slate-200 border-t-4 border-t-blue-600 bg-white p-5"
          >
            <span className="block font-semibold text-slate-900">{edu.degree}</span>
            <span className="mt-1 block text-sm text-slate-600">{edu.institution}</span>
          </motion.li>
        ))}
      </ul>
    </div>
  </section>
);
