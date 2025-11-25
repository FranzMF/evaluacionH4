// src/Componente/CategoryFilter/CategoryFilter.jsx
import { useState, useEffect } from 'react';
import { categoryService } from '../../Servicio/TS/API/api';
import './CategoryFilter.css';

function CategoryFilter({ onCategoryChange }) {
  const [categorias, setCategorias] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');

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

  const handleCategoryClick = (categoria) => {
    const newCategory = selectedCategory === categoria ? '' : categoria;
    setSelectedCategory(newCategory);
    onCategoryChange(newCategory);
  };

  return (
    <div className="category-filter">
      <h3>Filtrar por categoría:</h3>
      <div className="category-buttons">
        <button
          className={`category-btn ${selectedCategory === '' ? 'active' : ''}`}
          onClick={() => handleCategoryClick('')}
        >
          Todas
        </button>
        {categorias.map((cat) => (
          <button
            key={cat.id}
            className={`category-btn ${selectedCategory === cat.nombre ? 'active' : ''}`}
            onClick={() => handleCategoryClick(cat.nombre)}
          >
            {cat.nombre}
          </button>
        ))}
      </div>
    </div>
  );
}

export default CategoryFilter;