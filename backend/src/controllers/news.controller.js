// src/controllers/news.controller.js
const db = require('../config/database');

// Obtener todas las noticias con filtros
exports.getAllNews = async (req, res) => {
  try {
    const { categoria, search, page = 1, limit = 10 } = req.query;
    
    let query = `
      SELECT n.*, c.nombre as categoria_nombre 
      FROM noticias n 
      LEFT JOIN categorias c ON n.categoria_id = c.id
    `;
    
    const conditions = [];
    const params = [];
    
    // Filtro por categoría
    if (categoria) {
      conditions.push('c.nombre = ?');
      params.push(categoria);
    }
    
    // Búsqueda por texto
    if (search) {
      conditions.push('(n.titulo LIKE ? OR n.contenido LIKE ?)');
      params.push(`%${search}%`, `%${search}%`);
    }
    
    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }
    
    query += ' ORDER BY n.fecha_creacion DESC';
    
    // Paginación
    const offset = (page - 1) * limit;
    query += ` LIMIT ${parseInt(limit)} OFFSET ${offset}`;
    
    const [noticias] = await db.query(query, params);
    
    // Contar total para paginación
    let countQuery = 'SELECT COUNT(*) as total FROM noticias n LEFT JOIN categorias c ON n.categoria_id = c.id';
    if (conditions.length > 0) {
      countQuery += ' WHERE ' + conditions.join(' AND ');
    }
    const [countResult] = await db.query(countQuery, params);
    const total = countResult[0].total;
    
    res.json({
      success: true,
      data: noticias,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Error en getAllNews:', error);
    res.status(500).json({
      success: false,
      error: 'Error al obtener noticias',
      message: error.message
    });
  }
};

// Obtener noticia por ID
exports.getNewsById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const [noticias] = await db.query(`
      SELECT n.*, c.nombre as categoria_nombre 
      FROM noticias n 
      LEFT JOIN categorias c ON n.categoria_id = c.id 
      WHERE n.id = ?
    `, [id]);
    
    if (noticias.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Noticia no encontrada'
      });
    }
    
    // Incrementar vistas
    await db.query('UPDATE noticias SET vistas = vistas + 1 WHERE id = ?', [id]);
    
    const noticia = noticias[0];
    noticia.vistas += 1;
    
    res.json({
      success: true,
      data: noticia
    });
  } catch (error) {
    console.error('Error en getNewsById:', error);
    res.status(500).json({
      success: false,
      error: 'Error al obtener la noticia',
      message: error.message
    });
  }
};

// Crear nueva noticia
exports.createNews = async (req, res) => {
  try {
    const { titulo, contenido, categoria_id, autor, imagen_url } = req.body;
    
    // Validaciones básicas
    if (!titulo || !contenido || !autor) {
      return res.status(400).json({
        success: false,
        error: 'Faltan campos obligatorios: titulo, contenido, autor'
      });
    }
    
    const [result] = await db.query(`
      INSERT INTO noticias (titulo, contenido, categoria_id, autor, imagen_url) 
      VALUES (?, ?, ?, ?, ?)
    `, [titulo, contenido, categoria_id, autor, imagen_url]);
    
    // Obtener la noticia creada
    const [nuevaNoticia] = await db.query(`
      SELECT n.*, c.nombre as categoria_nombre 
      FROM noticias n 
      LEFT JOIN categorias c ON n.categoria_id = c.id 
      WHERE n.id = ?
    `, [result.insertId]);
    
    res.status(201).json({
      success: true,
      data: nuevaNoticia[0],
      message: 'Noticia creada exitosamente'
    });
  } catch (error) {
    console.error('Error en createNews:', error);
    res.status(500).json({
      success: false,
      error: 'Error al crear la noticia',
      message: error.message
    });
  }
};

// Actualizar noticia
exports.updateNews = async (req, res) => {
  try {
    const { id } = req.params;
    const { titulo, contenido, categoria_id, autor, imagen_url } = req.body;
    
    // Verificar si existe
    const [existe] = await db.query('SELECT id FROM noticias WHERE id = ?', [id]);
    if (existe.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Noticia no encontrada'
      });
    }
    
    await db.query(`
      UPDATE noticias 
      SET titulo = ?, contenido = ?, categoria_id = ?, autor = ?, imagen_url = ? 
      WHERE id = ?
    `, [titulo, contenido, categoria_id, autor, imagen_url, id]);
    
    // Obtener la noticia actualizada
    const [noticiaActualizada] = await db.query(`
      SELECT n.*, c.nombre as categoria_nombre 
      FROM noticias n 
      LEFT JOIN categorias c ON n.categoria_id = c.id 
      WHERE n.id = ?
    `, [id]);
    
    res.json({
      success: true,
      data: noticiaActualizada[0],
      message: 'Noticia actualizada exitosamente'
    });
  } catch (error) {
    console.error('Error en updateNews:', error);
    res.status(500).json({
      success: false,
      error: 'Error al actualizar la noticia',
      message: error.message
    });
  }
};

// Eliminar noticia
exports.deleteNews = async (req, res) => {
  try {
    const { id } = req.params;
    
    const [result] = await db.query('DELETE FROM noticias WHERE id = ?', [id]);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        error: 'Noticia no encontrada'
      });
    }
    
    res.json({
      success: true,
      message: 'Noticia eliminada exitosamente'
    });
  } catch (error) {
    console.error('Error en deleteNews:', error);
    res.status(500).json({
      success: false,
      error: 'Error al eliminar la noticia',
      message: error.message
    });
  }
};

// Obtener noticias por categoría
exports.getNewsByCategory = async (req, res) => {
  try {
    const { categoria } = req.params;
    
    const [noticias] = await db.query(`
      SELECT n.*, c.nombre as categoria_nombre 
      FROM noticias n 
      JOIN categorias c ON n.categoria_id = c.id 
      WHERE c.nombre = ? 
      ORDER BY n.fecha_creacion DESC 
      LIMIT 20
    `, [categoria]);
    
    res.json({
      success: true,
      data: noticias,
      total: noticias.length
    });
  } catch (error) {
    console.error('Error en getNewsByCategory:', error);
    res.status(500).json({
      success: false,
      error: 'Error al obtener noticias por categoría',
      message: error.message
    });
  }
};

// Obtener noticias más vistas
exports.getMostViewed = async (req, res) => {
  try {
    const { limit = 5 } = req.query;
    
    const [noticias] = await db.query(`
      SELECT n.*, c.nombre as categoria_nombre 
      FROM noticias n 
      LEFT JOIN categorias c ON n.categoria_id = c.id 
      ORDER BY n.vistas DESC 
      LIMIT ?
    `, [parseInt(limit)]);
    
    res.json({
      success: true,
      data: noticias
    });
  } catch (error) {
    console.error('Error en getMostViewed:', error);
    res.status(500).json({
      success: false,
      error: 'Error al obtener noticias más vistas',
      message: error.message
    });
  }
};