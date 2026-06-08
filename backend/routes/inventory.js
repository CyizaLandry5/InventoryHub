// ==========================================
// INVENTORY ROUTES
// Defines all API endpoints
// ==========================================

const express = require('express');
const router = express.Router();
const inventoryController = require('../controllers/inventoryController');
const { validateInventoryItem, validateUpdateItem } = require('../middleware/validation');

// Routes
router.get('/', inventoryController.getAllItems);
router.get('/search', inventoryController.searchItems);
router.get('/:id', inventoryController.getItemById);
router.post('/', validateInventoryItem, inventoryController.createItem);
router.put('/:id', validateUpdateItem, inventoryController.updateItem);
router.delete('/:id', inventoryController.deleteItem);

module.exports = router;