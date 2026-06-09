const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

const listUsers = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        const users = await User.find({}, 'email role name');
        console.log('--- Current Users in DB ---');
        users.forEach(u => console.log(`${u.email} | ${u.role} | ${u.name}`));
        console.log('---------------------------');
        process.exit();
    } catch (error) {
        console.error(error.message);
        process.exit(1);
    }
};

listUsers();
