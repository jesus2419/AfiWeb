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
    </div>
  )
}

export default App
