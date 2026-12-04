import { allies, organizers } from "../data/content";

// Repite la lista hasta tener suficientes logos para cubrir pantallas anchas
// sin huecos; luego se renderiza dos veces para que el bucle sea continuo.
const MIN_ITEMS_PER_SET = 8;

function fillSet(items) {
  const copies = Math.max(1, Math.ceil(MIN_ITEMS_PER_SET / items.length));
  return Array.from({ length: copies }, () => items).flat();
}

function LogoMarquee({ items, reverse = false, size = "md", duration = 40 }) {
  const set = fillSet(items);

  return (
    <div
      className={`marquee marquee--${size}${reverse ? " marquee--reverse" : ""}`}
      style={{ "--marquee-duration": `${duration}s` }}
    >
      <div className="marquee__track">
        {[0, 1].map((half) => (
          <ul
            key={half}
            className="marquee__set"
            aria-hidden={half === 1 ? "true" : undefined}
          >
            {set.map((item, i) => (
              <li
                key={`${item.name}-${i}`}
                className="partner-logo"
                aria-hidden={half === 0 && i >= items.length ? "true" : undefined}
                style={item?.style}
              >
                <img
                  src={item.logo}
                  alt={half === 0 && i < items.length ? item.name : ""}
                  loading="lazy"
                  draggable="false"
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

function Partners() {
  return (
    <section className="partners" id="aliados">
      <div className="container">
        <header className="partners__header">
          <h2 className="partners__title">Quiénes lo hacen posible</h2>
          <p className="partners__subtitle">
            Instituciones que organizan y acompañan la Semana de la Ciencia 2026.
          </p>
        </header>

        <div className="partners__group">
          <span className="partners__label">Organizan</span>
          <LogoMarquee items={organizers} size="lg" duration={150} />
        </div>

        <div className="partners__group">
          <span className="partners__label">Aliados</span>
          <LogoMarquee items={allies} reverse duration={150} />
        </div>
      </div>
    </section>
  );
}

export default Partners;
