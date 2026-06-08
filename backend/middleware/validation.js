// ==========================================
// INPUT VALIDATION MIDDLEWARE
// Using Joi schema validation
// ==========================================

const Joi = require('joi');

const inventoryItemSchema = Joi.object({
    name: Joi.string().min(2).max(100).required(),
    sku: Joi.string().min(3).max(20).required(),
    category: Joi.string().min(2).max(50).required(),
    quantity: Joi.number().integer().min(0).max(10000).required(),
    price: Joi.number().positive().precision(2).required(),
    supplier: Joi.string().min(2).max(100).required()
});

const updateItemSchema = Joi.object({
    name: Joi.string().min(2).max(100).optional(),
    sku: Joi.string().min(3).max(20).optional(),
    category: Joi.string().min(2).max(50).optional(),
    quantity: Joi.number().integer().min(0).max(10000).optional(),
    price: Joi.number().positive().precision(2).optional(),
    supplier: Joi.string().min(2).max(100).optional()
}).min(1);

const validateInventoryItem = (req, res, next) => {
    const { error, value } = inventoryItemSchema.validate(req.body, { abortEarly: false });
    
    if (error) {
        const errors = error.details.map(detail => ({
            field: detail.path[0],
            message: detail.message
        }));
        
        return res.status(400).json({
            status: 'error',
            message: 'Validation failed',
            errors: errors
        });
    }
    
    req.validatedData = value;
    next();
};

const validateUpdateItem = (req, res, next) => {
    const { error, value } = updateItemSchema.validate(req.body, { abortEarly: false });
    
    if (error) {
        const errors = error.details.map(detail => ({
            field: detail.path[0],
            message: detail.message
        }));
        
        return res.status(400).json({
            status: 'error',
            message: 'Validation failed',
            errors: errors
        });
    }
    
    req.validatedData = value;
    next();
};

module.exports = {
    validateInventoryItem,
    validateUpdateItem
};