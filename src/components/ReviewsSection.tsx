import { GOOGLE_MAPS_URL, GOOGLE_RATING, REVIEW_HIGHLIGHTS } from '../data/siteData';

export function ReviewsSection() {
  return (
    <section id="avaliacoes" className="bg-surface py-section-sm md:py-section">
      <div className="max-w-5xl mx-auto px-gutter-md md:px-gutter-lg text-center flex flex-col items-center gap-gutter-xl">
        <div className="flex flex-col items-center gap-gutter-sm max-w-2xl">
          <span className="font-label text-label-md text-secondary uppercase tracking-wider">
            A opinião de quem já contratou nosso serviço
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            A satisfação dos nossos clientes é nosso maior reconhecimento.
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            A ClimaFrio possui avaliação pública de 5,0 estrelas no Google.
          </p>
        </div>

        <article className="w-full max-w-2xl bg-surface-container-low rounded-xl border border-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col items-center gap-gutter-lg">
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-1.5 text-tech-blue" aria-label="Avaliação 5 de 5 estrelas">
              {[0, 1, 2, 3, 4].map((index) => (
                <span
                  key={index}
                  className="material-symbols-outlined material-symbols-filled"
                  style={{ fontSize: '32px' }}
                  aria-hidden="true"
                >
                  star
                </span>
              ))}
            </div>
            <p className="font-headline text-headline-md text-on-surface tabular-nums">
              {GOOGLE_RATING} ESTRELAS NO GOOGLE
            </p>
          </div>

          <div className="w-full border-t border-outline-variant pt-gutter-md text-left">
            <p className="font-label text-label-md text-on-surface-variant mb-3 text-center">
              Os clientes destacam características importantes do nosso atendimento, como:
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {REVIEW_HIGHLIGHTS.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2 text-body-md text-on-surface">
                  <span
                    className="material-symbols-outlined material-symbols-filled text-secondary shrink-0 mt-0.5"
                    style={{ fontSize: '18px' }}
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <footer>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-secondary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-accent whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-sky-accent" aria-hidden="true">
                open_in_new
              </span>
              <span>Ver avaliações no Google</span>
            </a>
          </footer>
        </article>
      </div>
    </section>
  );
}
