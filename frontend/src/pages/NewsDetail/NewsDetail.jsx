// src/pages/NewsDetail/NewsDetail.jsx
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { newsService } from '../../Servicio/TS/API/api';
import './NewsDetail.css';

function NewsDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [noticia, setNoticia] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadNewsDetail();
  }, [id]);

  const loadNewsDetail = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await newsService.getById(id);
      setNoticia(response.data);
    } catch (error) {
      console.error('Error al cargar noticia:', error);
      setError('No se pudo cargar la noticia');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const options = { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString('es-ES', options);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Cargando noticia...</p>
      </div>
    );
  }

  if (error || !noticia) {
    return (
      <div className="error-container">
        <h2>❌ Error</h2>
        <p>{error || 'Noticia no encontrada'}</p>
        <button onClick={() => navigate('/')} className="back-button">
          ← Volver al inicio
        </button>
      </div>
    );
  }

  return (
    <div className="news-detail">
      <button onClick={() => navigate(-1)} className="back-button">
        ← Volver
      </button>

      <article className="news-article">
        {noticia.imagen_url && (
          <div className="news-detail-image">
            <img src={noticia.imagen_url} alt={noticia.titulo} />
          </div>
        )}

        <div className="news-detail-header">
          <span className="news-category">{noticia.categoria_nombre}</span>
          <h1>{noticia.titulo}</h1>
          
          <div className="news-meta">
            <span className="news-author">✍️ {noticia.autor}</span>
            <span className="news-date">📅 {formatDate(noticia.fecha_creacion)}</span>
            <span className="news-views">👁️ {noticia.vistas} vistas</span>
          </div>
        </div>

        <div className="news-content">
          <p>{noticia.contenido}</p>
        </div>

        <div className="news-footer">
          <button onClick={() => navigate('/')} className="home-button">
            🏠 Volver al inicio
          </button>
          <button 
            onClick={() => navigate(`/category/${noticia.categoria_nombre}`)}
            className="category-button"
          >
            Ver más de {noticia.categoria_nombre}
          </button>
        </div>
      </article>
    </div>
  );
}

export default NewsDetail;