// src/Componente/NewsList/NewsList.jsx
import NewsCard from '../NewsCard/NewsCard';
import './NewsList.css';

function NewsList({ noticias, loading }) {
  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Cargando noticias...</p>
      </div>
    );
  }

  if (!noticias || noticias.length === 0) {
    return (
      <div className="empty-state">
        <p> No hay noticias disponibles</p>
      </div>
    );
  }

  return (
    <div className="news-list">
      {noticias.map((noticia) => (
        <NewsCard key={noticia.id} noticia={noticia} />
      ))}
    </div>
  );
}

export default NewsList;