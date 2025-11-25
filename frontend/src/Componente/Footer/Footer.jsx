// src/Componente/Footer/Footer.jsx
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {}
        <div className="footer-section">
          <h3>Noticias App</h3>
          <p>Tu fuente confiable de información, actualizada al instante.</p>
          <p>Mantente informado con noticias veraces y de calidad.</p>
        </div>

        {}
        <div className="footer-section">
          <h4>Secciones</h4>
          <ul>
            <li><a href="/">Inicio</a></li>
            <li><a href="/category/Tecnología">Tecnología</a></li>
            <li><a href="/category/Deportes">Deportes</a></li>
            <li><a href="/category/Salud">Salud</a></li>
            <li><a href="/category/Entretenimiento">Entretenimiento</a></li>
            <li><a href="/category/Economía">Economía</a></li>
          </ul>
        </div>

        {}
        <div className="footer-section">
          <h4>Contacto</h4>
          <p>Email: info@noticias.com</p>
          <p>Tel: +591 009-8976</p>
          <p>Dirección: Av. Principal #123, La Paz, Bolivia</p>
        </div>

        {}
        <div className="footer-section">
          <h4>Síguenos</h4>
          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon">Facebook</a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon">Twitter</a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon">Instagram</a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon">LinkedIn</a>
          </div>
        </div>

        {}
        <div className="footer-section">
          <h4>Suscríbete</h4>
          <p>Recibe las últimas noticias directamente en tu correo:</p>
          <form className="newsletter-form">
            <input 
              type="email" 
              placeholder="Ingresa tu email" 
              required 
            />
            <button type="submit">Suscribirse</button>
          </form>
        </div>

        {}
        <div className="footer-section">
          <h4>Legal</h4>
          <ul>
            <li><a href="/terms">Términos y Condiciones</a></li>
            <li><a href="/privacy">Política de Privacidad</a></li>
            <li><a href="/cookies">Política de Cookies</a></li>
          </ul>
        </div>

      </div>

      {}
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Noticias App. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}

export default Footer;
