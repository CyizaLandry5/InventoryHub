import React from 'react';

const InventoryList = ({ items, loading, error, onEdit, onDelete }) => {
    if (loading) {
        return <div className="loading">Loading inventory items...</div>;
    }

    if (error) {
        return <div className="error">⚠️ {error}</div>;
    }

    if (items.length === 0) {
        return <div className="stats">No items found. Add your first inventory item!</div>;
    }

    const totalValue = items.reduce((sum, item) => sum + (item.quantity * item.price), 0);
    const lowStockItems = items.filter(item => item.quantity < 10).length;

    return (
        <>
            <div className="stats">
                📊 Total Items: {items.length} | 
                💰 Total Value: ${totalValue.toFixed(2)} | 
                ⚠️ Low Stock Items: {lowStockItems}
            </div>
            
            <table className="inventory-table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>SKU</th>
                        <th>Category</th>
                        <th>Quantity</th>
                        <th>Price</th>
                        <th>Supplier</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {items.map(item => (
                        <tr key={item.id}>
                            <td>{item.name}</td>
                            <td>{item.sku}</td>
                            <td>{item.category}</td>
                            <td style={{ color: item.quantity < 10 ? '#e53e3e' : '#333' }}>
                                {item.quantity}
                                {item.quantity < 10 && ' 🔴'}
                            </td>
                            <td>${item.price.toFixed(2)}</td>
                            <td>{item.supplier}</td>
                            <td>
                                <button 
                                    className="edit-btn" 
                                    onClick={() => onEdit(item)}
                                >
                                    ✏️ Edit
                                </button>
                                <button 
                                    className="delete-btn" 
                                    onClick={() => onDelete(item.id)}
                                >
                                    🗑️ Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
};

export default InventoryList;