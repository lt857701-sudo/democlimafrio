import {
  COMPANY,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  NAV_LINKS,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from '../data/siteData';
import { BrandMark } from './BrandMark';

export function Footer() {
  const directWhatsApp = buildWhatsAppUrl(
    'Olá, ClimaFrio! Gostaria de falar com a equipe.'
  );

  return (
    <footer className="bg-navy-deep text-on-primary border-t border-primary-container/15 pb-24">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg pt-section-sm pb-gutter-lg">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pb-gutter-xl border-b border-primary-container/15">
          <div className="md:col-span-4 flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-sky-accent/15 text-sky-accent shrink-0"
                aria-hidden="true"
              >
                <BrandMark className="w-6 h-6" />
              </span>
              <span className="font-headline text-title-lg text-on-primary">
                CLIMAFRIO REFRIGERAÇÃO E CLIMATIZAÇÃO
              </span>
            </div>
            <p className="font-body text-body-md text-primary-container max-w-sm text-pretty">
              Seu conforto em boas mãos. Instalação, limpeza e manutenção de ar-condicionado e serviços de refrigeração.
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-title-md text-on-primary mb-1">
              Endereço
            </h3>
            <p className="font-body text-body-md text-primary-container">
              {COMPANY.addressLine1}
            </p>
            <p className="font-body text-body-md text-primary-container">
              {COMPANY.addressLine2}
            </p>
            <p className="font-body text-body-sm text-outline tabular-nums">
              {COMPANY.cep}
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-title-md text-on-primary mb-1">
              Contato
            </h3>
            <a
              href={directWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-body-md text-primary-container hover:text-sky-accent transition-colors tabular-nums"
            >
              WhatsApp: {WHATSAPP_DISPLAY}
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-body-md text-primary-container hover:text-sky-accent transition-colors"
            >
              Instagram: {INSTAGRAM_HANDLE}
            </a>
          </div>

          <div className="md:col-span-2 flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-title-md text-on-primary mb-1">
              Navegação
            </h3>
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-body text-body-md text-primary-container hover:text-sky-accent transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-sm text-center sm:text-left">
          <p className="font-body text-body-sm text-outline">
            © ClimaFrio Refrigeração e Climatização. Todos os direitos reservados.
          </p>
          <p className="font-body text-body-sm text-outline">
            São Gonçalo — Rio de Janeiro
          </p>
        </div>
      </div>
    </footer>
  );
}
