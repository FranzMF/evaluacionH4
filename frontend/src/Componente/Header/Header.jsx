// src/Componente/Header/Header.jsx
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { categoryService } from '../../Servicio/TS/API/api';
import './Header.css';

function Header() {
  const [categorias, setCategorias] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const response = await categoryService.getAll();
      setCategorias(response.data);
    } catch (error) {
      console.error('Error al cargar categorías:', error);
    }
  };

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <h1> Noticias De Todo Tipo </h1>
        </Link>

        <button 
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        <nav className={`nav ${menuOpen ? 'nav-open' : ''}`}>
          <Link to="/" className="nav-link">Inicio</Link>
          
          <div className="dropdown">
            <button className="dropdown-toggle">Categorías ▼</button>
            <div className="dropdown-menu">
              {categorias.map((cat) => (
                <Link 
                  key={cat.id} 
                  to={`/category/${cat.nombre}`}
                  className="dropdown-item"
                >
                  {cat.nombre}
                </Link>
              ))}
            </div>
          </div>

          <Link to="/add-news" className="nav-link btn-add-news">
            ➕ Agregar Noticia
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;