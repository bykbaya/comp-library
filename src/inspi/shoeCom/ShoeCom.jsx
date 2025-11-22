import React, { useState, useCallback, useEffect } from 'react';
import './shoeCom.css';

// Reusable shoe listing component mirroring the provided HTML/CSS.
// Props:
// - items: Array<{ title: string; price: string; brand: string; imgUrl: string; alt?: string, description?: string }>
// - className?: string
// - onBuy?: (item) => void
export default function ShoeCom({ items, className = '', onBuy }) {
  const [selected, setSelected] = useState(null);

  const defaultItems = [
    { title: 'I-5923 RUNNER PRIDE', price: '£99.95', brand: 'adidas', imgUrl: 'https://s3-us-west-2.amazonaws.com/s.cdpn.io/881020/adidas01.png', description: 'Retro-inspired runner with bold pride accents.' },
    { title: 'TIGER ALLY', price: '£95.00', brand: 'tiger', imgUrl: 'https://s3-us-west-2.amazonaws.com/s.cdpn.io/881020/tiger05.png', description: 'Classic silhouette with modern cushioning.' },
    { title: 'NMD_R1', price: '£109.95', brand: 'adidas', imgUrl: 'https://s3-us-west-2.amazonaws.com/s.cdpn.io/881020/adidas02.png', description: 'Street-ready with responsive comfort.' },
    { title: 'CALIFORNIA 78', price: '£75.00', brand: 'tiger', imgUrl: 'https://s3-us-west-2.amazonaws.com/s.cdpn.io/881020/trainer01.png', description: 'Lightweight nylon upper with vintage lines.' },
    { title: 'TUBULAR DUSK PRIMEKNIT', price: '£109.95', brand: 'adidas', imgUrl: 'https://s3-us-west-2.amazonaws.com/s.cdpn.io/881020/adidas05.png', description: 'Sock-like fit and sculpted comfort.' },
    { title: 'GSM', price: '£80.00', brand: 'tiger', imgUrl: 'https://s3-us-west-2.amazonaws.com/s.cdpn.io/881020/tiger04.png', description: 'Court-inspired everyday essential.' },
    { title: 'NMD_CS2 PRIMEKNIT', price: '£149.95', brand: 'adidas', imgUrl: 'https://s3-us-west-2.amazonaws.com/s.cdpn.io/881020/adidas04.png', description: 'Laceless design with premium knit.' },
    { title: 'MEXICO 66', price: '£75.00', brand: 'tiger', imgUrl: 'https://s3-us-west-2.amazonaws.com/s.cdpn.io/881020/tiger02.png', description: 'Iconic stripes and low-profile retro vibe.' },
    { title: 'STAN SMITH', price: '£74.95', brand: 'adidas', imgUrl: 'https://s3-us-west-2.amazonaws.com/s.cdpn.io/881020/adidas03.png', description: 'Timeless leather classic.' },
    { title: 'ALVARADO', price: '£70.00', brand: 'tiger', imgUrl: 'https://s3-us-west-2.amazonaws.com/s.cdpn.io/881020/tiger03.png', description: 'Everyday runner with a vintage soul.' },
  ];

  const data = Array.isArray(items) && items.length ? items : defaultItems.concat(defaultItems);

  const handleOpen = useCallback((item) => setSelected(item), []);
  const handleClose = useCallback(() => setSelected(null), []);
  const handleBuy = useCallback(() => {
    if (selected) {
      if (typeof onBuy === 'function') onBuy(selected);
      else alert(`Buying: ${selected.title} for ${selected.price}`);
    }
  }, [selected, onBuy]);

  // Close on ESC
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && handleClose();
    if (selected) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected, handleClose]);

  return (
    <div className={`shoe-grid ${className}`.trim()}>
      <ul className="shoe-grid-list">
        {data.map((item, idx) => (
          <li
            key={idx}
            className={item.brand}
            role="button"
            tabIndex={0}
            onClick={() => handleOpen(item)}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleOpen(item)}
            aria-label={`View details for ${item.title}`}
          >
            <div>
              <h2>{item.title}</h2>
              <p>{item.price}</p>
            </div>
            <img src={item.imgUrl} alt={item.alt || item.title} />
          </li>
        ))}
      </ul>

      {selected && (
        <div className="shoe-modal-overlay" onClick={handleClose}>
          <div
            className={`shoe-modal ${selected.brand}`}
            role="dialog"
            aria-modal="true"
            aria-label={`${selected.title} details`}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="shoe-modal-close" onClick={handleClose} aria-label="Close">×</button>

            <div className="modal-card">
              <div className="modal-text">
                <h2>{selected.title}</h2>
                <p className="modal-price">{selected.price}</p>
                {selected.description && <p className="modal-desc">{selected.description}</p>}
                <button className="buy-btn" onClick={handleBuy}>Buy now</button>
              </div>
              <img src={selected.imgUrl} alt={selected.alt || selected.title} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
