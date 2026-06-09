const User = require('../models/User');
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d'
    });
};

exports.registerUser = async (req, res) => {
        const { name, email, password, dob, gender, aadhaar, mobile, address, locality, pincode, zone } = req.body;
    
        try {
            const userExists = await User.findOne({ email });
    
            if (userExists) {
                return res.status(400).json({ message: 'User already exists' });
            }
    
            const user = await User.create({
                name,
                email,
                password,
                role: email === process.env.ADMIN_EMAIL ? 'admin' : 'user',
                dob,
                gender,
                aadhaar,
                mobile,
                address,
                locality,
                pincode,
                zone
            });
    
            if (user) {
                res.status(201).json({
                    _id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                    dob: user.dob,
                    gender: user.gender,
                    aadhaar: user.aadhaar,
                    mobile: user.mobile,
                    address: user.address,
                    locality: user.locality,
                    pincode: user.pincode,
                    zone: user.zone,
                    token: generateToken(user._id)
                });
            } else {
            res.status(400).json({ message: 'Invalid user data' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });
    
            if (user && (await user.matchPassword(password))) {
                res.json({
                    _id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                    dob: user.dob,
                    gender: user.gender,
                    aadhaar: user.aadhaar,
                    mobile: user.mobile,
                    address: user.address,
                    locality: user.locality,
                    pincode: user.pincode,
                    zone: user.zone,
                    token: generateToken(user._id)
                });
            } else {
            res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        if (user) {
            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                dob: user.dob,
                gender: user.gender,
                aadhaar: user.aadhaar,
                mobile: user.mobile,
                address: user.address,
                locality: user.locality,
                pincode: user.pincode,
                zone: user.zone,
                token: generateToken(user._id)
            });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);

        if (user) {
                user.name = req.body.name || user.name;
                user.email = req.body.email || user.email;
                user.dob = req.body.dob || user.dob;
                user.gender = req.body.gender || user.gender;
                user.aadhaar = req.body.aadhaar || user.aadhaar;
                user.mobile = req.body.mobile || user.mobile;
                user.address = req.body.address || user.address;
                user.locality = req.body.locality || user.locality;
                user.pincode = req.body.pincode || user.pincode;
                user.zone = req.body.zone || user.zone;
                
                if (req.body.password) {
                    user.password = req.body.password;
                }
    
                const updatedUser = await user.save();
    
                res.json({
                    _id: updatedUser._id,
                    name: updatedUser.name,
                    email: updatedUser.email,
                    role: updatedUser.role,
                    dob: updatedUser.dob,
                    gender: updatedUser.gender,
                    aadhaar: updatedUser.aadhaar,
                    mobile: updatedUser.mobile,
                    address: updatedUser.address,
                    locality: updatedUser.locality,
                    pincode: updatedUser.pincode,
                    zone: updatedUser.zone,
                    token: generateToken(updatedUser._id)
                });
            } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find({}).select('-password');
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (user) {
            user.name = req.body.name || user.name;
            user.email = req.body.email || user.email;
            
            if (req.body.role) {
                user.role = req.body.role === 'Super Admin' ? 'admin' : 'user';
            }

            const updatedUser = await user.save();
            res.json(updatedUser);
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.deleteUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (user) {
            await User.deleteOne({ _id: user._id });
            res.json({ message: 'User removed' });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
