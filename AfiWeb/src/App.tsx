import logo from './assets/logo.svg'
import './App.css'

const navItems = ['Inicio', 'Afis', 'Siase', 'Eventos', 'Agenda', 'Nosotros']

function App() {
  return (
    <div className="app-shell">
      <header className="navbar">
        <div className="navbar__brand">
          <img src={logo} alt="Afi logo" className="navbar__logo" />
        </div>

        <div className="navbar__center">
          <div className="navbar__search-box">
            <label htmlFor="navbar-search" className="sr-only">
              Buscar
            </label>
            <input
              id="navbar-search"
              type="search"
              placeholder="Buscar..."
              className="navbar__search-input"
            />
            <button type="button" className="navbar__search-button">
              Buscar
            </button>
          </div>

          <nav className="navbar__panel" aria-label="Navegación principal">
            {navItems.map((item) => (
              <a key={item} href="#">
                {item}
              </a>
            ))}
          </nav>
        </div>

        <div className="navbar__actions">
          <label className="navbar__select-label">
            <span className="sr-only">Seleccionar sección</span>
            <select className="navbar__select">
              <option>Portal</option>
              <option>Mi cuenta</option>
              <option>Mensajes</option>
            </select>
          </label>
          <button type="button" className="navbar__icon-button" aria-label="Notificaciones">
            🔔
          </button>
          <button type="button" className="navbar__icon-button navbar__profile-button" aria-label="Perfil">
            JD
          </button>
        </div>
      </header>

      <main className="page-content">
        <section className="hero-card">
          <h1>Diseño de navegación principal</h1>
          <p>Este ejemplo muestra la barra de navegación con logo, búsqueda, panel de enlaces y acciones.</p>
        </section>
      </main>

      <footer className="footer">
        <div className="footer__top">
          <div className="footer__spacer" />

          <img src={logo} alt="Afi logo" className="footer__logo" />

          <div className="footer__social">
            <a href="#" aria-label="Facebook" className="footer__social-link">
              F
            </a>
            <a href="#" aria-label="Instagram" className="footer__social-link">
              I
            </a>
            <a href="#" aria-label="YouTube" className="footer__social-link">
              Y
            </a>
            <a href="#" aria-label="X" className="footer__social-link">
              X
            </a>
          </div>
        </div>

        <nav className="footer__nav" aria-label="Footer navigation">
          {navItems.map((item) => (
            <a key={`footer-${item}`} href="#">
              {item}
            </a>
          ))}
        </nav>
      </footer>
    </div>
  )
}

export default App
