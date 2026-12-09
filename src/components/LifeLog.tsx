import { CardDirectory } from './CardDirectory';
import { ArrowLeft, ArrowUpRight, Activity, BookOpen, Languages, Headphones, Plane } from 'lucide-react';
import { travelTrips } from '../data/content';
import { DepthScene } from './DepthScene';

const coverColors = [
  'from-sky-400/25 via-sky-950/30 to-slate-950',
  'from-emerald-400/25 via-emerald-950/30 to-slate-950',
  'from-violet-400/25 via-violet-950/30 to-slate-950',
];
const coverClass = 'chapter-cover group relative flex h-full w-full flex-col items-start overflow-hidden rounded-3xl border border-white/20 bg-gradient-to-br p-7 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300 lg:p-9';
const emblemClass = 'relative z-[1] mb-10 inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/5 text-sky-200 shadow-[inset_0_1px_0_#ffffff30,0_10px_24px_#02061740]';

const chapters = [
  { id: 'music', english: 'Music', title: '音乐', description: 'Hiphop · R&B', icon: Headphones, color: 'text-violet-300' },
  { id: 'sports', english: 'Sports', title: '运动', description: 'Rock climbing · Dancing', icon: Activity, color: 'text-sky-300' },
  { id: 'language', english: 'Language', title: '语言', description: '法语 · 韩语 · 文学', icon: Languages, color: 'text-amber-300' },
  { id: 'travel', english: 'Travel', title: '旅行', description: '按目的地浏览旅行相册', icon: Plane, color: 'text-emerald-300' },
];

export const languageTopics = [
  { id: 'french', english: 'French', title: '法语', icon: Languages, color: 'text-amber-300' },
  { id: 'korean', english: 'Korean', title: '韩语', icon: Languages, color: 'text-sky-300' },
  { id: 'literature', english: 'Literature', title: '文学', icon: BookOpen, color: 'text-violet-300' },
];

export function LifeLog({ language = false, topic }: { language?: boolean; topic?: typeof languageTopics[number] }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-14">
      {language && <a className="depth-kicker mb-4 inline-flex items-center gap-2 text-sm" href={topic ? '#/life-log/language' : '#/life-log'}><ArrowLeft size={16} />返回 {topic ? '语言' : 'Life Log'}</a>}
      <header className="depth-stage mb-10 space-y-3">
        <DepthScene />
        <p className="depth-kicker text-sm font-semibold">{topic?.english ?? (language ? 'Language' : '生活日志')}</p>
        <h1 className="depth-title font-bold">{topic?.title ?? (language ? '语言' : 'Life Log')}</h1>
      </header>
      {topic ? <p className="text-slate-400">暂无内容</p> : <ul className={language ? 'grid gap-6 sm:grid-cols-3' : 'grid gap-6 sm:grid-cols-2'}>
        {(language ? languageTopics : chapters).map(card => {
          const { id, english, title, icon: Icon, color } = card;
          return (
          <li key={id} className="directory-host">
            <a href={`#/life-log/${id}`} className="chapter-cover relief-card flex h-full min-h-64 flex-col gap-5 rounded-3xl border p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <span className={`relief-emblem grid h-16 w-16 place-items-center ${color}`}><Icon size={30} aria-hidden="true" /></span>
                <ArrowUpRight size={22} className={color} aria-hidden="true" />
              </div>
              <div><p className={`mb-1 text-xs tracking-wide ${color}`}>{english}</p>
              <h2 className="text-3xl font-semibold text-slate-50">{title}</h2></div>
              {'description' in card && <p className="relief-inset mt-auto p-3 text-sm text-slate-300">{String(card.description)}</p>}
            </a>
            <CardDirectory parent={`#/life-log/${id}`} title={title} />
          </li>
        ); })}
      </ul>}
    </section>
  );
}

export function TravelLog() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-8">
      <a href="#/life-log" className="depth-kicker inline-flex items-center gap-2 text-sm hover:underline">
        <ArrowLeft size={16} aria-hidden="true" />返回 Life Log
      </a>
      <header className="depth-stage mb-8 mt-5 space-y-3">
        <DepthScene />
        <p className="depth-kicker text-sm font-semibold">旅行相册</p>
        <h1 className="depth-title font-bold">Travel</h1>
      </header>
      <ul className="grid grid-cols-1 gap-7 md:grid-cols-3 lg:gap-9">
        {travelTrips.map((item, index) => {
          const Icon = item.icon;
          return (
            <li key={item.id}>
              <a
                href={`#/life-log/${item.id}`}
                className={`${coverClass} ${coverColors[index % coverColors.length]} min-h-[320px] lg:min-h-[380px]`}
              >
                <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <time dateTime={item.month} className="absolute right-7 top-8 border-t border-white/30 pt-2 font-mono text-sm tracking-widest text-slate-200">{item.month?.replace('-', ' / ')}</time>
                <span className={emblemClass}>
                  <Icon className="h-9 w-9" strokeWidth={1.65} aria-hidden />
                </span>
                <span className="relative z-[1] mb-4 text-3xl font-semibold tracking-tight text-slate-50 lg:text-4xl">{item.name}</span>
                <span className="relative z-[1] mb-8 text-base leading-7 text-slate-300">{item.region}</span>
                <span className="relative z-[1] mt-auto flex w-full items-center justify-between border-t border-white/15 pt-5 text-sm text-slate-200">
                  进入篇章
                  <ArrowUpRight className="h-5 w-5 transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1" aria-hidden />
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
