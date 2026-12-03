import { SITE_IMAGES } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  return (
    <section id="sobre" className="bg-surface py-section-sm md:py-section">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6">
          <div className="rounded-xl overflow-hidden border border-outline-variant aspect-[4/3] bg-surface-container">
            <ResilientImage
              src={SITE_IMAGES.sobre}
              alt="Sala residencial moderna e climatizada pela ClimaFrio Refrigeração em São Gonçalo"
              fallbackIcon="ac_unit"
              fallbackLabel="ClimaFrio Refrigeração e Climatização"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col gap-gutter-md">
          <span className="font-label text-label-md text-secondary uppercase tracking-wider">
            Conheça a ClimaFrio
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Nosso compromisso é com seu conforto.
          </h2>

          <div className="flex flex-col gap-gutter-md max-w-prose">
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              A ClimaFrio Refrigeração e Climatização atua com serviços de instalação, limpeza e manutenção de ar-condicionado e refrigeração em São Gonçalo.
            </p>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Acreditamos que um bom serviço vai além de fazer o equipamento funcionar. O cuidado durante a execução, a organização do ambiente e a atenção com cada cliente também fazem parte de um trabalho bem realizado.
            </p>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Por isso, valorizamos a qualidade do atendimento, o capricho nos detalhes e a satisfação de quem confia em nosso trabalho.
            </p>
            <p className="font-headline text-title-md text-on-surface pt-1">
              CLIMAFRIO — Conforto, cuidado e qualidade em cada serviço.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
