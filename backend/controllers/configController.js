const AppConfig = require('../models/AppConfig');

// Get a config by key
exports.getConfig = async (req, res) => {
    try {
        const config = await AppConfig.findOne({ key: req.params.key });
        res.json(config ? config.value : null);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update or Create a config by key
exports.updateConfig = async (req, res) => {
    const { key } = req.params;
    const { value } = req.body;

    try {
        const config = await AppConfig.findOneAndUpdate(
            { key },
            { value },
            { new: true, upsert: true }
        );
        res.json(config.value);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all configs (Admin only)
exports.getAllConfigs = async (req, res) => {
    try {
        const configs = await AppConfig.find({});
        const result = {};
        configs.forEach(c => result[c.key] = c.value);
        res.json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all configs (Public version for Calculator)
exports.getPublicConfigs = async (req, res) => {
    try {
        const configs = await AppConfig.find({});
        const result = {};
        configs.forEach(c => result[c.key] = c.value);
        res.json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
