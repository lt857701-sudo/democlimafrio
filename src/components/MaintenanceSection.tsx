import { SITE_IMAGES, buildWhatsAppUrl } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

export function MaintenanceSection() {
  const scheduleUrl = buildWhatsAppUrl(
    'Olá, ClimaFrio! Gostaria de agendar limpeza ou manutenção para o meu ar-condicionado.'
  );

  return (
    <section className="bg-surface-container-low py-section-sm md:py-section">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6">
          <div className="rounded-xl overflow-hidden border border-outline-variant aspect-[4/3] bg-surface-container shadow-sm">
            <ResilientImage
              src={SITE_IMAGES.limpeza}
              alt="Higienização completa de ar-condicionado split com proteção do ambiente"
              fallbackIcon="cleaning_services"
              fallbackLabel="Limpeza e Manutenção ClimaFrio"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col gap-gutter-md">
          <span className="font-label text-label-md text-secondary uppercase tracking-wider">
            Cuide do seu ar-condicionado
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Seu aparelho também precisa de atenção.
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            A limpeza e a manutenção são importantes para conservar o equipamento e identificar possíveis problemas de funcionamento.
          </p>
          <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
            Não espere que uma pequena falha se transforme em um transtorno maior.
          </p>
          <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
            Entre em contato com a ClimaFrio e consulte as opções de atendimento para seu aparelho.
          </p>

          <div className="pt-2">
            <a
              href={scheduleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-secondary text-on-secondary font-label text-label-lg hover:bg-navy-deep transition-all duration-state-change ease-state-change hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-accent whitespace-nowrap"
            >
              <span>Agendar pelo WhatsApp</span>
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
      </div>
    </section>
  );
}
