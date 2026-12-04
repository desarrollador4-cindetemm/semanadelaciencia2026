import CircuitField from "./CircuitField";
import Logo from "./Logo";

function Hero() {
  return (
    <section className="hero" id="top">
      <CircuitField />
      <div className="hero__stars" aria-hidden="true" />
      <span className="hero__ghost-year" aria-hidden="true">
        2026
      </span>

      <div className="container hero__inner">
        <Logo />

        <p className="hero__eyebrow">
          Explora, experimenta y despierta tu curiosidad:
          <br /> el mundo necesita de tu ingenio.
        </p>
        <h1 className="hero__title">
          1 AL 22 DE OCTUBRE
          <br />
          POSTULA TU PROYECTO
        </h1>
        <p className="hero__subtitle">Semana de la Ciencia: del 9 al 13 de noviembre.</p>

        <div className="hero__actions">
          <a href="#agenda" className="btn btn--ghost">
            Ver cronograma
          </a>
        </div>
      </div>

      <div className="hero__scroll-cue" aria-hidden="true" />
    </section>
  );
}

export default Hero;
