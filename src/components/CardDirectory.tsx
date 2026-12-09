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

export function CardDirectory({ parent, title, id }: { parent: string; title: string; id?: string }) {
  const entries = directories[parent];
  if (!entries) return null;
  const base = ['#/life-log/travel', '#/life-log/language'].includes(parent) ? '#/life-log' : parent;
  return <nav id={id} className="card-directory" data-section={parent} aria-label={title + '子目录'}>
    {entries.map(([label, path]) => <a key={path} href={base + '/' + path}><span>{label}</span></a>)}
  </nav>;
}
