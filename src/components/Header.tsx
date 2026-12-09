import { DirectoryLinks } from './CardDirectory';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Check, ChevronDown, Copy, Menu, X } from 'lucide-react';

const nav = [
  { href: '#/background', label: 'Background' },
  { href: '#/life-log', label: 'Life Log' },
  { href: '#/thoughts', label: 'Insights' },
];

function subscribeToRoute(update: () => void) {
  window.addEventListener('hashchange', update);
  return () => window.removeEventListener('hashchange', update);
}

const readSection = () => window.location.hash.split('/')[1] ?? '';
const navLink = 'relative inline-flex min-h-10 items-center justify-center rounded-full border border-sky-200/20 bg-gradient-to-b from-sky-100/[.07] to-slate-950/15 px-5 py-2 text-sm font-medium text-slate-200 shadow-[inset_0_1px_0_#ffffff20,0_2px_0_#24394d,0_3px_6px_#02061755] hover:shadow-[inset_0_1px_0_#ffffff30,0_3px_0_#29435b,0_7px_12px_#02061766] motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 hover:border-sky-200/55 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-200 aria-[current=location]:border-sky-200/60 aria-[current=location]:text-sky-200 aria-expanded:border-sky-200/60 motion-safe:transition-[transform,box-shadow,border-color,color] motion-safe:duration-200 motion-safe:ease-out';

const contactDetails = [
  { label: '电话', value: '+86 13576000541' },
  { label: '邮箱', value: 'zhangkexinkx@gmail.com' },
];

function ContactMenu() {
  const [expanded, setExpanded] = useState(false);
  const [status, setStatus] = useState('');
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!expanded) return;
    const dismiss = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setExpanded(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setExpanded(false);
        trigger.current?.focus();
      }
    };
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('keydown', escape);
    };
  }, [expanded]);

  const resetTimer = useRef<number>();
  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  async function copy(label: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      window.clearTimeout(resetTimer.current);
      setStatus(label + '已复制');
      resetTimer.current = window.setTimeout(() => setStatus(''), 1100);
    } catch {
      window.clearTimeout(resetTimer.current);
      setStatus('请选中文字复制');
    }
  }

  return (
    <div ref={root} className="relative">
      <button ref={trigger} type="button" aria-expanded={expanded}
        className={navLink + ' w-full gap-1.5'}
        onClick={() => { setExpanded(!expanded); setStatus(''); }}>
        Contact <ChevronDown size={14} className={expanded ? 'rotate-180' : ''} aria-hidden />
      </button>
      {expanded && <div className="mt-2 rounded-2xl border border-sky-200/20 bg-slate-950/95 p-4 shadow-xl md:absolute md:right-0 md:w-72">
        {contactDetails.map(({ label, value }) => (
          <div key={label} className="flex items-center justify-between gap-2 py-2">
            <div className="min-w-0"><p className="text-xs text-slate-400">{label}</p>
              <p className="mt-1 select-all break-all text-sm font-medium text-slate-100">{value}</p>
            </div>
            <button type="button" aria-label={'复制' + label} onClick={() => copy(label, value)}
              className="shrink-0 rounded-lg p-2 text-sky-200 hover:bg-white/10">
              {status === label + '已复制' ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
            </button>
          </div>
        ))}
        <p role="status" className={status === '请选中文字复制' ? 'text-xs text-sky-200' : 'sr-only'}>{status}</p>
      </div>}
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const section = useSyncExternalStore(subscribeToRoute, readSection);

  const links = section && section !== 'home' ? [{ href: '#/', label: 'Home' }, ...nav] : nav;

  const [menu, setMenu] = useState<string | null>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    const outside = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) { setMenu(null); setOpen(false); }
    };
    const escape = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenu(null); };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, []);
  const sectionLinks = links.map(item => item.href === '#/' ? (
    <a key={item.href} className={navLink} href={item.href}>{item.label}</a>
  ) : (
    <div key={item.href} className="relative">
      <button type="button" className={navLink + ' w-full'} aria-expanded={menu === item.href}
        onClick={() => setMenu(menu === item.href ? null : item.href)}>{item.label}</button>
      {menu === item.href && <div className="chapter-nav-links" onClick={e => {
        if ((e.target as HTMLElement).closest('a')) { setMenu(null); setOpen(false); }
      }}><DirectoryLinks parent={item.href} /></div>}
    </div>
  ));

  return (
    <header ref={header} className="sticky top-0 z-40">
      <div className="mx-auto flex max-w-5xl items-center justify-center gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <nav className="hidden items-center gap-2 md:flex" aria-label="主导航">
          {sectionLinks}
          <ContactMenu />
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-sky-100 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-200 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" strokeWidth={1.75} /> : <Menu className="h-5 w-5" strokeWidth={1.75} />}
          <span className="sr-only">菜单</span>
        </button>
      </div>

      <div
        id="mobile-nav"
        className={`absolute inset-x-0 top-full mx-auto w-72 max-w-[calc(100vw-2rem)] rounded-2xl border border-white/10 bg-slate-950/95 shadow-xl md:hidden ${open ? 'block' : 'hidden'}`}
      >
        <nav className="mx-auto flex max-w-5xl flex-col gap-1 px-4 py-3 sm:px-6" aria-label="移动端导航">
          {sectionLinks}
          <ContactMenu />
        </nav>
      </div>
    </header>
  );
}
