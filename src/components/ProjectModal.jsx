import { useEffect, useRef, useState } from 'react';
import {
  X, ChevronLeft, ChevronRight, Smartphone, Globe, ExternalLink, Layers, Sparkles, Maximize2, Info
} from 'lucide-react';
import { GithubIcon as Github } from './GithubIcon';
import { Button } from './Button';
import { getLenis } from '../lib/lenis';

const arrowClass = 'p-2.5 rounded-full bg-white text-slate-700 hover:text-blue-600 hover:bg-slate-50 transition-colors border border-slate-200 shadow-xs cursor-pointer';

export const ProjectModal = ({ project, onClose }) => {
  const dialogRef = useRef(null);
  const expandRef = useRef(null);
  const fullscreenCloseRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);

  const screens = project.screens ?? (project.screenshots ?? []).map((image, index) => ({
    title: `Screen ${index + 1}`,
    image: typeof image === 'string' ? image : image.image,
    desc: typeof image === 'object' ? image.desc : ''
  }));
  const gallery = screens.length ? screens : [{ title: project.title, image: project.image }];
  const screen = gallery[currentIndex];
  const isMobile = project.category === 'mobile';
  const PlatformIcon = isMobile ? Smartphone : Globe;
  const { storeLinks = [] } = project;

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    getLenis()?.stop();
    return () => {
      dialog.close();
      getLenis()?.start();
    };
  }, []);

  useEffect(() => {
    if (fullscreen) fullscreenCloseRef.current.focus();
  }, [fullscreen]);

  const close = () => {
    dialogRef.current.close();
    onClose();
  };

  const closeFullscreen = () => {
    setFullscreen(false);
    requestAnimationFrame(() => expandRef.current?.focus());
  };

  const move = (step) => setCurrentIndex(index => (index + step + gallery.length) % gallery.length);

  return (
    <dialog
      ref={dialogRef}
      data-lenis-prevent
      aria-labelledby="project-dialog-title"
      onClick={event => {
        if (event.target === event.currentTarget) close();
      }}
      onCancel={event => {
        event.preventDefault();
        if (fullscreen) closeFullscreen();
        else close();
      }}
      onKeyDown={event => {
        if (gallery.length < 2 || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
        event.preventDefault();
        move(event.key === 'ArrowRight' ? 1 : -1);
      }}
      className="project-dialog m-auto max-h-[90vh] w-[calc(100%-1.5rem)] max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-slate-900/40 backdrop:backdrop-blur-md sm:w-[calc(100%-3rem)]"
    >
      <div inert={fullscreen} className="flex max-h-[90vh] flex-col">
        <header className="flex shrink-0 items-center justify-between gap-3 px-6 py-4 border-b border-slate-200 bg-slate-50/80 backdrop-blur-md">
          <div className="flex min-w-0 items-center gap-3">
            <div className={`p-2 rounded-xl border ${
              isMobile ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-blue-50 text-blue-700 border-blue-200'
            }`}>
              <PlatformIcon className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 id="project-dialog-title" className="text-lg font-bold text-slate-900 flex flex-wrap items-center gap-2">
                {project.title}
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200 font-medium">
                  {gallery.length} {gallery.length === 1 ? 'Screen' : 'Screens'}
                </span>
              </h2>
              <p className="text-xs text-slate-500">{project.categoryLabel}</p>
            </div>
          </div>
          <button
            type="button"
            autoFocus
            onClick={close}
            aria-label="Close modal"
            className="shrink-0 p-2 rounded-full bg-white text-slate-500 hover:text-slate-900 hover:bg-slate-100 border border-slate-200 shadow-xs transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start bg-slate-50/50">
          <div className="min-w-0 lg:col-span-7 flex flex-col items-center justify-center">
            <div className={isMobile
              ? 'relative w-full max-w-[min(260px,21vh)] lg:max-w-[260px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg'
              : 'relative w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl'}
            >
              {!isMobile && (
                <div className="flex items-center gap-2 px-4 py-3 bg-slate-100 border-b border-slate-200">
                  <span className="size-3 rounded-full bg-rose-400"></span>
                  <span className="size-3 rounded-full bg-amber-400"></span>
                  <span className="size-3 rounded-full bg-emerald-400"></span>
                  <span className="flex-1 ml-2 bg-white rounded-lg px-3 py-1 text-xs font-mono text-slate-600 truncate border border-slate-200">
                    {project.liveUrl || project.title}
                  </span>
                </div>
              )}
              <img src={screen.image} alt={screen.title || project.title} className={isMobile ? 'block w-full' : 'w-full aspect-video object-cover object-top'} />
              <button
                ref={expandRef}
                type="button"
                onClick={() => setFullscreen(true)}
                className="absolute bottom-3 right-3 p-2 rounded-xl bg-slate-950/80 border border-slate-700 text-white cursor-pointer"
                aria-label="View fullscreen"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>

            {gallery.length > 1 && (
              <>
                <div className="mt-5 flex items-center gap-4">
                  <button type="button" onClick={() => move(-1)} className={arrowClass} aria-label="Previous screen">
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <span aria-live="polite" className="text-xs font-semibold text-slate-600">
                    {currentIndex + 1} of {gallery.length}
                  </span>
                  <button type="button" onClick={() => move(1)} className={arrowClass} aria-label="Next screen">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>

                <div className="mt-4 flex items-center gap-2.5 overflow-x-auto max-w-full pb-2 px-1">
                  {gallery.map((item, index) => (
                    <button
                      key={item.image}
                      type="button"
                      onClick={() => setCurrentIndex(index)}
                      aria-current={index === currentIndex ? 'true' : undefined}
                      className={`relative w-14 h-14 rounded-xl overflow-hidden border-2 transition-all shrink-0 bg-white cursor-pointer ${
                        currentIndex === index
                          ? 'border-blue-600 scale-105 shadow-md shadow-blue-500/25'
                          : 'border-slate-200 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={item.image} alt={item.title || `Thumbnail ${index + 1}`} className="w-full h-full object-cover object-top" />
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              {screen.title && (
                <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    Current Screen #{currentIndex + 1}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 mt-1">{screen.title}</h3>
                  {screen.desc && <p className="text-xs text-slate-600 mt-1.5 leading-relaxed font-normal">{screen.desc}</p>}
                </div>
              )}

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
                  <Info className="w-4 h-4 text-emerald-600" />
                  App Overview
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed bg-white p-4 rounded-2xl border border-slate-200 shadow-xs font-normal">
                  {project.description}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-blue-600" />
                  Project Highlights
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags?.map(tag => (
                    <span key={tag} className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white text-slate-700 border border-slate-200 shadow-2xs">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 flex flex-wrap gap-3">
              {project.liveUrl && (
                <Button href={project.liveUrl} target="_blank" size="md" variant={isMobile ? 'accent' : 'primary'} icon={ExternalLink}>
                  Launch Live App
                </Button>
              )}
              {storeLinks.map(({ label, url }) => (
                <Button key={url} href={url} target="_blank" size="md" variant="accent" icon={ExternalLink}>
                  {label}
                </Button>
              ))}
              {project.githubUrl && (
                <Button href={project.githubUrl} target="_blank" size="md" variant="outline" icon={Github}>
                  View Code
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      {fullscreen && (
        <div
          onClick={closeFullscreen}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-lg flex items-center justify-center p-4 cursor-zoom-out"
        >
          <button
            ref={fullscreenCloseRef}
            type="button"
            aria-label="Close fullscreen view"
            className="absolute top-5 right-5 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 border border-white/20 cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
          <img src={screen.image} alt={screen.title || project.title} className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl" />
        </div>
      )}
    </dialog>
  );
};
