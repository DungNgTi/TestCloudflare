import './App.css'

function App() {
  return (
    <div className="wrapper">
      <nav className="navbar">
        <div className="nav-logo">BM</div>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#author">Author</a>
          <a href="#purchase" className="nav-cta">Buy Now</a>
        </div>
      </nav>

      <div className="container">
        <header>
          <img src="https://picsum.photos/seed/blood-meridian/400/600" alt="Blood Meridian Book Cover" className="book-cover" />
          <h1>Blood Meridian</h1>
          <h3>Or the Evening Redness in the West</h3>
          <p className="author-name">by Cormac McCarthy</p>
        </header>

        <main>
          <section id="about" className="content-section">
            <p className="summary">
              "Whatever in creation exists without my knowledge exists without my consent."
            </p>
            <p className="description">
              An epic novel of the violence and depravity that attended America's westward expansion, 
              brilliantly subverting the conventions of the Western novel and the mythology of the Wild West. 
              Harold Bloom called it "the ultimate Western."
            </p>
          </section>

          <section id="purchase" className="cta-section">
            <button className="cta">Purchase the Masterpiece</button>
          </section>
        </main>

        <footer className="footer">
          <div className="quotes">
            <p>"The desert is the only reality."</p>
            <p>"See the child."</p>
          </div>
          <p className="copyright">&copy; 2026 Blood Meridian Project. All rights reserved.</p>
        </footer>
      </div>
    </div>
  )
}

export default App

