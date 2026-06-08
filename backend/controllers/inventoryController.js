// ==========================================
// INVENTORY CONTROLLER
// Handles all CRUD operations with JSON responses
// ==========================================

const InventoryModel = require('../models/InventoryItem');

// GET all items
const getAllItems = (req, res) => {
    try {
        const items = InventoryModel.getAllItems();
        
        res.status(200).json({
            status: 'success',
            data: {
                count: items.length,
                items: items
            },
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: 'Failed to retrieve inventory items',
            error: error.message
        });
    }
};

// GET single item
const getItemById = (req, res) => {
    try {
        const { id } = req.params;
        const item = InventoryModel.getItemById(id);
        
        if (!item) {
            return res.status(404).json({
                status: 'error',
                message: `Item with ID ${id} not found`
            });
        }
        
        res.status(200).json({
            status: 'success',
            data: item,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: 'Failed to retrieve item',
            error: error.message
        });
    }
};

// POST create new item
const createItem = (req, res) => {
    try {
        const newItem = InventoryModel.createItem(req.validatedData);
        
        res.status(201).json({
            status: 'success',
            message: 'Item created successfully',
            data: newItem,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: 'Failed to create item',
            error: error.message
        });
    }
};

// PUT update item
const updateItem = (req, res) => {
    try {
        const { id } = req.params;
        
        // Check if item exists
        const existingItem = InventoryModel.getItemById(id);
        if (!existingItem) {
            return res.status(404).json({
                status: 'error',
                message: `Item with ID ${id} not found`
            });
        }
        
        const updatedItem = InventoryModel.updateItem(id, req.validatedData);
        
        res.status(200).json({
            status: 'success',
            message: 'Item updated successfully',
            data: updatedItem,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: 'Failed to update item',
            error: error.message
        });
    }
};

// DELETE item
const deleteItem = (req, res) => {
    try {
        const { id } = req.params;
        
        // Check if item exists
        const existingItem = InventoryModel.getItemById(id);
        if (!existingItem) {
            return res.status(404).json({
                status: 'error',
                message: `Item with ID ${id} not found`
            });
        }
        
        const deleted = InventoryModel.deleteItem(id);
        
        if (!deleted) {
            throw new Error('Failed to delete item');
        }
        
        res.status(200).json({
            status: 'success',
            message: 'Item deleted successfully',
            data: { deletedItem: existingItem },
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: 'Failed to delete item',
            error: error.message
        });
    }
};

// GET search items
const searchItems = (req, res) => {
    try {
        const { q } = req.query;
        
        if (!q) {
            return res.status(400).json({
                status: 'error',
                message: 'Search query parameter "q" is required'
            });
        }
        
        const results = InventoryModel.searchItems(q);
        
        res.status(200).json({
            status: 'success',
            data: {
                query: q,
                count: results.length,
                items: results
            },
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: 'Failed to search items',
            error: error.message
        });
    }
};

module.exports = {
    getAllItems,
    getItemById,
    createItem,
    updateItem,
    deleteItem,
    searchItems
};