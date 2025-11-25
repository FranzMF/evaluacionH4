// src/controllers/category.controller.js
const db = require('../config/database');


exports.getAllCategories = async (req, res) => {
  try {
    const [categorias] = await db.query('SELECT * FROM categorias ORDER BY nombre');
    
    res.json({
      success: true,
      data: categorias
    });
  } catch (error) {
    console.error('Error en getAllCategories:', error);
    res.status(500).json({
      success: false,
      error: 'Error al obtener categorías',
      message: error.message
    });
  }
};


exports.getCategoryStats = async (req, res) => {
  try {
    const [stats] = await db.query(`
      SELECT 
        c.id,
        c.nombre,
        COUNT(n.id) as total_noticias,
        COALESCE(SUM(n.vistas), 0) as total_vistas
      FROM categorias c
      LEFT JOIN noticias n ON c.id = n.categoria_id
      GROUP BY c.id, c.nombre
      ORDER BY total_noticias DESC
    `);
    
    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('Error en getCategoryStats:', error);
    res.status(500).json({
      success: false,
      error: 'Error al obtener estadísticas',
      message: error.message
    });
  }
};