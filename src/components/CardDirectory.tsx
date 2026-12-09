import { travelTrips } from '../data/content';
import './CardDirectory.css';

type Entry = readonly [string, string];

const directories: Record<string, readonly Entry[]> = {
  '#/background': [['北邮篇章', 'bupt'], ['职业探索', 'career']],
  '#/thoughts': [['产品', 'product'], ['AI', 'ai'], ['国际化', 'internationalization'], ['思考', 'growth']],
  '#/life-log': [['音乐', 'music'], ['运动', 'sports'], ['语言', 'language'], ['旅行', 'travel']],
  '#/life-log/sports': [['攀岩', 'climbing'], ['街舞', 'dance']],
  '#/life-log/language': [['法语', 'french'], ['韩语', 'korean'], ['文学', 'literature']],
  '#/life-log/travel': travelTrips.map(trip => [trip.name, trip.id]),
};

export function DirectoryLinks({ parent }: { parent: string }) {
  const base = ['#/life-log/travel', '#/life-log/language'].includes(parent) ? '#/life-log' : parent;
  return <>{directories[parent]?.map(([label, path]) => {
    const href = base + '/' + path;
    return directories[href] ? (
      <details key={href} className="chapter-branch">
        <summary>{label}</summary>
        <div><DirectoryLinks parent={href} /></div>
      </details>
    ) : <a key={href} href={href}><span>{label}</span></a>;
  })}</>;
}

export function CardDirectory({ parent, title, id }: { parent: string; title: string; id?: string }) {
  const entries = directories[parent];
  if (!entries) return null;
  return <nav id={id} className="card-directory" data-section={parent} aria-label={title + '子目录'}>
    <DirectoryLinks parent={parent} />
  </nav>;
}
