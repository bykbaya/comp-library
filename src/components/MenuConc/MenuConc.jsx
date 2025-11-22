import React, { useEffect, useMemo, useState } from 'react';
import './MenuConc.scss';

// Contract
// - props.items: up to 4 items like original demo
// - Each item: { id, label, onClick?, href? }
// - Toggle text customizable; opens automatically after delay like original

export default function MenuConc({
  items = [
    { id: 'messages', label: 'Messages' },
    { id: 'photos', label: 'Photos' },
    { id: 'profile', label: 'Profile' },
    { id: 'likes', label: 'Likes' },
  ],
  className,
  toggleOpenText = '☰',
  toggleCloseText = '✕',
  defaultOpenDelayMs = 0, // No auto-open for chatbot style
  position = 'bottom-right',
}) {
  const [open, setOpen] = useState(false);

  // Remove auto-open for chatbot style
  // useEffect(() => {
  //   const t = window.setTimeout(() => setOpen(true), defaultOpenDelayMs);
  //   return () => window.clearTimeout(t);
  // }, [defaultOpenDelayMs]);

  const containerClass = useMemo(() => {
    return ['menuconc-nav', 'chatbot-style', position, open ? 'open' : '', className]
      .filter(Boolean)
      .join(' ');
  }, [position, open, className]);

  const handleToggle = () => setOpen((v) => !v);

  const renderDisc = (item, index) => {
    const levelClass = `disc l${index + 1}`;
    const content = <span className="menuconc-label">{item.label}</span>;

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

  const visibleItems = items.slice(0, 4);

  return (
    <nav className={containerClass} aria-label="Conc menu">
      <div className="rotating">
        {visibleItems.map(renderDisc)}
      </div>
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
