import { motion } from 'framer-motion';
import { ExternalLink, Smartphone, Globe, Layers, Eye } from 'lucide-react';
import { GithubIcon as Github } from './GithubIcon';
import { Button } from './Button';

export const ProjectCard = ({ project, index = 0, onOpenModal }) => {
  const isMobile = project.category === 'mobile';
  const { storeLinks = [] } = project;
  const imageFit = project.screenPresentation === 'promotional'
    ? 'object-contain'
    : 'object-cover object-top group-hover:scale-105';
  const screens = project.screens || project.screenshots || [];
  const screenCount = screens.length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
      className="spotlight group bg-white rounded-3xl border border-slate-200/90 hover:border-slate-300 hover:shadow-xl hover:shadow-slate-200/70 transition-[border-color,box-shadow] duration-300 overflow-hidden flex flex-col h-full shadow-xs"
    >
      <div className="relative aspect-video sm:aspect-[16/10] overflow-hidden bg-slate-100 flex items-center justify-center">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          decoding="async"
          className={`w-full h-full ${imageFit} transition-transform duration-500`}
          onError={(event) => {
            event.currentTarget.style.display = 'none';
            event.currentTarget.parentNode.classList.add('bg-gradient-to-br', isMobile ? 'from-emerald-50 via-teal-50 to-slate-100' : 'from-blue-50 via-indigo-50 to-slate-100');
          }}
        />

        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md shadow-xs border ${
            isMobile
              ? 'bg-emerald-50/95 text-emerald-700 border-emerald-200'
              : 'bg-blue-50/95 text-blue-700 border-blue-200'
          }`}>
            {isMobile ? <Smartphone className="w-3.5 h-3.5" /> : <Globe className="w-3.5 h-3.5" />}
            {project.categoryLabel}
          </span>
        </div>

        {screenCount > 0 && (
          <div className="absolute top-3 right-3">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-white/95 text-slate-700 border border-slate-200 backdrop-blur-md shadow-xs">
              <Layers className="w-3 h-3 text-blue-600" />
              {screenCount} {screenCount === 1 ? 'Screen' : 'Screens'}
            </span>
          </div>
        )}

        <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto focus-within:opacity-100 focus-within:pointer-events-auto transition-opacity duration-300 flex items-center justify-center gap-2.5 p-4 flex-wrap">
          <Button onClick={() => onOpenModal(project)} size="sm" variant="primary" icon={Eye}>
            View Screens
          </Button>

          {project.liveUrl && (
            <Button href={project.liveUrl} target="_blank" size="sm" variant={isMobile ? 'accent' : 'secondary'} icon={ExternalLink}>
              Demo
            </Button>
          )}

          {storeLinks.map(({ label, url }) => (
            <Button key={url} href={url} target="_blank" size="sm" variant="accent" icon={ExternalLink}>
              {label}
            </Button>
          ))}

          {project.githubUrl && (
            <Button href={project.githubUrl} target="_blank" size="sm" variant="outline" icon={Github}>
              GitHub
            </Button>
          )}
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <h3
          onClick={() => onOpenModal(project)}
          className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors duration-200 cursor-pointer"
        >
          {project.title}
        </h3>

        <p className="mt-2.5 text-slate-600 text-sm leading-relaxed flex-grow font-normal">
          {project.description}
        </p>

        <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap gap-1.5">
          {project.tags.map(tag => (
            <span key={tag} className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-50 text-slate-700 border border-slate-200/80">
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-4 pt-3.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => onOpenModal(project)}
            className="inline-flex items-center gap-1.5 py-2 font-semibold text-blue-600 hover:text-blue-700 transition-colors cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>App Screens ({screenCount || 1})</span>
          </button>

          {storeLinks.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              {storeLinks.map(({ label, url }) => (
                <a
                  key={url}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 py-2 font-medium text-slate-600 hover:text-slate-900 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{label}</span>
                </a>
              ))}
            </div>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 py-2 font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>Source Code</span>
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};
