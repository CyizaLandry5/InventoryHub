// ==========================================
// INVENTORY MODEL
// In-memory storage with structured JSON responses
// ==========================================

const { v4: uuidv4 } = require('uuid');

// In-memory storage
let inventoryItems = [];

// Initialize with sample data
const initializeSampleData = () => {
    if (inventoryItems.length === 0) {
        inventoryItems = [
            {
                id: uuidv4(),
                name: 'Laptop Pro X',
                sku: 'LAP-001',
                category: 'Electronics',
                quantity: 45,
                price: 1299.99,
                supplier: 'TechSupply Co.',
                lastUpdated: new Date().toISOString()
            },
            {
                id: uuidv4(),
                name: 'Wireless Mouse',
                sku: 'MOU-002',
                category: 'Accessories',
                quantity: 120,
                price: 29.99,
                supplier: 'AccessoryWorld',
                lastUpdated: new Date().toISOString()
            },
            {
                id: uuidv4(),
                name: 'Mechanical Keyboard',
                sku: 'KEY-003',
                category: 'Accessories',
                quantity: 78,
                price: 89.99,
                supplier: 'KeyMaster Inc.',
                lastUpdated: new Date().toISOString()
            },
            {
                id: uuidv4(),
                name: '27" Monitor',
                sku: 'MON-004',
                category: 'Electronics',
                quantity: 32,
                price: 349.99,
                supplier: 'DisplayTech',
                lastUpdated: new Date().toISOString()
            },
            {
                id: uuidv4(),
                name: 'USB-C Cable',
                sku: 'CAB-005',
                category: 'Cables',
                quantity: 250,
                price: 12.99,
                supplier: 'CableMaster',
                lastUpdated: new Date().toISOString()
            }
        ];
    }
};

initializeSampleData();

// CRUD Operations
const getAllItems = () => {
    return [...inventoryItems];
};

const getItemById = (id) => {
    return inventoryItems.find(item => item.id === id);
};

const createItem = (itemData) => {
    const newItem = {
        id: uuidv4(),
        ...itemData,
        lastUpdated: new Date().toISOString()
    };
    inventoryItems.push(newItem);
    return newItem;
};

const updateItem = (id, itemData) => {
    const index = inventoryItems.findIndex(item => item.id === id);
    if (index === -1) return null;
    
    const updatedItem = {
        ...inventoryItems[index],
        ...itemData,
        id: inventoryItems[index].id, // Preserve original ID
        lastUpdated: new Date().toISOString()
    };
    inventoryItems[index] = updatedItem;
    return updatedItem;
};

const deleteItem = (id) => {
    const index = inventoryItems.findIndex(item => item.id === id);
    if (index === -1) return false;
    inventoryItems.splice(index, 1);
    return true;
};

const searchItems = (query) => {
    const searchTerm = query.toLowerCase();
    return inventoryItems.filter(item => 
        item.name.toLowerCase().includes(searchTerm) ||
        item.sku.toLowerCase().includes(searchTerm) ||
        item.category.toLowerCase().includes(searchTerm)
    );
};

module.exports = {
    getAllItems,
    getItemById,
    createItem,
    updateItem,
    deleteItem,
    searchItems
};