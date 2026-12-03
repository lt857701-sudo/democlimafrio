import { SITE_IMAGES, buildWhatsAppUrl } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

export function FinalCtaSection() {
  const whatsappUrl = buildWhatsAppUrl(
    'Olá, ClimaFrio! Gostaria de falar sobre instalação ou manutenção de ar-condicionado.'
  );

  return (
    <section className="bg-surface pb-section-sm md:pb-section">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg">
        <div className="relative rounded-xl overflow-hidden bg-navy-deep min-h-[380px] flex items-center">
          <ResilientImage
            src={SITE_IMAGES.sobre}
            alt="Ambiente residencial climatizado com ar-condicionado instalado pela ClimaFrio"
            fallbackIcon="ac_unit"
            fallbackLabel="ClimaFrio Refrigeração e Climatização"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-navy-deep/95 via-navy-deep/85 to-navy-deep/45"
            aria-hidden="true"
          />

          <div className="relative z-10 p-gutter-lg md:p-gutter-xl lg:p-14 max-w-2xl flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-sky-accent uppercase tracking-wider">
              Precisando de instalação ou manutenção?
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary text-balance">
              Conte com a ClimaFrio para cuidar do seu conforto.
            </h2>
            <p className="font-body text-body-lg text-primary-container text-pretty">
              Está precisando instalar um ar-condicionado, fazer uma limpeza ou resolver um problema no seu equipamento? Entre em contato, explique o que precisa e solicite seu orçamento. Nossa equipe está pronta para entender sua necessidade.
            </p>
            <div className="pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 sm:px-gutter-lg py-3.5 rounded-full bg-secondary text-on-secondary font-label text-label-md sm:text-label-lg hover:bg-sky-accent hover:text-navy-deep transition-all duration-state-change ease-state-change hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-accent whitespace-nowrap min-h-[48px]"
              >
                <span>Falar com a ClimaFrio pelo WhatsApp</span>
                <span
                  className="material-symbols-outlined shrink-0"
                  style={{ fontSize: '20px' }}
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
