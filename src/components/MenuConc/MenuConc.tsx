import React, {useEffect, useMemo, useState} from 'react';
import './MenuConc.scss';

export type MenuItem = {
  id: string;
  label: string;
  onClick?: () => void;
  href?: string;
};

export type MenuConcProps = {
  items?: MenuItem[];
  className?: string;
  toggleOpenText?: string;
  toggleCloseText?: string;
  defaultOpenDelayMs?: number; // matches setTimeout in original (800ms)
  position?: 'top-right'; // future: extend positions
};

const DEFAULT_ITEMS: MenuItem[] = [
  { id: 'messages', label: 'Messages' },
  { id: 'photos', label: 'Photos' },
  { id: 'profile', label: 'Profile' },
  { id: 'likes', label: 'Likes' },
];

export default function MenuConc({
  items = DEFAULT_ITEMS,
  className,
  toggleOpenText = 'Menu',
  toggleCloseText = 'Close',
  defaultOpenDelayMs = 800,
  position = 'top-right',
}: MenuConcProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setOpen(true), defaultOpenDelayMs);
    return () => window.clearTimeout(t);
  }, [defaultOpenDelayMs]);

  const containerClass = useMemo(() => {
    const base = ['menuconc-nav', position, open ? 'open' : '', className].filter(Boolean).join(' ');
    return base;
  }, [position, open, className]);

  const handleToggle = () => setOpen((v) => !v);

  const renderDisc = (item: MenuItem, index: number) => {
    const levelClass = `disc l${index + 1}`;
    const content = <div>{item.label}</div>;

    if (item.href) {
      return (
        <a key={item.id} className={levelClass} href={item.href} onClick={item.onClick}>
          {content}
        </a>
      );
    }
    return (
      <button
        key={item.id}
        type="button"
        className={levelClass}
        onClick={item.onClick}
        aria-label={item.label}
      >
        {content}
      </button>
    );
  };

  // keep exactly 5 items visual slots like original (4 items + 1 toggle)
  const visibleItems = items.slice(0, 4);

  return (
    <nav className={containerClass} aria-label="Conc menu">
      {visibleItems.map(renderDisc)}
      <button
        type="button"
        className="disc l5 toggle"
        onClick={handleToggle}
        aria-pressed={open}
        aria-label={open ? toggleCloseText : toggleOpenText}
      >
        {open ? toggleCloseText : toggleOpenText}
      </button>
    </nav>
  );
}
