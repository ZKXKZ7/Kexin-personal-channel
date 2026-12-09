import { ArrowRight, Layers, Compass, PenLine } from 'lucide-react';

const sections = [
  { href: '#/portfolio', title: 'Portfolio', subtitle: '实践与探索', description: '从校园到职业探索，记录我的学习、实践与成长。', detail: 'BUPT · Career', icon: Layers },
  { href: '#/thoughts', title: 'Insights', subtitle: '观察与思考', description: '关于产品、AI 与人的观察，以及仍在探索的问题。', detail: 'Product · AI · Culture', icon: PenLine },
  { href: '#/life-log', title: 'Life Log', subtitle: '生活的切片', description: '在旅途、音乐与运动之间，发现生活的不同节奏。', detail: 'Travel · Music · Sports · Language', icon: Compass },
];

export function HomeSections() {
  return (
    <section aria-labelledby="chapters-title" className="home-chapters">
      <div className="home-chapters-heading">
        <h2 id="chapters-title">从这里，认识我</h2>
        <p>三个篇章，随意翻阅。</p>
      </div>
      <div className="home-chapter-grid">
        {sections.map(({ href, title, subtitle, description, detail, icon: Icon }) => (
          <a key={href} href={href} className="home-entry">
            <span className="home-entry-label">{subtitle}</span>
            <h3>{title}</h3>
            <Icon className="home-entry-art" strokeWidth={1} aria-hidden="true" />
            <p className="home-entry-description">{description}</p>
            <div className="home-entry-foot">
              <span>{detail}</span>
              <span className="home-entry-action">进入 <ArrowRight size={14} aria-hidden="true" /></span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
