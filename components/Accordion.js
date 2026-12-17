'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';

export default function Accordion({ items }) {
  const [openId, setOpenId] = useState(items[0]?.id || null);

  return (
    <div className="accordion-list" data-reveal="">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="accordion-item">
            <button
              type="button"
              className="accordion-trigger"
              aria-expanded={isOpen}
              aria-controls={`${item.id}-panel`}
              id={`${item.id}-btn`}
              onClick={() => setOpenId(isOpen ? null : item.id)}
            >
              <span>{item.question}</span>
              <Plus className="accordion-plus" aria-hidden="true" />
            </button>
            <div
              id={`${item.id}-panel`}
              role="region"
              aria-labelledby={`${item.id}-btn`}
              className={`accordion-panel ${isOpen ? 'is-open' : ''}`}
            >
              <div className="accordion-inner">
                <p>{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
