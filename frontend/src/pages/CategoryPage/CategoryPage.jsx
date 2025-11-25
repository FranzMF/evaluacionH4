// src/pages/CategoryPage/CategoryPage.jsx
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import NewsList from '../../Componente/NewsList/NewsList';
import { newsService } from '../../Servicio/TS/API/api';
import './CategoryPage.css';

function CategoryPage() {
  const { categoria } = useParams();
  const navigate = useNavigate();
  const [noticias, setNoticias] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadNewsByCategory();
  }, [categoria]);

  const loadNewsByCategory = async () => {
    setLoading(true);
    try {
      const response = await newsService.getByCategory(categoria);
      setNoticias(response.data);
    } catch (error) {
      console.error('Error al cargar noticias:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="category-page">
      <div className="category-header">
        <button onClick={() => navigate('/')} className="back-button">
          ← Volver
        </button>
        <h1> {categoria}</h1>
        <p>Noticias de la categoría {categoria}</p>
      </div>

      <NewsList noticias={noticias} loading={loading} />

      {!loading && noticias.length === 0 && (
        <div className="empty-category">
          <p>No hay noticias en esta categoría todavía</p>
        </div>
      )}
    </div>
  );
}

export default CategoryPage;