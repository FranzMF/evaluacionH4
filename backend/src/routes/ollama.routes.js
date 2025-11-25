// backend/src/routes/ollama.routes.js
const express = require('express');
const router = express.Router();
const ollamaController = require('../controllers/ollama.controller');

// POST /api/ollama/chat - Chat con IA usando contexto de BD
router.post('/chat', ollamaController.chatWithAI);

// GET /api/ollama/search?query=tecnologia - Buscar noticias
router.get('/search', ollamaController.searchNews);

// GET /api/ollama/context - Obtener contexto de noticias
router.get('/context', ollamaController.getContext);

module.exports = router;