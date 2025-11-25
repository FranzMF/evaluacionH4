// src/routes/category.routes.js
const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/category.controller');

// GET /api/categories - Obtener todas las categorías
router.get('/', categoryController.getAllCategories);

// GET /api/categories/stats - Obtener estadísticas por categoría
router.get('/stats', categoryController.getCategoryStats);

module.exports = router;