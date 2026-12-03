import { useState, type FormEvent } from 'react';
import {
  GOOGLE_RATING,
  SITE_IMAGES,
  buildWhatsAppUrl,
  formatBrazilPhone,
  isValidBrazilPhone,
  triggerWhatsAppNavigation,
} from '../data/siteData';
import { ResilientImage } from './ResilientImage';

const HERO_SERVICES = [
  'Instalação de ar-condicionado',
  'Limpeza e higienização',
  'Manutenção e reparos',
  'Refrigeração',
] as const;

const HERO_CHIPS = [
  { icon: 'ac_unit', label: 'Instalação', service: 'Instalação de ar-condicionado' },
  { icon: 'cleaning_services', label: 'Limpeza', service: 'Limpeza e higienização' },
  { icon: 'build', label: 'Manutenção', service: 'Manutenção e reparos' },
] as const;

export function HeroSection() {
  const [nome, setNome] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [servico, setServico] = useState<string>('Instalação de ar-condicionado');
  const [error, setError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedText, setSubmittedText] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const heroPrimaryUrl = buildWhatsAppUrl(
    'Olá, ClimaFrio! Gostaria de solicitar um orçamento pelo WhatsApp.'
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanNome = nome.trim();
    const cleanPhone = whatsapp.trim();

    if (cleanNome.length < 2) {
      setError('Informe seu nome para continuar.');
      return;
    }
    if (!isValidBrazilPhone(cleanPhone)) {
      setError('Informe um WhatsApp válido com DDD (ex: (21) 99918-7855).');
      return;
    }

    setError(null);
    const lines = [
      'Olá, ClimaFrio! Gostaria de solicitar um orçamento:',
      `• Nome: ${cleanNome}`,
      `• WhatsApp: ${cleanPhone}`,
      `• Serviço: ${servico}`,
    ];
    const message = lines.join('\n');
    const url = triggerWhatsAppNavigation(message);
    setSubmittedText(message);
    setSubmittedUrl(url);
    setCopied(false);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(submittedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="inicio"
      className="bg-surface pt-gutter-md pb-gutter-lg md:pt-gutter-lg md:pb-gutter-xl"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg">
        <div className="relative rounded-xl overflow-hidden bg-surface-container min-h-[600px] md:min-h-[640px] flex items-end">
          <ResilientImage
            src={SITE_IMAGES.hero}
            alt="Técnico da ClimaFrio realizando instalação cuidadosa de ar-condicionado split em São Gonçalo"
            fallbackIcon="ac_unit"
            fallbackLabel="ClimaFrio Refrigeração e Climatização"
            className="absolute inset-0 w-full h-full object-cover object-[76%_15%] lg:object-[68%_15%]"
          />

          {/* Degradê curto apenas atrás dos textos na base */}
          <div
            className="lg:hidden absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-navy-deep/95 via-navy-deep/70 to-transparent pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="hidden lg:block absolute bottom-0 left-0 w-[58%] h-[62%] bg-[radial-gradient(ellipse_at_bottom_left,rgba(8,42,77,0.92)_0%,rgba(8,42,77,0.65)_48%,rgba(8,42,77,0)_76%)] pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 w-full p-6 sm:p-gutter-lg md:p-gutter-xl lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
            {/* Conteúdo Principal (Inferior Esquerdo) */}
            <div className="lg:col-span-7 flex flex-col gap-3 sm:gap-gutter-md pt-56 sm:pt-52 lg:pt-0">
              <span className="inline-flex self-start px-3 py-1 rounded-full bg-navy-deep/90 font-label text-label-sm text-sky-accent uppercase tracking-wider">
                Refrigeração e Climatização em São Gonçalo
              </span>

              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary text-balance">
                Seu conforto merece um serviço bem feito.
              </h1>

              <p className="font-body text-body-md text-on-primary max-w-xl text-pretty">
                Instalação, limpeza e manutenção de ar-condicionado com atenção aos detalhes, cuidado com seu ambiente e compromisso com a qualidade.
              </p>

              {/* Botões CTA */}
              <div className="flex flex-wrap items-center gap-3 sm:gap-gutter-md pt-1">
                <a
                  href={heroPrimaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-gutter-lg py-3.5 rounded-full bg-secondary text-on-secondary font-label text-label-md sm:text-label-lg hover:bg-sky-accent hover:text-navy-deep transition-all duration-state-change ease-state-change hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-accent whitespace-nowrap min-h-[46px]"
                >
                  <span>Solicitar orçamento pelo WhatsApp</span>
                  <span
                    className="material-symbols-outlined shrink-0"
                    style={{ fontSize: '20px' }}
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </a>

                <a
                  href="#servicos"
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-gutter-lg py-3.5 rounded-full bg-surface text-on-surface font-label text-label-md sm:text-label-lg hover:bg-surface-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-accent whitespace-nowrap min-h-[46px]"
                >
                  <span>Ver soluções</span>
                </a>
              </div>
            </div>

            {/* Coluna Direita: Seleção rápida + Card de Solicitação Rápida */}
            <div className="hidden lg:flex lg:col-span-5 flex-col items-end gap-gutter-md">
              <div className="flex flex-wrap justify-end gap-gutter-sm max-w-sm">
                {HERO_CHIPS.map((chip) => {
                  const selected = servico === chip.service && !submittedUrl;
                  return (
                    <button
                      key={chip.label}
                      type="button"
                      onClick={() => {
                        setServico(chip.service);
                        setSubmittedUrl(null);
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-label text-label-sm shadow-sm transition-colors duration-state-change cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-accent ${
                        selected
                          ? 'bg-secondary text-on-secondary'
                          : 'bg-surface/95 text-on-surface hover:bg-surface-container'
                      }`}
                    >
                      <span
                        className={`material-symbols-outlined ${
                          selected ? 'text-sky-accent' : 'text-secondary'
                        }`}
                        style={{ fontSize: '16px' }}
                        aria-hidden="true"
                      >
                        {chip.icon}
                      </span>
                      <span>{chip.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Card de Solicitação Rápida */}
              <div className="bg-surface/95 rounded-xl p-gutter-lg border border-outline-variant shadow-lg max-w-sm w-full flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <h2 className="font-headline text-title-lg text-on-surface">
                    Solicite um Orçamento
                  </h2>
                  <span
                    className="inline-flex items-center gap-1 text-secondary font-label text-label-sm tabular-nums"
                    aria-label={`Nota ${GOOGLE_RATING} de 5 no Google`}
                  >
                    <span
                      className="material-symbols-outlined material-symbols-filled text-tech-blue"
                      style={{ fontSize: '16px' }}
                      aria-hidden="true"
                    >
                      star
                    </span>
                    {GOOGLE_RATING}
                  </span>
                </div>

                {submittedUrl ? (
                  <div className="flex flex-col gap-gutter-sm" role="status">
                    <div className="rounded-lg bg-secondary-container p-3 flex items-start gap-2.5 text-on-secondary-container">
                      <span
                        className="material-symbols-outlined material-symbols-filled text-secondary shrink-0"
                        style={{ fontSize: '20px' }}
                        aria-hidden="true"
                      >
                        check_circle
                      </span>
                      <div className="text-body-sm">
                        <p className="font-semibold">Mensagem pronta para envio!</p>
                        <p className="text-on-surface-variant mt-0.5">
                          Clique abaixo para iniciar a conversa no WhatsApp.
                        </p>
                      </div>
                    </div>

                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-3 rounded-full bg-secondary text-on-secondary font-label text-label-md hover:bg-navy-deep transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-accent whitespace-nowrap"
                    >
                      <span>Abrir WhatsApp agora</span>
                      <span
                        className="material-symbols-outlined"
                        style={{ fontSize: '18px' }}
                        aria-hidden="true"
                      >
                        open_in_new
                      </span>
                    </a>

                    <div className="flex items-center justify-between gap-2 pt-1">
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="font-label text-label-sm text-secondary hover:text-navy-deep transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {copied ? 'Mensagem copiada!' : 'Copiar mensagem'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setSubmittedUrl(null)}
                        className="font-label text-label-sm text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Editar dados
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-sm" noValidate>
                    <label className="flex flex-col gap-1">
                      <span className="font-label text-label-sm text-on-surface-variant">
                        Nome
                      </span>
                      <input
                        id="hero-nome"
                        type="text"
                        required
                        value={nome}
                        onChange={(e) => {
                          setNome(e.target.value);
                          if (error) setError(null);
                        }}
                        placeholder="Seu nome"
                        className="w-full rounded-md border border-outline-variant bg-surface px-3 py-2 font-body text-body-sm text-on-surface placeholder:text-outline focus:border-tech-blue focus:ring-2 focus:ring-sky-accent focus:outline-none"
                      />
                    </label>
                    <label className="flex flex-col gap-1">
                      <span className="font-label text-label-sm text-on-surface-variant">
                        WhatsApp
                      </span>
                      <input
                        id="hero-whatsapp"
                        type="tel"
                        inputMode="numeric"
                        required
                        value={whatsapp}
                        onChange={(e) => {
                          setWhatsapp(formatBrazilPhone(e.target.value));
                          if (error) setError(null);
                        }}
                        placeholder="(21) 99918-7855"
                        className="w-full rounded-md border border-outline-variant bg-surface px-3 py-2 font-body text-body-sm text-on-surface placeholder:text-outline focus:border-tech-blue focus:ring-2 focus:ring-sky-accent focus:outline-none tabular-nums"
                      />
                    </label>
                    <label className="flex flex-col gap-1">
                      <span className="font-label text-label-sm text-on-surface-variant">
                        O que precisa
                      </span>
                      <select
                        id="hero-servico"
                        value={servico}
                        onChange={(e) => setServico(e.target.value)}
                        className="w-full rounded-md border border-outline-variant bg-surface px-3 py-2 font-body text-body-sm text-on-surface focus:border-tech-blue focus:ring-2 focus:ring-sky-accent focus:outline-none"
                      >
                        {HERO_SERVICES.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </label>

                    {error && (
                      <p role="alert" className="font-body text-body-sm text-red-700">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="mt-1 w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-3 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-secondary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-accent cursor-pointer whitespace-nowrap"
                    >
                      <span>Enviar pelo WhatsApp</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
