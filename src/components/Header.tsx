import { useState } from 'react';
import { COMPANY, NAV_LINKS, buildWhatsAppUrl } from '../data/siteData';
import { BrandMark } from './BrandMark';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('#inicio');

  const headerQuoteUrl = buildWhatsAppUrl(
    'Olá, ClimaFrio! Gostaria de solicitar um orçamento.'
  );

  const handleNavClick = (href: string) => {
    setActiveNav(href);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-sm border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg h-16 md:h-20 flex items-center justify-between gap-6">
        {/* Logotipo ClimaFrio */}
        <a
          href="#inicio"
          onClick={() => handleNavClick('#inicio')}
          className="flex items-center gap-gutter-sm shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-accent rounded-md p-1 whitespace-nowrap"
        >
          <span
            className="inline-flex items-center justify-center w-9 h-9 md:w-10 md:h-10 rounded-lg bg-navy-deep text-sky-accent shrink-0"
            aria-hidden="true"
          >
            <BrandMark className="w-6 h-6" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-headline text-title-md text-on-surface tracking-tight whitespace-nowrap">
              {COMPANY.shortName}
            </span>
            <span className="font-label text-label-sm text-secondary tracking-widest uppercase whitespace-nowrap">
              {COMPANY.subtitle}
            </span>
          </span>
        </a>

        {/* Menu Desktop */}
        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-5 xl:gap-gutter-lg">
          {NAV_LINKS.map((item) => {
            const isActive = activeNav === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => handleNavClick(item.href)}
                className={`font-label text-label-md xl:text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0 hover:underline underline-offset-4 ${
                  isActive
                    ? 'text-on-surface'
                    : 'text-on-surface-variant hover:text-secondary'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Ação Header + Menu Mobile */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          <a
            href={headerQuoteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-5 py-2.5 md:py-3 rounded-full bg-secondary text-on-secondary font-label text-label-md xl:text-label-lg hover:bg-navy-deep transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-accent whitespace-nowrap shrink-0"
          >
            <span>Solicitar orçamento</span>
          </a>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container-low text-on-surface hover:bg-surface-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-accent"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Menu Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden border-t border-outline-variant bg-surface px-gutter-md py-gutter-lg"
        >
          <nav aria-label="Navegação mobile" className="flex flex-col gap-gutter-md">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => handleNavClick(item.href)}
                className="font-label text-label-lg text-on-surface-variant hover:text-secondary py-1.5"
              >
                {item.label}
              </a>
            ))}
            <a
              href={headerQuoteUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-secondary text-on-secondary hover:bg-navy-deep transition-colors duration-state-change font-label text-label-lg mt-2 whitespace-nowrap"
            >
              <span>Solicitar orçamento pelo WhatsApp</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
