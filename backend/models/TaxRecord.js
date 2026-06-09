const mongoose = require('mongoose');

const TaxRecordSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: false
    },
    propertyDetails: {
        ownerName: String,
        propertyId: String,
        address: String,
        propertyType: String,
        area: Number,
        yearBuilt: Number
    },
    calculation: {
        baseValue: Number,
        taxRate: Number,
        totalTax: Number,
        rebate: Number,
        penalty: Number,
        finalAmount: Number
    },
    status: {
        type: String,
        enum: ['Pending', 'Paid'],
        default: 'Pending'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('TaxRecord', TaxRecordSchema);
