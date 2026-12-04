import { useEffect, useState } from "react";
import { navLinks } from "../data/content";
import { asset } from "../utils/asset";

function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a href="#top" className="navbar__brand" onClick={() => setOpen(false)}>
          <span className="navbar__mark" aria-hidden="true">
            <img src={asset("/favicon.png")} alt="" />
          </span>
          <span className="navbar__brand-text">
            SEMANA DE LA CIENCIA,
            <br />
            TECNOLOGÍA E INNOVACIÓN 2026
          </span>
        </a>

        <nav
          className={`navbar__nav${open ? " is-open" : ""}`}
          aria-label="Navegación principal"
        >
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className={`navbar__toggle${open ? " is-open" : ""}`}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

export default Navbar;
