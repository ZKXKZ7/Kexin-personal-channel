import './HomeLayout.css';
import { WavyArrow } from './Decorations';

const journalTags = [
  { text: 'LION🦁' },
  { text: 'AI赋能，以人为本' },
  { text: '海内外大模型产品深度使用者' },
  { text: '具备产品洞察、国际化视野和技术实践力的复合能力者', wide: true },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/10">
      <div className="home-hero-inner relative mx-auto max-w-5xl">
        <div className="home-intro">
          <h1 className="home-title text-balance font-bold leading-[1.1] tracking-[-0.065em] text-slate-50 [filter:drop-shadow(0_1px_0_#91aec8)_drop-shadow(0_2px_0_#577995)_drop-shadow(0_3px_0_#263f59)_drop-shadow(0_7px_12px_#020617)]">
            <span className="bg-[linear-gradient(180deg,#ffffff_15%,#eaf5ff_46%,#a9c5dc_76%,#d8edff_96%)] bg-clip-text text-transparent [-webkit-text-stroke:0.45px_#c4dcee]">
              Xyn&apos;s Journal
            </span>
          </h1>
          <ul aria-label="个人介绍" className="home-tags flex max-w-xl flex-wrap">
            {journalTags.map(({ text, wide }) => (
              <li
                key={text}
                className={`min-w-0 max-w-full ${wide ? 'basis-full' : ''}`}
              >
                <div className="relative isolate overflow-hidden rounded-xl border border-sky-200/30 bg-gradient-to-br from-[#284562] via-[#16283e] to-[#0c172a] font-medium leading-snug text-sky-50 shadow-[0_4px_0_#080f20,0_5px_0_#2b455e,0_14px_28px_-10px_#020617,inset_0_1px_0_#bae6fd66] before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:bg-[linear-gradient(118deg,#bae6fd2b,transparent_43%,transparent_65%,#7dd3fc17)] hover:border-sky-200/60 motion-safe:transition-[transform,border-color] motion-safe:duration-300 motion-safe:hover:-translate-y-1">
                  {text}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="home-photo relative flex justify-center lg:justify-end">
          <div className="relative w-full">
            <div className="absolute -right-4 top-6 hidden text-sky-300/90 sm:block lg:-right-2">
              <WavyArrow className="w-28" />
            </div>
            <div className="depth-portrait depth-panel aspect-[3/2] overflow-hidden rounded-3xl border border-sky-100/30">
              <img
                src={`${import.meta.env.BASE_URL}hero-portrait.png`}
                alt="在伦敦玛丽女王大学 Graduate Centre 前的留影"
                className="h-full w-full object-cover object-center"
                width={1024}
                height={682}
                loading="eager"
                decoding="async"
              />
            </div>
            <p className="home-photo-caption text-center text-slate-500">
              Queen Mary University of London · Graduate Centre
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
