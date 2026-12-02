
const mongoose = require('mongoose');

// User Schema তৈরি
const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    age: {
        type: Number,
        default: 18
    }

});

// Schema থেকে Model তৈরি
const User = mongoose.model('User', userSchema);

// Model Export
module.exports = User;
