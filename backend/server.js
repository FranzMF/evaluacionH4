// backend/server.js
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();


app.use(cors());
app.use(express.json());


const newsRoutes = require('./src/routes/news.routes');
const categoryRoutes = require('./src/routes/category.routes');
const ollamaRoutes = require('./src/routes/ollama.routes');


app.use('/api/news', newsRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/ollama', ollamaRoutes);


app.get('/', (req, res) => {
  res.json({
    message: '🚀 API de Noticias con IA funcionando!',
    version: '1.0.0',
    endpoints: {
      noticias: '/api/news',
      categorias: '/api/categories',
      chat_ia: '/api/ollama/chat',
      buscar_ia: '/api/ollama/search',
      contexto_ia: '/api/ollama/context'
    }
  });
});


app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date() });
});


app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    error: 'Error del servidor',
    message: err.message
  });
});


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log('========================================');
  console.log(` Servidor corriendo en http://localhost:${PORT}`);
  console.log(` Documentación: http://localhost:${PORT}/`);
  console.log(` Chat IA: http://localhost:${PORT}/api/ollama/chat`);
  console.log('========================================');
});