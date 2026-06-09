const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

const createAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');

        const adminEmail = process.env.ADMIN_EMAIL || '17enlight@gmail.com';
        const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';

        let user = await User.findOne({ email: adminEmail });

        if (user) {
            console.log('Admin user already exists. Updating password and role...');
            user.password = adminPassword;
            user.role = 'admin';
            await user.save();
            console.log('Admin user updated successfully.');
        } else {
            console.log('Creating new Admin user...');
            user = new User({
                name: 'System Administrator',
                email: adminEmail,
                password: adminPassword,
                role: 'admin',
                dob: '1990-01-01',
                gender: 'Other',
                aadhaar: '000000000000',
                mobile: '0000000000',
                address: 'System',
                locality: 'System',
                pincode: '000000',
                zone: 'Central'
            });
            await user.save();
            console.log('Admin user created successfully.');
        }

        console.log('-----------------------------------');
        console.log(`Email: ${adminEmail}`);
        console.log(`Password: ${adminPassword}`);
        console.log('-----------------------------------');
        
        process.exit();
    } catch (error) {
        console.error('Error:', error.message);
        process.exit(1);
    }
};

createAdmin();
