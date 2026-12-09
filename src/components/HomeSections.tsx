import { useState } from 'react';
import { CardDirectory } from './CardDirectory';
import { ArrowRight, Layers, Compass, PenLine } from 'lucide-react';

const sections = [
  { href: '#/background', number: '01', title: 'Background', subtitle: '学业与职业', description: '从校园到职业探索，记录我的学习、实践与成长。', detail: 'BUPT · Career', icon: Layers, color: 'text-sky-300', background: 'from-sky-400/25' },
  { href: '#/thoughts', number: '02', title: 'Insights', subtitle: '观察与思考', description: '关于产品、AI 与人的观察，以及仍在探索的问题。', detail: 'Product · AI · Culture', icon: PenLine, color: 'text-violet-300', background: 'from-violet-400/25' },
  { href: '#/life-log', number: '03', title: 'Life Log', subtitle: '生活的切片', description: '在旅途、音乐与运动之间，发现生活的不同节奏。', detail: 'Travel · Music · Sports · Language', icon: Compass, color: 'text-emerald-300', background: 'from-emerald-400/25' },
];

export function HomeSections({ initialSection }: { initialSection?: string }) {
  const [expanded, setExpanded] = useState<string | null>(initialSection ? "#/" + initialSection : null);
  return (
    <section aria-labelledby="chapters-title" className="home-chapters mx-auto w-full max-w-7xl">
      <div className="home-chapters-heading flex items-end justify-between gap-2">
        <div>
          <p className="home-chapters-kicker uppercase tracking-[0.25em] text-slate-500">Explore my journal</p>
          <h2 id="chapters-title" className="font-semibold text-slate-100">从这里，认识我</h2>
        </div>
      </div>
      <div className="home-chapter-grid grid">
        {sections.map(({ href, number, title, subtitle, description, detail, icon: Icon, color, background }) => (
          <div key={href} id={"chapter-" + href.slice(2)} className="directory-host" data-open={expanded === href || undefined}>
          <button type="button" aria-expanded={expanded === href} aria-controls={"home-links-" + number} onClick={() => setExpanded(expanded === href ? null : href)} className={`w-full text-left chapter-cover relief-card group relative flex flex-col rounded-3xl border border-white/20 bg-gradient-to-br ${background} to-slate-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300`}>
            <div className="home-card-top items-center justify-between">
              <span className={`relief-emblem grid place-items-center ${color}`}><Icon className="home-card-icon" strokeWidth={1.4} aria-hidden /></span>
              <span className="relief-inset px-3 py-1 font-mono text-xs tracking-widest text-slate-300">/{number}</span>
            </div>
            <span aria-hidden="true" className="ml-auto text-sky-200 md:hidden" style={{gridColumn: 3, gridRow: "1 / span 2"}}>{expanded === href ? "⌃" : "⌄"}</span>
            <p className={`home-card-subtitle text-xs tracking-widest ${color}`}>{subtitle}</p>
            <h3 className="font-semibold tracking-tight text-slate-50">{title}</h3>
            <p className="home-card-description relief-inset text-slate-300">{description}</p>
            <div className="home-card-foot mt-auto flex items-center justify-between gap-2 border-t border-white/10">
              <span className="text-xs text-slate-400">{detail}</span>
              <span className={`relief-emblem flex shrink-0 items-center gap-2 rounded-full border border-white/20 bg-white/10 text-xs font-semibold transition group-hover:bg-white/20 group-active:bg-white/30 ${color}`}>
                目录 <ArrowRight className="h-4 w-4 transition motion-safe:group-hover:translate-x-1" aria-hidden />
              </span>
            </div>
          </button>
          <CardDirectory id={'home-links-' + number} parent={href} title={title} />
          </div>
        ))}
      </div>
    </section>
  );
}
