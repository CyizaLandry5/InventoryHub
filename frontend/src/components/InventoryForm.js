import React, { useState, useEffect } from 'react';

const InventoryForm = ({ onSubmit, onCancel, initialData }) => {
    const [formData, setFormData] = useState({
        name: '',
        sku: '',
        category: '',
        quantity: '',
        price: '',
        supplier: ''
    });
    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);
    const [submitMessage, setSubmitMessage] = useState(null);

    useEffect(() => {
        if (initialData) {
            setFormData({
                name: initialData.name,
                sku: initialData.sku,
                category: initialData.category,
                quantity: initialData.quantity,
                price: initialData.price,
                supplier: initialData.supplier
            });
        }
    }, [initialData]);

    const validate = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.sku.trim()) newErrors.sku = 'SKU is required';
        if (!formData.category.trim()) newErrors.category = 'Category is required';
        if (!formData.quantity || formData.quantity < 0) newErrors.quantity = 'Valid quantity is required';
        if (!formData.price || formData.price <= 0) newErrors.price = 'Valid price is required';
        if (!formData.supplier.trim()) newErrors.supplier = 'Supplier is required';
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validate()) return;
        
        setSubmitting(true);
        setSubmitMessage(null);
        
        const result = await onSubmit({
            ...formData,
            quantity: parseInt(formData.quantity),
            price: parseFloat(formData.price)
        });
        
        if (result.success) {
            setSubmitMessage({ type: 'success', text: initialData ? 'Item updated successfully!' : 'Item added successfully!' });
            if (!initialData) {
                setFormData({ name: '', sku: '', category: '', quantity: '', price: '', supplier: '' });
            }
            setTimeout(() => setSubmitMessage(null), 3000);
        } else {
            setSubmitMessage({ type: 'error', text: result.error || 'Operation failed' });
        }
        
        setSubmitting(false);
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>{initialData ? '✏️ Edit Inventory Item' : '➕ Add New Item'}</h2>
            
            {submitMessage && (
                <div className={submitMessage.type === 'success' ? 'success' : 'error'} style={{ marginBottom: '15px' }}>
                    {submitMessage.text}
                </div>
            )}
            
            <div className="form-group">
                <label>Product Name *</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} />
                {errors.name && <span className="error">{errors.name}</span>}
            </div>
            
            <div className="form-group">
                <label>SKU *</label>
                <input type="text" name="sku" value={formData.sku} onChange={handleChange} />
                {errors.sku && <span className="error">{errors.sku}</span>}
            </div>
            
            <div className="form-group">
                <label>Category *</label>
                <input type="text" name="category" value={formData.category} onChange={handleChange} />
                {errors.category && <span className="error">{errors.category}</span>}
            </div>
            
            <div className="form-group">
                <label>Quantity *</label>
                <input type="number" name="quantity" value={formData.quantity} onChange={handleChange} min="0" />
                {errors.quantity && <span className="error">{errors.quantity}</span>}
            </div>
            
            <div className="form-group">
                <label>Price *</label>
                <input type="number" step="0.01" name="price" value={formData.price} onChange={handleChange} min="0" />
                {errors.price && <span className="error">{errors.price}</span>}
            </div>
            
            <div className="form-group">
                <label>Supplier *</label>
                <input type="text" name="supplier" value={formData.supplier} onChange={handleChange} />
                {errors.supplier && <span className="error">{errors.supplier}</span>}
            </div>
            
            <div>
                <button type="submit" disabled={submitting}>
                    {submitting ? 'Processing...' : (initialData ? 'Update Item' : 'Add Item')}
                </button>
                {onCancel && (
                    <button type="button" onClick={onCancel} style={{ marginLeft: '10px', background: '#aaa' }}>
                        Cancel
                    </button>
                )}
            </div>
        </form>
    );
};

export default InventoryForm;