const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Grievance = require('./models/Grievance');

dotenv.config();

const seedGrievance = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');

        const sample = new Grievance({
            propertyId: 'PTX-2024-999999',
            name: 'Sample User',
            email: 'sample@example.com',
            mobile: '9876543210',
            category: 'Wrong Tax Assessment',
            subject: 'Tax amount is too high',
            description: 'The automated assessment has calculated a tax of ₹15,000 which is significantly higher than last year. Please review.',
            grievanceId: 'GRV-SEED-001',
            status: 'Pending'
        });

        await sample.save();
        console.log('Sample grievance created: GRV-SEED-001');
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedGrievance();
