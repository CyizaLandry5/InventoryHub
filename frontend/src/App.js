// ==========================================
// INVENTORYHUB MAIN APP COMPONENT
// Seamless frontend-backend communication
// ==========================================

import React, { useState, useEffect } from 'react';
import InventoryList from './components/InventoryList';
import InventoryForm from './components/InventoryForm';
import SearchBar from './components/SearchBar';
import { fetchInventory, createItem, updateItem, deleteItem, searchItems } from './services/api';

function App() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editingItem, setEditingItem] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    // Load inventory on component mount
    useEffect(() => {
        loadInventory();
    }, []);

    // Load inventory when search query changes
    useEffect(() => {
        if (searchQuery === '') {
            loadInventory();
        } else {
            handleSearch(searchQuery);
        }
    }, [searchQuery]);

    const loadInventory = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await fetchInventory();
            setItems(data);
        } catch (err) {
            setError('Failed to load inventory. Please check if the backend server is running.');
            console.error('Error loading inventory:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = async (query) => {
        setLoading(true);
        try {
            const results = await searchItems(query);
            setItems(results);
        } catch (err) {
            setError('Search failed. Please try again.');
            console.error('Search error:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateItem = async (itemData) => {
        try {
            const newItem = await createItem(itemData);
            setItems(prevItems => [...prevItems, newItem]);
            return { success: true };
        } catch (err) {
            console.error('Create error:', err);
            return { success: false, error: err.message };
        }
    };

    const handleUpdateItem = async (id, itemData) => {
        try {
            const updatedItem = await updateItem(id, itemData);
            setItems(prevItems => prevItems.map(item => 
                item.id === id ? updatedItem : item
            ));
            setEditingItem(null);
            return { success: true };
        } catch (err) {
            console.error('Update error:', err);
            return { success: false, error: err.message };
        }
    };

    const handleDeleteItem = async (id) => {
        if (window.confirm('Are you sure you want to delete this item?')) {
            try {
                await deleteItem(id);
                setItems(prevItems => prevItems.filter(item => item.id !== id));
                return { success: true };
            } catch (err) {
                console.error('Delete error:', err);
                return { success: false, error: err.message };
            }
        }
    };

    const handleEdit = (item) => {
        setEditingItem(item);
    };

    const handleCancelEdit = () => {
        setEditingItem(null);
    };

    return (
        <div className="app">
            <header className="app-header">
                <h1>📦 InventoryHub</h1>
                <p>Full-Stack Inventory Management System</p>
            </header>
            
            <div className="content">
                <div className="form-card">
                    <InventoryForm 
                        onSubmit={editingItem ? 
                            (data) => handleUpdateItem(editingItem.id, data) : 
                            handleCreateItem
                        }
                        onCancel={editingItem ? handleCancelEdit : null}
                        initialData={editingItem}
                    />
                </div>
                
                <div className="list-card">
                    <SearchBar onSearch={setSearchQuery} />
                    <InventoryList 
                        items={items}
                        loading={loading}
                        error={error}
                        onEdit={handleEdit}
                        onDelete={handleDeleteItem}
                    />
                </div>
            </div>
        </div>
    );
}

export default App;