const express = require('express');
const ctrl = require('../controllers/articlesController');
const { createArticle, updateArticle } = require('../validators/article.validator');
const asyncHandler = require('../utils/asyncHandler');
const validateRequest = require('../utils/validateRequest');

const router = express.Router();

router.get('/', asyncHandler(ctrl.list));
router.post('/', createArticle, validateRequest, asyncHandler(ctrl.create));
router.patch('/:id', updateArticle, validateRequest, asyncHandler(ctrl.update));

module.exports = router;
