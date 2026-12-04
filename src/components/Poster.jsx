import { useId, useState } from "react";
import { posterPieces } from "../data/content";

function PosterCard({ title, image, width, height, link }) {
  const img = (
    <div className="poster-card__media">
      <img
        src={image}
        alt={`Póster oficial: ${title}`}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
      />
    </div>
  );

  // Con `link`, toda la tarjeta es un enlace (accesible por teclado y clic central).
  return link ? (
    <a
      className="poster-card"
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${title} (abre en una pestaña nueva)`}
    >
      {img}
    </a>
  ) : (
    <article className="poster-card">{img}</article>
  );
}

// Lista desplegable: la altura crece de 0 a su tamaño real con una transición de
// `grid-template-rows` (0fr → 1fr) en CSS; los tiempos de apertura/cierre están en App.css.
function PosterAccordion({ title, meta, children }) {
  const [expanded, setExpanded] = useState(false);
  const contentId = useId();

  return (
    <div className={`poster-accordion${expanded ? " is-expanded" : ""}`}>
      <button
        type="button"
        className="poster-accordion__summary"
        aria-expanded={expanded}
        aria-controls={contentId}
        onClick={() => setExpanded((open) => !open)}
      >
        <span className="poster-accordion__heading">
          <span className="poster-accordion__title">{title}</span>
          {meta && <span className="poster-accordion__meta">{meta}</span>}
        </span>
        <span className="poster-accordion__chevron" aria-hidden="true" />
      </button>
      <div id={contentId} className="poster-accordion__content" inert={!expanded}>
        <div className="poster-accordion__inner">
          <div className="poster-accordion__body">{children}</div>
        </div>
      </div>
    </div>
  );
}

function CriteriaList({ items }) {
  return (
    <ol className="poster-criteria">
      {items.map((text, i) => (
        <li key={i} className="poster-criteria__item">
          <span className="poster-criteria__index">{i + 1}</span>
          <span>{text}</span>
        </li>
      ))}
    </ol>
  );
}

function MatrixList({ items, total }) {
  return (
    <>
      <ul className="poster-matrix">
        {items.map(({ criterion, description, points }) => (
          <li key={criterion} className="poster-matrix__item">
            <div className="poster-matrix__text">
              <strong className="poster-matrix__criterion">{criterion}</strong>
              <p className="poster-matrix__description">{description}</p>
            </div>
            <span className="poster-matrix__points" aria-label={`${points} puntos`}>
              {points}
              <small>pts</small>
            </span>
          </li>
        ))}
      </ul>
      <div className="poster-matrix__total">
        <span>Total de la matriz de evaluación</span>
        <span className="poster-matrix__points poster-matrix__points--total">
          {total}
          <small>pts</small>
        </span>
      </div>
    </>
  );
}

function PosterItem({ criteria = [], matriz = [], ...card }) {
  const total = matriz.reduce((sum, { points }) => sum + points, 0);

  return (
    <div className="poster-item">
      <PosterCard {...card} />

      {(criteria.length > 0 || matriz.length > 0) && (
        <div className="poster-item__panels">
          {criteria.length > 0 && (
            <PosterAccordion
              title="Criterios habilitantes"
              meta={`${criteria.length} requisitos · No otorgan puntaje`}
            >
              <CriteriaList items={criteria} />
            </PosterAccordion>
          )}
          {matriz.length > 0 && (
            <PosterAccordion title="Matriz de evaluación" meta={`Total ${total} pts`}>
              <MatrixList items={matriz} total={total} />
            </PosterAccordion>
          )}
        </div>
      )}
    </div>
  );
}

function Poster() {
  return (
    <section className="poster" id="posters">
      <div className="container">
        <div className="poster__header">
          <h2 className="poster__title">Desarrollo de la agenda</h2>
          <p className="poster__subtitle">
            Diversas jornadas para la Semana de la Ciencia, Tecnología e Innovación.
          </p>
        </div>

        <div className="poster__list">
          {posterPieces.map((item) => (
            <PosterItem key={item.image} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Poster;
