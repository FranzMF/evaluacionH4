// src/routes/news.routes.js
const express = require('express');
const router = express.Router();
const newsController = require('../controllers/news.controller');


router.get('/', newsController.getAllNews);


router.get('/most-viewed', newsController.getMostViewed);


router.get('/:id', newsController.getNewsById);


router.post('/', newsController.createNews);


router.put('/:id', newsController.updateNews);


router.delete('/:id', newsController.deleteNews);


router.get('/category/:categoria', newsController.getNewsByCategory);

module.exports = router;