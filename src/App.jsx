import { useState } from 'react';
import './App.css';

const ANNOUNCEMENT = "Reservations through phone only! Please call us at (657) 217-5109.";

function App() {
  const [activePage, setActivePage] = useState('home');

  return (
    <div className="App">
      <nav className="navbar">
        <div className="navbar-brand">Cupid Doggie Spa</div>
        <ul className="navbar-links">
          <li>
            <button
              className={activePage === 'home' ? 'active' : ''}
              onClick={() => setActivePage('home')}
            >Home</button>
          </li>
          <li>
            <button
              className={activePage === 'about' ? 'active' : ''}
              onClick={() => setActivePage('about')}
            >About</button>
          </li>
          <li>
            <button
              className={activePage === 'contact' ? 'active' : ''}
              onClick={() => setActivePage('contact')}
            >Contact</button>
          </li>
        </ul>
      </nav>

      <div className="announcement-banner">
        <div className="announcement-track">{ANNOUNCEMENT}</div>
      </div>

      {activePage === 'home' && (
        <section className="hero">
          <h1>Welcome to<br />Cupid Doggie Spa</h1>
          <p className="hero-sub">Professional grooming services for your furry best friend.</p>
          <a href="tel:6572175109" className="cta-btn">Call to Book</a>
          {/* Image grid — drop <img> tags inside .img-container divs here */}
          <div className="image-grid">
            {/* Example usage:
            <div className="img-container">
              <img src="your-image.jpg" alt="Description of the dog or service" />
            </div>
            */}
          </div>
        </section>
      )}

      {activePage === 'about' && (
        <section className="section">
          <h2>About Us</h2>
          <p>We are a local dog grooming business passionate about keeping your pup clean, happy, and healthy.</p>
          {/* Add an about image here:
          <div className="img-container" style={{ maxWidth: '600px', margin: '32px auto 0' }}>
            <img src="your-image.jpg" alt="Our team at Cupid Doggie Spa" />
          </div>
          */}
        </section>
      )}

      {activePage === 'contact' && (
        <section className="section">
          <h2>Contact Us</h2>
          <div className="contact-card">
            <div className="contact-item">
              <span className="contact-label">Phone</span>
              <a href="tel:6572175109" className="contact-value">(657) 217-5109</a>
            </div>
            <div className="contact-divider" />
            <div className="contact-item">
              <span className="contact-label">Location</span>
              <span className="contact-value">169 E Imperial Hwy<br />La Habra, CA 90631</span>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

export default App;
