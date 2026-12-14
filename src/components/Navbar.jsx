import { Link, NavLink, useLocation } from 'react-router-dom';

export function Navbar({ lightSurface = false }) {
  const { pathname } = useLocation();
  const isPortfolio = pathname === '/' || pathname !== '/sobre-mim';

  return (
    <>
      <a className="skip-link" href="#main-content">
        Pular para o conteúdo principal
      </a>
      <header className="top-nav-wrap">
        <nav
          className={`top-nav ${lightSurface ? 'top-nav--light' : ''}`}
          aria-label="Navegação principal"
        >
          <Link className="nav-brand" to="/" aria-label="Vinícius Azeredo — Início">
            <span className="nav-brand__text">VA</span>
            <span className="nav-brand__dot" aria-hidden="true" />
          </Link>

          <div className="nav-links">
            <Link
              className={`nav-link ${isPortfolio ? 'is-active' : ''}`}
              to="/"
              aria-current={pathname === '/' ? 'page' : undefined}
            >
              Portfólio
            </Link>
            <NavLink
              className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
              to="/sobre-mim"
            >
              Sobre
            </NavLink>
            <a
              className="nav-link"
              href="/assets/Curriculo_Vinicius_Azeredo_Design.pdf"
              download
            >
              Baixar CV
            </a>
          </div>
        </nav>
      </header>
    </>
  );
}
