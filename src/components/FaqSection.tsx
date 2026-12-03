import { useState } from 'react';
import { FAQS } from '../data/siteData';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-surface py-section-sm md:py-section border-t border-outline-variant">
      <div className="max-w-4xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="text-center flex flex-col items-center gap-gutter-sm">
          <span className="font-label text-label-md text-secondary uppercase tracking-wider">
            Dúvidas Comuns
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Perguntas Frequentes
          </h2>
        </div>

        <div className="flex flex-col divide-y divide-outline-variant border-y border-outline-variant">
          {FAQS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question} className="py-4">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between gap-4 text-left py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-accent rounded-md cursor-pointer"
                >
                  <span className="font-headline text-title-md sm:text-title-lg text-on-surface">
                    {item.question}
                  </span>
                  <span
                    className={`material-symbols-outlined text-secondary shrink-0 transition-transform duration-state-change ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </button>
                {isOpen && (
                  <p className="font-body text-body-md text-on-surface-variant pt-2 pb-1 pr-8 text-pretty">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
