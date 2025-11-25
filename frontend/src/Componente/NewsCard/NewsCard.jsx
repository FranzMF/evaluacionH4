// src/Componente/NewsCard/NewsCard.jsx
import { useNavigate } from 'react-router-dom';
import './NewsCard.css';

function NewsCard({ noticia }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/news/${noticia.id}`);
  };

 
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('es-ES', options);
  };

 
  const truncateText = (text, maxLength) => {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  return (
    <div className="news-card" onClick={handleClick}>
      {noticia.imagen_url && (
        <div className="news-card-image">
          <img 
            src={noticia.imagen_url} 
            alt={noticia.titulo}
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/400x250?text=Sin+Imagen';
            }}
          />
          <span className="category-badge">
            {noticia.categoria_nombre || 'General'}
          </span>
        </div>
      )}
      
      <div className="news-card-content">
        <h3 className="news-card-title">
          {noticia.titulo}
        </h3>

        <p className="news-card-excerpt">
          {truncateText(noticia.contenido, 120)}
        </p>

        <div className="news-card-footer">
          <span className="news-card-author">
             {noticia.autor}
          </span>
          <span className="news-card-date">
             {formatDate(noticia.fecha_creacion)}
          </span>
        </div>

        <div className="news-card-stats">
          <span className="news-card-views">
             {noticia.vistas} vistas
          </span>
        </div>
      </div>
    </div>
  );
}

export default NewsCard;