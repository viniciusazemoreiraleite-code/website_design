import { Link } from 'react-router-dom';
import { CASES } from '../data/cases';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer" aria-label="Rodapé">
      <div className="site-footer__inner">
        <div className="site-footer__top">
          <div className="site-footer__intro">
            <span className="site-footer__eyebrow">CONTATO</span>
            <h2 className="site-footer__title">Vamos conversar</h2>
            <p className="site-footer__desc">
              Disponível para projetos de design gráfico, direção de arte, social media e editorial.
            </p>
            <div className="site-footer__actions">
              <Link className="btn-dark" to="/sobre-mim">
                Sobre mim →
              </Link>
              <a className="btn-outline" href="/assets/Curriculo_Vinicius_Azeredo_Design.pdf" download>
                Baixar CV ↓
              </a>
            </div>
          </div>

          <div className="site-footer__nav">
            <span className="site-footer__nav-title">Cases indexados</span>
            <ul>
              {CASES.map((item) => (
                <li key={item.slug}>
                  <Link to={item.route}>
                    <span>{item.indexLabel}</span>
                    {item.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/sobre-mim">
                  <span>05</span>
                  Sobre mim
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <div className="site-footer__brand">
            <span className="site-footer__va">VA</span>
            <span>© {new Date().getFullYear()} Vinícius Azeredo</span>
          </div>
          <button type="button" className="site-footer__top-btn" onClick={scrollToTop}>
            ↑ Voltar ao topo
          </button>
        </div>
      </div>
    </footer>
  );
}
