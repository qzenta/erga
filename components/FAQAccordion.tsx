"use client";

import { useState } from "react";

type Faq = { q: string; a: string };


export default function FAQAccordion({ faqs }: { faqs: Faq[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="divide-y divide-gold/20 border border-gold/20">
      {faqs.map((faq, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-gold/5 transition-colors"
            >
              <span className="font-serif text-lg text-navy">{faq.q}</span>
              <span
                className="flex-shrink-0 text-gold transition-transform duration-300"
                style={{ transform: isOpen ? "rotate(45deg)" : "none" }}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                >
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </span>
            </button>
            {isOpen && (
              <div className="px-6 pb-6 text-navy/80 leading-relaxed border-t border-gold/10 pt-4 bg-gold/5">
                {faq.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
