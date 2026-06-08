// ==========================================
// API SERVICE LAYER
// Handles all frontend-backend communication
// Structured JSON requests and responses
// ==========================================

import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10000, // 10 second timeout
});

// Request interceptor for logging
apiClient.interceptors.request.use(
    (config) => {
        console.log(`📤 API Request: ${config.method.toUpperCase()} ${config.url}`);
        return config;
    },
    (error) => {
        console.error('Request error:', error);
        return Promise.reject(error);
    }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
    (response) => {
        console.log(`📥 API Response: ${response.status} ${response.config.url}`);
        return response;
    },
    (error) => {
        if (error.response) {
            console.error(`API Error ${error.response.status}:`, error.response.data);
        } else if (error.request) {
            console.error('No response from server. Is the backend running?');
        } else {
            console.error('Request setup error:', error.message);
        }
        return Promise.reject(error);
    }
);

// Fetch all inventory items
export const fetchInventory = async () => {
    try {
        const response = await apiClient.get('/inventory');
        if (response.data.status === 'success') {
            return response.data.data.items;
        }
        throw new Error(response.data.message || 'Failed to fetch inventory');
    } catch (error) {
        if (error.code === 'ECONNREFUSED') {
            throw new Error('Cannot connect to server. Please ensure the backend is running on port 5000');
        }
        throw error;
    }
};

// Fetch single inventory item
export const fetchItemById = async (id) => {
    try {
        const response = await apiClient.get(`/inventory/${id}`);
        if (response.data.status === 'success') {
            return response.data.data;
        }
        throw new Error(response.data.message || 'Item not found');
    } catch (error) {
        throw error;
    }
};

// Create new inventory item
export const createItem = async (itemData) => {
    try {
        const response = await apiClient.post('/inventory', itemData);
        if (response.data.status === 'success') {
            return response.data.data;
        }
        throw new Error(response.data.message || 'Failed to create item');
    } catch (error) {
        if (error.response?.data?.errors) {
            throw new Error(error.response.data.errors[0].message);
        }
        throw error;
    }
};

// Update inventory item
export const updateItem = async (id, itemData) => {
    try {
        const response = await apiClient.put(`/inventory/${id}`, itemData);
        if (response.data.status === 'success') {
            return response.data.data;
        }
        throw new Error(response.data.message || 'Failed to update item');
    } catch (error) {
        if (error.response?.data?.errors) {
            throw new Error(error.response.data.errors[0].message);
        }
        throw error;
    }
};

// Delete inventory item
export const deleteItem = async (id) => {
    try {
        const response = await apiClient.delete(`/inventory/${id}`);
        if (response.data.status === 'success') {
            return true;
        }
        throw new Error(response.data.message || 'Failed to delete item');
    } catch (error) {
        throw error;
    }
};

// Search inventory items
export const searchItems = async (query) => {
    try {
        const response = await apiClient.get(`/inventory/search?q=${encodeURIComponent(query)}`);
        if (response.data.status === 'success') {
            return response.data.data.items;
        }
        throw new Error(response.data.message || 'Search failed');
    } catch (error) {
        throw error;
    }
};

// Health check
export const checkHealth = async () => {
    try {
        const response = await apiClient.get('/health');
        return response.data;
    } catch (error) {
        throw error;
    }
};