// src/pages/Home/Home.jsx
import { useState, useEffect } from 'react';
import NewsList from '../../Componente/NewsList/NewsList';
import SearchBar from '../../Componente/SearchBar/SearchBar';
import CategoryFilter from '../../Componente/CategoryFilter/CategoryFilter';
import { newsService } from '../../Servicio/TS/API/api';
import './Home.css';

function Home() {
  const [noticias, setNoticias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filtros, setFiltros] = useState({
    categoria: '',
    search: ''
  });

  useEffect(() => {
    loadNews();
  }, [filtros]);

  const loadNews = async () => {
    setLoading(true);
    try {
      const params = {};
      if (filtros.categoria) params.categoria = filtros.categoria;
      if (filtros.search) params.search = filtros.search;

      const response = await newsService.getAll(params);
      setNoticias(response.data);
    } catch (error) {
      console.error('Error al cargar noticias:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (searchTerm) => {
    setFiltros(prev => ({ ...prev, search: searchTerm }));
  };

  const handleCategoryChange = (categoria) => {
    setFiltros(prev => ({ ...prev, categoria }));
  };

  return (
    <div className="home">
      <div className="home-header">
        <h1> Últimas Noticias</h1>
        <p>Mantente informado con las noticias más recientes</p>
      </div>

      <SearchBar onSearch={handleSearch} />
      
      <CategoryFilter onCategoryChange={handleCategoryChange} />

      <NewsList noticias={noticias} loading={loading} />
    </div>
  );
}

export default Home;