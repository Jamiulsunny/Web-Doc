const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },

    age: {
        type: Number,
        default: 18
    }

}, { timestamps: true });

const User = mongoose.model('User', userSchema);

module.exports = User;