import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import { ArrowLeft } from 'lucide-react';
import { DepthScene } from './components/DepthScene';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HomeSections } from './components/HomeSections';
import { Portfolio } from './components/Portfolio';
import { ThoughtDetail, Thoughts, thoughtTopics } from './components/Thoughts';
import { LifeLog, TravelLog, languageTopics } from './components/LifeLog';
import { Footer } from './components/Footer';
import { Snowfall } from './components/Snowfall';
import { SnowCursor } from './components/SnowCursor';
import { TravelAlbum } from './components/TravelAlbum';
import { GalleryFigure } from './components/GalleryFigure';
import { CareerExperience } from './components/CareerExperience';
import { BuptChapter } from './components/BuptChapter';
import { lifeInterestTrips, travelTrips, portfolioModules, portfolioModuleToTrip } from './data/content';

const Sports = lazy(() => import('./components/Sports').then(module => ({ default: module.Sports })));

const desktopMotion = window.matchMedia(
  '(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
);

function subscribeToMotion(update: () => void) {
  if (desktopMotion.addEventListener) {
    desktopMotion.addEventListener('change', update);
    return () => desktopMotion.removeEventListener('change', update);
  }
  desktopMotion.addListener(update);
  return () => desktopMotion.removeListener(update);
}

function AmbientEffects() {
  const enabled = useSyncExternalStore(subscribeToMotion, () => desktopMotion.matches);
  return enabled ? <><Snowfall /><SnowCursor /></> : null;
}

// Hash routes also work on static hosts and under a GitHub Pages repository path.
const sectionTitles: Record<string, string> = { background: 'Background', 'life-log': 'Life Log', thoughts: 'Insights' };
const readRoute = () => {
  const route = window.location.hash.replace(/^#\/?/, '').replace(/\/$/, '');
  if (route === 'portfolio' || route.startsWith('portfolio/')) {
    const canonical = 'background' + route.slice('portfolio'.length);
    window.history.replaceState(window.history.state, '', '#/' + canonical);
    return canonical;
  }
  return route;
};

export default function App() {
  const [route, setRoute] = useState(readRoute);
  const scrollPositions = useRef(new Map<string, number>());
  const mainRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const update = () => setRoute(readRoute());
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);

  const isContact = route === 'contact';
  const isHome = !route || isContact;
  const [section, id] = route.split('/');
  const isLegacyMargin = section === 'background' && id === 'margin';
  const moduleId = isLegacyMargin ? 'bupt' : id;
  const module = section === 'background' && moduleId ? portfolioModules.find(item => item.id === moduleId) : undefined;
  const trip = module ? portfolioModuleToTrip(module) : section === 'life-log' && id
    ? [...lifeInterestTrips, ...travelTrips].find(item => item.id === id) : undefined;
  const thought = section === 'thoughts' && route === `thoughts/${id}`
    ? thoughtTopics.find(topic => topic.id === id) : undefined;
  const languageTopic = languageTopics.find(item => route === `life-log/${item.id}`);
  const isLanguage = route === 'life-log/language' || Boolean(languageTopic && !trip);
  const isTravelLog = route === 'life-log/travel';
  const isDestination = section === 'life-log' && travelTrips.some(item => item.id === id);
  const isDetail = Boolean(trip);
  const tone = moduleId === 'bupt' ? 'lime'
    : section === 'thoughts' || route === 'life-log/sports/dance' ? 'violet'
    : section === 'life-log' ? 'mint' : 'blue';
  const knownRoute = isHome || (!id && ['background', 'life-log', 'thoughts'].includes(section)) || isDetail || isLanguage || isTravelLog || Boolean(thought);
  const title = languageTopic?.title ?? (isLanguage ? '语言' : undefined) ?? thought?.title ?? (isTravelLog ? 'Travel' : undefined) ?? trip?.name ?? sectionTitles[section] ?? (knownRoute ? 'Home' : 'Page not found');

  useLayoutEffect(() => {
    const history = window.history;
    const previousRestoration = history.scrollRestoration;
    history.scrollRestoration = 'manual';
    const entry = history.state?.journalEntry ?? crypto.randomUUID?.() ?? (Date.now().toString(36) + Math.random().toString(36).slice(2));
    history.replaceState({ ...history.state, journalEntry: entry }, '');
    const positions = scrollPositions.current;
    const remember = () => {
      if (history.state?.journalEntry === entry) positions.set(entry, window.scrollY);
    };
    document.title = `${title} | Kexin`;
    window.scrollTo({ top: positions.get(entry) ?? 0, behavior: 'instant' });
    mainRef.current?.focus({ preventScroll: true });
    if (isContact) document.getElementById('contact')?.focus();
    if (isLegacyMargin) document.getElementById('bupt-volunteering')?.scrollIntoView({ behavior: 'instant' });
    window.addEventListener('scroll', remember, { passive: true });
    return () => {
      window.removeEventListener('scroll', remember);
      history.scrollRestoration = previousRestoration;
    };
  }, [route, title, isContact, isLegacyMargin]);

  return (
    <div className="depth-site relative" data-tone={tone}>
      <AmbientEffects />
      <div className="relative z-10 min-h-screen overflow-x-hidden" data-home-screen={isHome || undefined} data-chapter-index={["background", "thoughts", "life-log"].includes(route) || undefined}>
        <Header />
        <main ref={mainRef} tabIndex={-1} className="min-h-[calc(100svh-5rem)] outline-none">
          {thought ? <ThoughtDetail topic={thought} /> : isLanguage ? <LifeLog language topic={languageTopic} /> : isTravelLog ? <TravelLog /> : section === 'life-log' && id === 'sports' ? <Suspense fallback={<p role="status" className="p-6 text-slate-300">正在加载运动篇章…</p>}><Sports route={route} /></Suspense> : module?.id === 'bupt' ? <BuptChapter /> : isDetail && trip ? (
            <article className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-8 sm:py-12 lg:px-12">
              <a href={languageTopic ? '#/life-log/language' : isDestination ? '#/life-log/travel' : `#/${section}`} className="inline-flex items-center gap-2 rounded-lg py-2 text-sm text-sky-300 transition hover:text-white focus-visible:outline focus-visible:outline-sky-300">
                <ArrowLeft className="h-4 w-4" />
                返回 {languageTopic ? '语言' : section === 'background' ? 'Background' : isDestination ? 'Travel' : 'Life Log'}
              </a>
              <header className="depth-stage mb-10 mt-5">
                <DepthScene />
                <p className="mb-4 text-sm tracking-wide depth-kicker">{trip.region}</p>
                <h1 className="depth-title font-bold">{trip.name}</h1>
                {trip.modalIntro && <p className="mt-6 max-w-3xl text-base leading-relaxed text-slate-400">{trip.modalIntro}</p>}
              </header>
              {module?.id === 'career' ? <CareerExperience /> : isDestination ? <TravelAlbum trip={trip} /> : (
                <div className="grid items-start gap-6 md:grid-cols-2">
                  {trip.photos.map(photo => <GalleryFigure key={photo.id} ph={photo} />)}
                </div>
              )}
            </article>
          ) : !knownRoute ? (
            <div className="mx-auto max-w-5xl px-6 py-24">
              <section className="depth-stage">
                <DepthScene />
                <h1 className="depth-title mb-5 font-bold">页面未找到</h1>
                <a className="depth-kicker w-fit" href="#/">返回首页</a>
              </section>
            </div>
          ) : <>
            {isHome && <><Hero /><HomeSections /></>}
            {!isHome && <div className="mx-auto max-w-5xl px-4 pt-8 sm:px-6 lg:px-8"><a href="#/" className="inline-flex items-center gap-2 text-sm text-sky-300 hover:text-white"><ArrowLeft className="h-4 w-4" aria-hidden />返回首页</a></div>}
            {(section === 'background') && <Portfolio />}
            {(section === 'life-log') && <LifeLog />}
            {(section === 'thoughts') && <Thoughts />}
          </>}
        </main>
        <div id={isHome ? 'contact' : undefined} tabIndex={isHome ? -1 : undefined} className="outline-none">
          <Footer />
        </div>
      </div>
    </div>
  );
}
