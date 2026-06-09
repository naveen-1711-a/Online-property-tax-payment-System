const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

const promoteUser = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');

        const email = process.env.ADMIN_EMAIL;
        const user = await User.findOne({ email });

        if (!user) {
            console.log('User not found. Please register first.');
            process.exit();
        }

        user.role = 'admin';
        await user.save();

        console.log(`User ${email} has been promoted to ADMIN.`);
        process.exit();
    } catch (error) {
        console.error('Error:', error.message);
        process.exit(1);
    }
};

promoteUser();
