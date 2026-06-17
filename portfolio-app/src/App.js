import './App.css';

function App() {
  return (
    <div className="app">
      <header className="hero" id="home">
        <nav className="navbar">
          <div className="brand">CV</div>
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#portfolio">Portfolio</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>

        <div className="hero-content">
          <p className="hero-kicker">Welcome to my portfolio</p>
          <h1>Chimmani Venumuni</h1>
          <p className="hero-role">Advance App Engineering Associate</p>
          <p className="hero-description">
            Building scalable, user-centric web applications with clean architecture,
            modern UI practices, and reliable performance.
          </p>

          <a className="scroll-indicator" href="#about" aria-label="Scroll down">
            <span className="mouse">
              <span className="wheel" />
            </span>
            <span className="scroll-text">Scroll</span>
          </a>
        </div>
      </header>

      <main className="placeholder-sections">
        <section id="about" className="placeholder-card">About section</section>
        <section id="portfolio" className="placeholder-card">Portfolio section</section>
        <section id="contact" className="placeholder-card">Contact section</section>
      </main>
    </div>
  );
}

export default App;
