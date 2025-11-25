// backend/src/controllers/ollama.controller.js
const pool = require('../config/database');
require('dotenv').config();


const getNewsContext = async () => {
  try {
    const [noticias] = await pool.query(`
      SELECT n.id, n.titulo, n.contenido, n.autor, c.nombre as categoria, 
             n.vistas, DATE_FORMAT(n.fecha_creacion, '%d/%m/%Y') as fecha
      FROM noticias n
      LEFT JOIN categorias c ON n.categoria_id = c.id
      ORDER BY n.fecha_creacion DESC
      LIMIT 10
    `);
    return noticias;
  } catch (error) {
    console.error('Error al obtener contexto:', error);
    return [];
  }
};


const searchNewsByTopic = async (topic) => {
  try {
    const [noticias] = await pool.query(`
      SELECT n.id, n.titulo, n.contenido, n.autor, c.nombre as categoria,
             n.vistas, DATE_FORMAT(n.fecha_creacion, '%d/%m/%Y') as fecha
      FROM noticias n
      LEFT JOIN categorias c ON n.categoria_id = c.id
      WHERE n.titulo LIKE ? OR n.contenido LIKE ? OR c.nombre LIKE ?
      ORDER BY n.fecha_creacion DESC
      LIMIT 5
    `, [`%${topic}%`, `%${topic}%`, `%${topic}%`]);
    
    return noticias;
  } catch (error) {
    console.error('Error al buscar noticias:', error);
    return [];
  }
};


const getStats = async () => {
  try {
    const [totalNoticias] = await pool.query('SELECT COUNT(*) as total FROM noticias');
    const [categorias] = await pool.query('SELECT nombre, COUNT(*) as cantidad FROM noticias n JOIN categorias c ON n.categoria_id = c.id GROUP BY c.nombre');
    const [masVistas] = await pool.query('SELECT titulo, vistas FROM noticias ORDER BY vistas DESC LIMIT 3');
    
    return {
      total: totalNoticias[0].total,
      categorias,
      masVistas
    };
  } catch (error) {
    console.error('Error al obtener estadísticas:', error);
    return null;
  }
};


const createPromptWithContext = async (userMessage) => {
  const noticias = await getNewsContext();
  const stats = await getStats();
  
  let context = `Eres un asistente virtual especializado en noticias. Tienes acceso a la siguiente información de nuestra base de datos:\n\n`;
  
  if (stats) {
    context += `ESTADÍSTICAS:\n`;
    context += `- Total de noticias: ${stats.total}\n`;
    context += `- Categorías:\n`;
    stats.categorias.forEach(cat => {
      context += `  * ${cat.nombre}: ${cat.cantidad} noticias\n`;
    });
    context += `- Noticias más vistas:\n`;
    stats.masVistas.forEach((n, i) => {
      context += `  ${i + 1}. "${n.titulo}" (${n.vistas} vistas)\n`;
    });
    context += `\n`;
  }
  
  context += `NOTICIAS RECIENTES:\n`;
  noticias.forEach((noticia, index) => {
    context += `${index + 1}. [${noticia.categoria}] "${noticia.titulo}"\n`;
    context += `   Autor: ${noticia.autor} | Fecha: ${noticia.fecha} | Vistas: ${noticia.vistas}\n`;
    context += `   Resumen: ${noticia.contenido.substring(0, 150)}...\n\n`;
  });
  
  context += `INSTRUCCIONES:\n`;
  context += `- Responde en español de manera amigable y profesional\n`;
  context += `- Si te preguntan por noticias, usa la información proporcionada arriba\n`;
  context += `- Si te preguntan por estadísticas, usa los datos proporcionados\n`;
  context += `- Si te preguntan sobre una categoría específica, menciona las noticias de esa categoría\n`;
  context += `- Si no tienes información específica, di que puedes ayudar con las noticias disponibles\n`;
  context += `- Sé conciso y claro en tus respuestas\n\n`;
  
  context += `PREGUNTA DEL USUARIO: ${userMessage}\n\n`;
  context += `RESPUESTA:`;

  return context;
};


const detectIntent = (message) => {
  const lowerMessage = message.toLowerCase();
  if (lowerMessage.includes('buscar') || lowerMessage.includes('noticias sobre') || lowerMessage.includes('sobre') || lowerMessage.includes('tema')) return 'search';
  if (lowerMessage.includes('cuántas') || lowerMessage.includes('estadística') || lowerMessage.includes('total') || lowerMessage.includes('cantidad')) return 'stats';
  if (lowerMessage.includes('reciente') || lowerMessage.includes('última') || lowerMessage.includes('nuevo')) return 'recent';
  return 'general';
};


const chatWithAI = async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ success: false, error: 'Mensaje requerido' });
    
    const promptWithContext = await createPromptWithContext(message);

    
    const ollamaModel = process.env.OLLAMA_MODEL || 'llama2:7b';
    const ollamaUrl = process.env.OLLAMA_URL || 'http://localhost:11434';

    const ollamaResponse = await fetch(`${ollamaUrl}/api/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: ollamaModel,
        prompt: promptWithContext,
        stream: false
      })
    });

    if (!ollamaResponse.ok) throw new Error('Error al conectar con Ollama');

    const data = await ollamaResponse.json();

    res.json({
      success: true,
      response: data.response,
      context_used: true
    });

  } catch (error) {
    console.error('Error en chat con IA:', error);
    res.status(500).json({ success: false, error: 'Error al procesar la solicitud', message: error.message });
  }
};


const searchNews = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).json({ success: false, error: 'Query requerido' });

    const noticias = await searchNewsByTopic(query);

    res.json({ success: true, data: noticias, count: noticias.length });
  } catch (error) {
    console.error('Error al buscar noticias:', error);
    res.status(500).json({ success: false, error: 'Error al buscar noticias' });
  }
};

// Endpoint para obtener contexto
const getContext = async (req, res) => {
  try {
    const noticias = await getNewsContext();
    const stats = await getStats();

    res.json({ success: true, data: { noticias, stats } });
  } catch (error) {
    console.error('Error al obtener contexto:', error);
    res.status(500).json({ success: false, error: 'Error al obtener contexto' });
  }
};

module.exports = {
  chatWithAI,
  searchNews,
  getContext
};
