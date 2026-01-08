export default function Home() {
  return (
    <div className="page">
      <header className="header">
        <div className="brand">
          <span className="logo">◆</span>
          <h1>Crimson Timber</h1>
        </div>
        <nav className="nav">
          <a href="#" className="nav-link active">Home</a>
          <a href="#" className="nav-link">Articles</a>
          <a href="#" className="nav-link">About</a>
          <a href="#" className="nav-link">Contact</a>
        </nav>
      </header>

      <main className="main">
        <section className="hero">
          <h2>Design with intent—bold, warm, and grounded</h2>
          <p>
            This sample demonstrates Licorice, Blood Red, Red (CMYK),
            Timberwolf, and White Smoke in a cohesive UI.
          </p>
          <div className="cta-group">
            <button className="btn btn-primary">Get Started</button>
            <button className="btn btn-outline">Learn More</button>
          </div>
        </section>

        <section className="grid">
          <article className="card">
            <h3>Licorice foundation</h3>
            <p>Deep, elegant base for headers and accents.</p>
            <a href="#" className="link">Read more →</a>
          </article>

          <article className="card">
            <h3>Blood Red depth</h3>
            <p>Richness and weight for navigation and borders.</p>
            <a href="#" className="link">Explore palette →</a>
          </article>

          <article className="card">
            <h3>Red (CMYK) energy</h3>
            <p>Attention‑grabbing for primary actions and highlights.</p>
            <a href="#" className="link">See components →</a>
          </article>
        </section>

        <section className="article">
          <h2>Crafting a balanced interface</h2>
          <p>
            Timberwolf and White Smoke form the neutral canvas—soft, approachable,
            and easy on the eyes.
          </p>
          <blockquote className="quote">
            “Contrast is a conversation—make it clear, not loud.”
          </blockquote>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <p>© {new Date().getFullYear()} Crimson Timber</p>
          <div className="footer-actions">
            <button className="btn btn-ghost">Privacy</button>
            <button className="btn btn-ghost">Terms</button>
          </div>
        </div>
      </footer>
    </div>
  );
}