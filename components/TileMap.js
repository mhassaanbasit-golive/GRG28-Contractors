'use client';

import { useEffect, useState } from 'react';
import {
  HOME_STATE_CODE,
  SERVED_CODES,
  SERVED_STATE_NAMES,
  STATE_NAMES,
  TILE_MAP_COORDS,
} from '@/data/states';

export default function TileMap({
  served = SERVED_CODES,
  home = HOME_STATE_CODE,
  large = false,
}) {
  const [activeCode, setActiveCode] = useState(null);
  const [isPhone, setIsPhone] = useState(false);

  useEffect(() => {
    const check = () => setIsPhone(window.innerWidth <= 640);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const servedSet = new Set(served);

  const getLabel = (code) => {
    const fullName = STATE_NAMES[code] || code;
    return code === home ? `${fullName}, home state` : fullName;
  };

  return (
    <div style={{ display: 'grid', gap: '20px' }}>
      <div
        className="tile-map-wrap"
        role="img"
        aria-label="Map of states where GRG 28 Contractors has completed projects"
        onMouseLeave={() => setActiveCode(null)}
      >
        <div
          className={`tile-map-grid ${large ? 'is-large' : ''}`}
          data-stagger=""
        >
          {TILE_MAP_COORDS.map(({ code, col, row }) => {
            const isHome = code === home;
            const isServed = servedSet.has(code);
            const interactive = isServed || isHome;
            const showTip = activeCode === code && interactive;

            return (
              <div
                key={code}
                style={{
                  gridColumnStart: col + 1,
                  gridRowStart: row + 1,
                  position: 'relative',
                }}
              >
                <button
                  type="button"
                  className={`map-tile ${isHome ? 'is-home' : isServed ? 'is-served' : ''}`}
                  style={{ width: '100%', height: '100%' }}
                  tabIndex={interactive && !isPhone ? 0 : -1}
                  aria-label={interactive ? getLabel(code) : STATE_NAMES[code] || code}
                  onMouseEnter={() => interactive && setActiveCode(code)}
                  onFocus={() => interactive && setActiveCode(code)}
                  onBlur={() => setActiveCode(null)}
                  onClick={() => interactive && setActiveCode(code === activeCode ? null : code)}
                >
                  {code}
                </button>
                {showTip && (
                  <div className="map-tooltip" role="status">
                    {getLabel(code)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <p className="text-small" style={{ color: 'var(--slate)', maxWidth: '62ch' }}>
        {SERVED_STATE_NAMES.join(', ')}.
      </p>
    </div>
  );
}
