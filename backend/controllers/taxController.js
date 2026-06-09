const TaxRecord = require('../models/TaxRecord');

exports.createTaxRecord = async (req, res) => {
    try {
        const { propertyDetails, calculation, status } = req.body;
        
        const taxRecord = new TaxRecord({
            user: req.user ? req.user._id : null,
            propertyDetails,
            calculation,
            status: status || 'Pending'
        });

        const createdRecord = await taxRecord.save();
        res.status(201).json(createdRecord);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getMyTaxRecords = async (req, res) => {
    try {
        const records = await TaxRecord.find({ user: req.user._id }).sort({ createdAt: -1 });
        res.json(records);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getAllTaxRecords = async (req, res) => {
    try {
        const records = await TaxRecord.find({}).populate('user', 'id name email');
        res.json(records);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateTaxRecordStatus = async (req, res) => {
    console.log(`PUT request for TaxRecord ID: ${req.params.id}, User: ${req.user?._id || 'Guest'}`);
    try {
        const { status } = req.body;
        const record = await TaxRecord.findById(req.params.id);

        if (record) {
            console.log(`[DB] Updating Record ${record._id} to Paid. Current User: ${req.user?._id || 'None (Guest)'}`);
            record.status = status || 'Paid';
            
            if (req.user) {
                record.user = req.user._id;
            }

            const updatedRecord = await record.save();
            res.json(updatedRecord);
        } else {
            res.status(404).json({ message: 'Record not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Search for a tax record by property ID
exports.searchTaxRecord = async (req, res) => {
    console.log(`Searching for record with Property ID: ${req.params.pid}`);
    try {
        const record = await TaxRecord.findOne({ 'propertyDetails.propertyId': req.params.pid }).populate('user', 'name email');
        if (!record) {
            return res.status(404).json({ message: 'Property record not found' });
        }
        res.json(record);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get sample IDs for search page
exports.getSampleIds = async (req, res) => {
    try {
        const records = await TaxRecord.find({}, { 'propertyDetails.propertyId': 1 })
            .sort({ createdAt: -1 })
            .limit(4);
        const ids = records.map(r => r.propertyDetails.propertyId).filter(id => id);
        res.json(ids);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete a tax record
exports.deleteTaxRecord = async (req, res) => {
    try {
        const record = await TaxRecord.findById(req.params.id);
        if (!record) {
            return res.status(404).json({ message: 'Record not found' });
        }
        await record.deleteOne();
        res.json({ message: 'Record removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
