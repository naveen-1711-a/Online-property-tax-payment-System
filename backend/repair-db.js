const mongoose = require('mongoose');
require('dotenv').config();
const TaxRecord = require('./models/TaxRecord');

async function fixRecords() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');
        
        // Fix records without propertyId
        const result = await TaxRecord.updateMany(
            { 'propertyDetails.propertyId': { $exists: false } },
            { $set: { 'propertyDetails.propertyId': 'PTX-REPAIR-2024' } }
        );
        console.log(`Updated ${result.modifiedCount} records without PIDs`);

        // Update some specific ones to mark them as Paid for the demo
        const result2 = await TaxRecord.updateMany(
            { status: 'Pending' },
            { $set: { status: 'Paid' } }
        );
        console.log(`Updated ${result2.modifiedCount} pending records to Paid`);

        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

fixRecords();
