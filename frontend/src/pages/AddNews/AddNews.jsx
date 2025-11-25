// src/pages/AddNews/AddNews.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { newsService, categoryService } from '../../Servicio/TS/API/api';
import { useEffect } from 'react';
import './AddNews.css';

function AddNews() {
  const navigate = useNavigate();
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    titulo: '',
    contenido: '',
    categoria_id: '',
    autor: '',
    imagen_url: ''
  });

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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

  
    if (!formData.titulo || !formData.contenido || !formData.autor) {
      setError('Por favor completa todos los campos obligatorios');
      setLoading(false);
      return;
    }

    try {
      await newsService.create(formData);
      setSuccess(true);
      
      
      setFormData({
        titulo: '',
        contenido: '',
        categoria_id: '',
        autor: '',
        imagen_url: ''
      });

      
      setTimeout(() => {
        navigate('/');
      }, 2000);

    } catch (error) {
      console.error('Error al crear noticia:', error);
      setError('Error al crear la noticia. Intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-news">
      <div className="add-news-header">
        <button onClick={() => navigate(-1)} className="back-button">
          ← Volver
        </button>
        <h1>📝 Agregar Nueva Noticia</h1>
      </div>

      <div className="add-news-container">
        {error && (
          <div className="alert alert-error">
            ❌ {error}
          </div>
        )}

        {success && (
          <div className="alert alert-success">
            ✅ ¡Noticia creada exitosamente! Redirigiendo...
          </div>
        )}

        <form onSubmit={handleSubmit} className="news-form">
          <div className="form-group">
            <label htmlFor="titulo">
              Título <span className="required">*</span>
            </label>
            <input
              type="text"
              id="titulo"
              name="titulo"
              value={formData.titulo}
              onChange={handleChange}
              placeholder="Escribe el título de la noticia"
              maxLength="200"
              required
            />
            <small>{formData.titulo.length}/200 caracteres</small>
          </div>

          <div className="form-group">
            <label htmlFor="contenido">
              Contenido <span className="required">*</span>
            </label>
            <textarea
              id="contenido"
              name="contenido"
              value={formData.contenido}
              onChange={handleChange}
              placeholder="Escribe el contenido de la noticia"
              rows="10"
              required
            />
            <small>{formData.contenido.length} caracteres</small>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="categoria_id">
                Categoría
              </label>
              <select
                id="categoria_id"
                name="categoria_id"
                value={formData.categoria_id}
                onChange={handleChange}
              >
                <option value="">Selecciona una categoría</option>
                {categorias.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.nombre}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="autor">
                Autor <span className="required">*</span>
              </label>
              <input
                type="text"
                id="autor"
                name="autor"
                value={formData.autor}
                onChange={handleChange}
                placeholder="Nombre del autor"
                maxLength="100"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="imagen_url">
              URL de la Imagen
            </label>
            <input
              type="url"
              id="imagen_url"
              name="imagen_url"
              value={formData.imagen_url}
              onChange={handleChange}
              placeholder="https://ejemplo.com/imagen.jpg"
            />
            <small>Opcional: URL de la imagen de portada</small>
          </div>

          {formData.imagen_url && (
            <div className="image-preview">
              <p>Vista previa:</p>
              <img 
                src={formData.imagen_url} 
                alt="Preview"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
          )}

          <div className="form-actions">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="btn-cancel"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn-submit"
              disabled={loading}
            >
              {loading ? 'Guardando...' : '✓ Publicar Noticia'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddNews;