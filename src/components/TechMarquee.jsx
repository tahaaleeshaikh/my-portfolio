const tech = ['React Native', 'React.js', 'Redux Toolkit', 'RTK Query', 'REST APIs', 'In-App Purchases', 'Push Notifications', 'Native Modules', 'Tailwind CSS', 'Play Store', 'App Store'];

const Row = ({ hidden = false }) => (
  <ul aria-hidden={hidden || undefined} className="marquee-row">
    {tech.map((name) => (
      <li key={name} className="flex items-center gap-10 whitespace-nowrap">
        <span>{name}</span>
        <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
      </li>
    ))}
  </ul>
);

export const TechMarquee = () => (
  <div className="marquee overflow-hidden border-y border-white/10 bg-[#0b1020] py-5 text-sm sm:text-base font-semibold uppercase tracking-wider text-slate-400">
    <div className="marquee-track">
      <Row />
      <Row hidden />
    </div>
  </div>
);
