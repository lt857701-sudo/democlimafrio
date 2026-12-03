import { SITE_IMAGES, buildWhatsAppUrl } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

export function EquipmentCareSection() {
  const evaluationUrl = buildWhatsAppUrl(
    'Olá, ClimaFrio! Gostaria de solicitar uma avaliação para instalação de ar-condicionado.'
  );

  return (
    <section className="bg-surface py-section-sm md:py-section">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-gutter-md order-2 lg:order-1">
          <span className="font-label text-label-md text-secondary uppercase tracking-wider">
            Cada detalhe importa
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Instalação bem executada. Ambiente bem cuidado.
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            Um serviço de instalação exige atenção desde o posicionamento do equipamento até a finalização.
          </p>
          <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
            Trabalhamos com cuidado para entregar um serviço organizado, com atenção ao acabamento e ao funcionamento do aparelho.
          </p>
          <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
            Seja em sua residência ou estabelecimento, conte com a ClimaFrio para avaliar sua necessidade.
          </p>

          <div className="pt-2">
            <a
              href={evaluationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-secondary text-on-secondary font-label text-label-lg hover:bg-navy-deep transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-accent whitespace-nowrap"
            >
              <span>Solicitar uma avaliação</span>
              <span
                className="material-symbols-outlined"
                style={{ fontSize: '20px' }}
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 order-1 lg:order-2">
          <div className="rounded-xl overflow-hidden border border-outline-variant aspect-[4/3] bg-surface-container shadow-sm">
            <ResilientImage
              src={SITE_IMAGES.manutencao}
              alt="Especialista verificando pressão e acabamento técnico de equipamento de climatização"
              fallbackIcon="engineering"
              fallbackLabel="Instalação e cuidado com seu equipamento"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
