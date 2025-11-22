import React from 'react';
import './PCardExact.css';

const PCardExact = ({
  title = "22' Go-Van Edition",
  href = "#",
  image = {
    src: "https://cdn.prod.website-files.com/6512caf7865dd3d45d60b906/65ca3707e88de24d4e6a4e2f_6WMTfASHxwT3qSS5XHWbsLOvJcdFr095ywEGO1wg02k.webp",
    alt: "Product Image",
    srcSet: "https://cdn.prod.website-files.com/6512caf7865dd3d45d60b906/65ca3707e88de24d4e6a4e2f_6WMTfASHxwT3qSS5XHWbsLOvJcdFr095ywEGO1wg02k-p-500.webp 500w, https://cdn.prod.website-files.com/6512caf7865dd3d45d60b906/65ca3707e88de24d4e6a4e2f_6WMTfASHxwT3qSS5XHWbsLOvJcdFr095ywEGO1wg02k-p-800.webp 800w"
  },
  price = {
    from: "prices from",
    amount: "174,089 CAD",
    year: "(model year 2025)*"
  },
  specs = [
    {
      icon: (
        <svg width="100%" height="100%" viewBox="0 0 57 57" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M52.1765 47.5916V21.1528C52.1765 18.4979 50.0243 16.3457 47.3694 16.3457H37.7553C35.1004 16.3457 32.9482 18.4979 32.9482 21.1528V47.5916" stroke="currentColor" strokeWidth="2.56563" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M25.737 47.5915V28.3633H8.91232C7.58488 28.3633 6.50879 29.4394 6.50879 30.7668V47.5915" stroke="currentColor" strokeWidth="2.56563" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M8.91232 28.3633H52.1758V35.5739H6.50879V30.7668C6.50879 29.4394 7.58489 28.3633 8.91232 28.3633Z" stroke="currentColor" strokeWidth="2.56563" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M25.7368 33.1703V30.7668C25.7368 29.4394 26.8129 28.3633 28.1403 28.3633H49.7721C51.0995 28.3633 52.1756 29.4394 52.1756 30.7668V33.1703C52.1756 34.4978 51.0995 35.5739 49.7721 35.5739H28.1403C26.8129 35.5739 25.7368 34.4978 25.7368 33.1703Z" fill="currentColor"/>
        </svg>
      ),
      value: "2-3 opt."
    },
    {
      icon: (
        <svg width="100%" height="100%" viewBox="0 0 56 57" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M41.3928 16.9518C44.2158 16.9518 46.5043 14.5926 46.5043 11.6825C46.5043 8.77226 44.2158 6.41309 41.3928 6.41309C38.5698 6.41309 36.2812 8.77226 36.2812 11.6825C36.2812 14.5926 38.5698 16.9518 41.3928 16.9518Z" fill="currentColor"/>
          <path d="M26.608 34.2893C26.3607 33.7227 26.2233 33.1278 26.2508 32.5328C23.9423 31.7679 21.3316 30.918 18.8583 30.0681C17.2644 29.5299 15.5056 30.2948 14.7636 31.8529L8.16803 45.7629C7.34359 47.491 8.03062 49.5874 9.70698 50.4373C10.1742 50.6923 10.6963 50.8056 11.191 50.8056C12.4551 50.8056 13.6368 50.0974 14.2414 48.8509L19.5728 37.6606C20.8919 38.1138 22.5408 38.6521 24.1897 39.1904C26.3607 39.8986 28.1195 40.4652 29.4111 40.8618C29.4661 40.8902 29.5211 40.8902 29.6035 40.9185L26.608 34.2893ZM40.2113 18.6795C38.48 17.9713 36.5013 18.8495 35.8143 20.6626C34.4127 24.4021 33.3135 27.2635 32.4616 29.5015C32.9287 29.8698 33.3135 30.3798 33.5883 30.9464L36.6387 37.7172C37.7655 34.6859 40.3762 27.7734 42.1075 23.2123C42.7946 21.3992 41.9426 19.3878 40.2113 18.6795Z" fill="currentColor"/>
          <path d="M36.0891 51.0332L28.1745 33.5536C27.6798 32.4488 28.147 31.1739 29.1913 30.664C30.2631 30.154 31.4997 30.6356 31.9944 31.7122L39.909 49.1917L36.0891 51.0332Z" fill="currentColor"/>
          <path d="M48.1813 21.5697L43.7293 23.8927C43.7293 23.8644 43.7293 23.8644 43.7568 23.8361C44.2515 22.5329 44.224 21.0881 43.6744 19.7849C43.5919 19.5583 43.482 19.36 43.3721 19.1617L46.2851 17.6318L48.1813 21.5697Z" fill="currentColor"/>
        </svg>
      ),
      value: "4-6 opt."
    },
    {
      icon: (
        <svg width="100%" height="100%" viewBox="0 0 57 57" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M47.167 47.3896V48.6678H48.4452V47.3896H47.167ZM36.4041 34.8192C35.905 34.32 35.0957 34.32 34.5965 34.8192C34.0974 35.3183 34.0974 36.1276 34.5965 36.6268L36.4041 34.8192ZM45.8888 33.3897V47.3896H48.4452V33.3897H45.8888ZM47.167 46.1115H33.167V48.6678H47.167V46.1115ZM48.0708 46.4858L36.4041 34.8192L34.5965 36.6268L46.2632 48.2935L48.0708 46.4858Z" fill="currentColor"/>
          <path d="M9.83301 47.3896H8.55484V48.6678H9.83301V47.3896ZM22.4035 36.6268C22.9026 36.1276 22.9026 35.3183 22.4035 34.8192C21.9043 34.32 21.095 34.32 20.5959 34.8192L22.4035 36.6268ZM8.55484 33.3897V47.3896H11.1112V33.3897H8.55484ZM9.83301 48.6678H23.833V46.1115H9.83301V48.6678ZM10.7368 48.2935L22.4035 36.6268L20.5959 34.8192L8.92921 46.4858L10.7368 48.2935Z" fill="currentColor"/>
          <path d="M47.167 10.0557H48.4452V8.7775H47.167V10.0557ZM34.5965 20.8185C34.0974 21.3177 34.0974 22.127 34.5965 22.6261C35.0957 23.1253 35.905 23.1253 36.4041 22.6261L34.5965 20.8185ZM48.4452 24.0557V10.0557H45.8888V24.0557H48.4452ZM47.167 8.7775H33.167V11.3338H47.167V8.7775ZM46.2632 9.15186L34.5965 20.8185L36.4041 22.6261L48.0708 10.9595L46.2632 9.15186Z" fill="currentColor"/>
          <path d="M9.83301 10.0557V8.7775H8.55484V10.0557H9.83301ZM20.5959 22.6261C21.095 23.1253 21.9043 23.1253 22.4035 22.6261C22.9026 22.127 22.9026 21.3177 22.4035 20.8185L20.5959 22.6261ZM11.1112 24.0557V10.0557H8.55484V24.0557H11.1112ZM9.83301 11.3338H23.833V8.7775H9.83301V11.3338ZM8.92921 10.9595L20.5959 22.6261L22.4035 20.8185L10.7368 9.15186L8.92921 10.9595Z" fill="currentColor"/>
        </svg>
      ),
      value: "132",
      unit: "FT³"
    }
  ],
  themeColor = "#758d72",
  backgroundColor = "#f4f1e7",
  buttonText = "Data sheet",
  badge = null,
  usOnly = false,
  onCardClick = () => {},
  className = "",
  // Clip shape fine-tuning (subtle asymmetry)
  clipCutX = 200,   // where the top horizontal segment ends (bigger = less diagonal)
  clipDiagX = 40,   // x coordinate of the diagonal end point on the left side
  clipDiagY = 80    // y coordinate of the diagonal end point (smaller = shorter diagonal)
}) => {
  const cardStyle = {
    '--theme-color': themeColor,
    '--bg-color': backgroundColor
  };

  const ArrowIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="100%"
      height="100%"
      viewBox="0 0 64 25"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      role="img"
    >
      <g id="Group">
        <path
          id="Vector"
          d="M44.6094 24.2294H39.0693C39.0693 20.4112 41.2853 17.1385 44.6094 14.9566L0.842102 14.9594V9.5021H44.6094C41.2853 7.32028 39.0693 4.04755 39.0693 0.22937H44.6094C44.6094 5.13846 52.3657 10.0476 64 10.0476V14.9566C52.3657 14.9566 44.6094 19.3203 44.6094 24.2294Z"
          fill="currentColor"
        />
      </g>
    </svg>
  );

  const clipPathOuterId = `card-clip-path-outer-${React.useId()}`;
  const clipPathInnerId = `card-clip-path-inner-${React.useId()}`;
  // Exact background path (normalized later) for perfectly matching clip shape
  const clipPathD = "M624,0H162.4a48,48,0,0,0-30.76,11.15L17.25,106.61A48,48,0,0,0,0,143.46H672V48A48,48,0,0,0,624,0Z";

  // Measure wrapper to compute ~2px inset in objectBoundingBox units
  const wrapperRef = React.useRef(null);
  const [clipGeom, setClipGeom] = React.useState({ tx: 0, ty: 0, s: 1 });
  React.useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      const w = Math.max(rect.width, 1);
      const h = Math.max(rect.height, 1);
      // uniform scale with ~2px inset on each side
      const insetPx = 2;
      const s = Math.min((w - insetPx * 2) / 672, (h - insetPx * 2) / 143.46);
      const tx = (w - 672 * s) / 2;
      const ty = (h - 143.46 * s) / 2;
      setClipGeom({ tx, ty, s });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <>
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          {/* Outer clip (reference): matches background shape */}
          <clipPath id={clipPathOuterId} clipPathUnits="userSpaceOnUse">
            {(() => {
              const el = wrapperRef.current;
              if (!el) {
                return <path d={clipPathD} />;
              }
              const rect = el.getBoundingClientRect();
              const scale = Math.min(rect.width / 672, rect.height / 143.46);
              const tx = (rect.width - 672 * scale) / 2;
              const ty = (rect.height - 143.46 * scale) / 2;
              const transform = `translate(${tx}, ${ty}) scale(${scale})`;
              return <path d={clipPathD} transform={transform} />;
            })()}
          </clipPath>

          {/* Inner clip: same shape as background but with pixel-based inset for perfect alignment */}
          <clipPath id={clipPathInnerId} clipPathUnits="userSpaceOnUse">
            {(() => {
              const el = wrapperRef.current;
              if (!el) {
                // Fallback: use the original path
                return <path d={clipPathD} />;
              }
              const rect = el.getBoundingClientRect();
              const inset = 1; // 1px inset
              // Create inset version by scaling and translating
              const scale = Math.max((rect.width - 2 * inset) / 672, (rect.height - 2 * inset) / 143.46);
              const tx = inset;
              const ty = inset;
              const transform = `translate(${tx}, ${ty}) scale(${scale})`;
              return <path d={clipPathD} transform={transform} />;
            })()}
          </clipPath>
        </defs>
      </svg>
      <div 
        role="listitem"
        className={`swiper-slide slider-2_swiper-slide w-dyn-item ${className}`}
        style={cardStyle}
      >
        <a
          href={href}
          className="slider-2_item-card w-inline-block"
          onClick={(e) => {
            e.preventDefault();
            onCardClick();
          }}
        >
          <div
            className="slider-2_card-top is-caravan-motorise-slider"
            style={{ color: themeColor }}
          >
            <div className="slider-2_card-image-info-wrapper">
              <div
                ref={wrapperRef}
                className="slider-2_image-wrapper"
                style={{ clipPath: `url(#${clipPathInnerId})`, WebkitClipPath: `url(#${clipPathInnerId})` }}
              >
                <div className="slider-2_image-mask is-cards">
                  <img
                    src={image.src}
                    loading="lazy"
                    alt={image.alt}
                    sizes="100vw"
                    srcSet={image.srcSet}
                    className="slider-2_model-image is-active"
                  />
                </div>
              </div>
              
              <div
                className="slider-2_card-grid"
                style={{
                  backgroundColor: themeColor,
                  borderColor: themeColor
                }}
              >
                {specs.map((spec, index) => (
                  <div
                    key={index}
                    className="slider-2_card-grid-item is-caravane-motorise-slider"
                    style={{ backgroundColor: backgroundColor }}
                  >
                    <div className="slider-2_card-grid-item-icon w-embed">
                      {spec.icon}
                    </div>
                    <div className={`z-index-${index + 1}`}>
                      {spec.value}
                    </div>
                    {spec.unit && (
                      <div className="z-index-2">
                        <span>{spec.unit}</span>
                      </div>
                    )}
                    <div
                      className="slider-2_card-grid-item-bg is-active"
                      style={{ backgroundColor: backgroundColor }}
                    />
                  </div>
                ))}
              </div>
            </div>
            
            <div className="slider-2_text-wrapper is-caravan-motorise-slider">
              <h3 className="slider-2_card-heading">{title}</h3>
              
              <div className="slider-2_price-wrapper">
                <div className="slider-2_price-text">{price.from}</div>
                <div className="slider-2_price-text">{price.amount}</div>
                <div className="slider-2_price-text">{price.year}</div>
              </div>
              
              {usOnly && (
                <div className="slider-2_price-text hide-on-load">
                  ONLY SOLD IN CANADA
                </div>
              )}
            </div>
            
            {badge && usOnly && (
              <div className="slider-2_card-badge-wrapper hide-on-load">
                <img
                  src={badge}
                  loading="lazy"
                  alt=""
                  className="badge-image"
                />
              </div>
            )}
          </div>
          
          <div className="slider-2_card-buttom-wrapper">
            <div
              className="button is-white is-caravan-motorise-slider"
              style={{ color: themeColor }}
            >
              <div>{buttonText}</div>
              <div className="button_arrow-icon is-active w-embed">
                <ArrowIcon />
              </div>
            </div>
          </div>
          
          <div
            className="slider-2_cards-background is-active"
            style={{ color: backgroundColor }}
          >
            <div className="slider-2_card-background-shape w-embed">
              <svg
                height="100%"
                width="100%"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 672 143.46"
              >
                <g id="Layer_2" data-name="Layer 2">
                  <g id="Layer_1-2" data-name="Layer 1">
                    <path
                      className="cls-1"
                      d="M624,0H162.4a48,48,0,0,0-30.76,11.15L17.25,106.61A48,48,0,0,0,0,143.46H672V48A48,48,0,0,0,624,0Z"
                      fill="currentcolor"
                    />
                  </g>
                </g>
              </svg>
            </div>
            
            <div className="slider-2_background-center">
              <div className="slider-2_card-background-fill-shape w-embed">
                <svg
                  width="100%"
                  height="100%"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g id="Layer_2" data-name="Layer 2">
                    <g id="Layer_1-2" data-name="Layer 1">
                      <rect
                        className="cls-1"
                        width="100%"
                        height="100%"
                        fill="currentcolor"
                      />
                    </g>
                  </g>
                </svg>
              </div>
            </div>
            
            <div className="slider-2_card-background-shape w-embed">
              <svg
                height="100%"
                width="100%"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 672 80"
              >
                <g id="Layer_2" data-name="Layer 2">
                  <g id="Layer_1-2" data-name="Layer 1">
                    <path
                      className="cls-1"
                      d="M80,80H592A80,80,0,0,0,672,0H0A80,80,0,0,0,80,80Z"
                      fill="currentcolor"
                    />
                  </g>
                </g>
              </svg>
            </div>
          </div>
        </a>
      </div>
    </>
  );
};

export default PCardExact;
