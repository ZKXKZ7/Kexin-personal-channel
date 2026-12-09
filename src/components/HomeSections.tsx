import { ArrowUpRight, BookOpen, Compass, PenLine } from 'lucide-react';

const sections = [
  { href: '#/portfolio', title: 'Portfolio', subtitle: '实践与探索', detail: '北邮的学业、科研与实习经历', icon: BookOpen },
  { href: '#/thoughts', title: 'Insights', subtitle: '观察与思考', detail: '关于产品、AI 与人的观察', icon: PenLine },
  { href: '#/life-log', title: 'Life Log', subtitle: '生活的切片', detail: '旅行、音乐、运动与语言', icon: Compass },
];

export function HomeSections() {
  return (
    <section className="journal-chapters" aria-labelledby="chapters-title">
      <h2 id="chapters-title">从这里，认识我</h2>
      <div className="journal-cards">
        {sections.map(({ href, title, subtitle, detail, icon: Icon }) => (
          <a key={href} href={href} className="journal-card">
            <Icon className="journal-card-icon" size={22} strokeWidth={1.5} aria-hidden="true" />
            <h3>{title}</h3>
            <span className="journal-subtitle">{subtitle}</span>
            <p>{detail}</p>
            <ArrowUpRight className="journal-card-arrow" size={17} strokeWidth={1.5} aria-hidden="true" />
          </a>
        ))}
      </div>
    </section>
  );
}
