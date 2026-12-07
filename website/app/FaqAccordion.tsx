"use client";

import { trackFaqExpand } from "./pulse-events";

export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * Interactive FAQ accordion list that fires `faq_expand` only when a question opens.
 */
export function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <div className="space-y-4">
      {items.map((faq, index) => (
        <details
          key={faq.question}
          onToggle={(e) => {
            if (e.currentTarget.open) {
              trackFaqExpand({ question: faq.question, index: index + 1 });
            }
          }}
          className="glass-panel p-6 rounded-2xl border-white/5 group hover:border-white/10 transition-colors [&_summary::-webkit-details-marker]:hidden"
        >
          <summary className="flex items-center justify-between cursor-pointer list-none text-white font-semibold text-lg gap-4">
            <span>{faq.question}</span>
            <span className="material-symbols-outlined text-primary text-xl group-open:rotate-180 transition-transform flex-shrink-0">
              expand_more
            </span>
          </summary>
          <div className="mt-4 pt-4 border-t border-white/5 text-secondary text-sm leading-relaxed">
            <p>{faq.answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
