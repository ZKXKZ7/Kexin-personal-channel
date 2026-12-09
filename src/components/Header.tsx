import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { ChevronDown, Copy, Menu, X } from 'lucide-react';

const nav = [
  { href: '#/portfolio', label: 'Portfolio' },
  { href: '#/life-log', label: 'Life Log' },
  { href: '#/thoughts', label: 'Insights' },
];

function subscribeToRoute(update: () => void) {
  window.addEventListener('hashchange', update);
  return () => window.removeEventListener('hashchange', update);
}

const readSection = () => window.location.hash.split('/')[1] ?? '';
const navLink = 'relative rounded-full px-4 py-2 text-sm font-medium text-slate-300 hover:bg-white/[.07] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-200 aria-[current=location]:after:absolute aria-[current=location]:after:inset-x-4 aria-[current=location]:after:bottom-1 aria-[current=location]:after:h-px aria-[current=location]:after:bg-sky-200/70 aria-[current=location]:text-[var(--light)] motion-safe:transition-colors';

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

  async function copy(label: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setStatus(label + '已复制');
    } catch {
      setStatus('请选中文字复制');
    }
  }

  return (
    <div ref={root} className="relative">
      <button ref={trigger} type="button" aria-expanded={expanded}
        className={navLink + ' inline-flex items-center gap-1.5'}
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
              className="shrink-0 rounded-lg p-2 text-sky-200 hover:bg-white/10"><Copy size={16} /></button>
          </div>
        ))}
        <p role="status" className="text-xs text-sky-200">{status}</p>
      </div>}
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const section = useSyncExternalStore(subscribeToRoute, readSection);

  return (
    <header className="sticky top-0 z-40">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <a href="#/" className="group flex min-w-0 items-center gap-3 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-200">
          <div
            className="grid h-11 w-11 shrink-0 place-items-center rotate-45 rounded-xl border border-sky-200/30 bg-[radial-gradient(circle_at_35%_25%,#d9efff35,#102238_70%)] text-2xl leading-none text-sky-100 shadow-[inset_0_1px_0_#ffffff36,0_4px_14px_#02061780] group-hover:text-white motion-safe:transition-colors"
            aria-hidden
          >
            <span className="-rotate-45">✦</span>
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-100">Kexin</p>
            <p className="truncate text-[10px] uppercase tracking-[0.14em] text-slate-400">Personal channel</p>
          </div>
        </a>

        <nav className="hidden items-center gap-2 md:flex" aria-label="主导航">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={item.href === `#/${section}` ? 'location' : undefined}
              className={navLink}
            >
              {item.label}
            </a>
          ))}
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
        className={`absolute right-4 top-full w-72 max-w-[calc(100vw-2rem)] rounded-2xl border border-white/10 bg-slate-950/95 shadow-xl md:hidden ${open ? 'block' : 'hidden'}`}
      >
        <nav className="mx-auto flex max-w-5xl flex-col gap-1 px-4 py-3 sm:px-6" aria-label="移动端导航">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={item.href === `#/${section}` ? 'location' : undefined}
              className={navLink}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <ContactMenu />
        </nav>
      </div>
    </header>
  );
}
