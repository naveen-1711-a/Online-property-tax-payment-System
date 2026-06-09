const Grievance = require('../models/Grievance');

exports.createGrievance = async (req, res) => {
    try {
        const { propertyId, name, email, mobile, category, subject, description, userId } = req.body;
        
        const grievanceId = 'GRV-' + Date.now().toString().slice(-8);

        const grievance = await Grievance.create({
            propertyId,
            name,
            email,
            mobile,
            category,
            subject,
            description,
            grievanceId,
            userId: req.user ? req.user._id : (userId || null)
        });

        res.status(201).json(grievance);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getGrievances = async (req, res) => {
    try {
        const grievances = await Grievance.find({}).sort({ createdAt: -1 });
        res.json(grievances);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getUserGrievances = async (req, res) => {
    console.log('Controller: getUserGrievances called for user:', req.user?._id);
    try {
        const grievances = await Grievance.find({ userId: req.user._id }).sort({ createdAt: -1 });
        res.json(grievances);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateGrievanceStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const grievance = await Grievance.findById(req.params.id);

        if (grievance) {
            grievance.status = status;
            const updatedGrievance = await grievance.save();
            res.json(updatedGrievance);
        } else {
            res.status(404).json({ message: 'Grievance not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.trackGrievance = async (req, res) => {
    try {
        const { id } = req.params;
        // Case-insensitive search
        let grievance = await Grievance.findOne({ 
            grievanceId: { $regex: new RegExp(`^${id}$`, 'i') } 
        });
        
        if (!grievance) {
            // Try searching by propertyId if not found as grievanceId
            grievance = await Grievance.findOne({ 
                propertyId: { $regex: new RegExp(`^${id}$`, 'i') } 
            }).sort({ createdAt: -1 });
        }

        if (grievance) {
            res.json(grievance);
        } else {
            res.status(404).json({ message: 'No grievance record found with this ID' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
