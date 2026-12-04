import { asset } from "../utils/asset";

function Logo({ compact = false }) {
  return (
    <div className={`logo${compact ? " logo--compact" : ""}`}>
      <span className="logo__mark" aria-hidden="true">
        <img src={asset("/favicon.png")} alt="" />
      </span>
      <p className="logo__text">
        Semana de la
        <br />
        ciencia,
        <br />
        tecnología
        <br />e innovación
      </p>
    </div>
  );
}

export default Logo;
