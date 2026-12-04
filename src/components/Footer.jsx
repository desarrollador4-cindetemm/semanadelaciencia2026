import { asset } from "../utils/asset";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__mark">
            <img src={asset("/favicon.png")} alt="" />
          </span>
          <p>Semana de la Ciencia, Tecnología e Innovación · Dosquebradas</p>
        </div>

        <p className="footer__copy">
          © {new Date().getFullYear()} Cámara de Comercio de Dosquebradas y
          Alcaldía Municipal. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
