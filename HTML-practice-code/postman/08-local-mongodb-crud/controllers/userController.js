const User = require('../models/User');
const AppError = require('../utils/AppError');

// CREATE USER
const createUser = async (req, res, next) => {

    try {

        const newUser = await User.create({

            name: req.body.name,
            email: req.body.email,
            age: req.body.age

        });

        res.status(201).json(newUser);

    } catch (error) {

        next(error);

    }

};


// GET ALL USERS
const getAllUsers = async (req, res, next) => {

    try {

        const users = await User.find();

        res.status(200).json(users);

    } catch (error) {

        next(error);

    }

};


// GET USER BY ID
const getUserById = async (req, res, next) => {

    try {

        const user = await User.findById(req.params.id);

        if (!user) {

            return next(new AppError('User not found', 404));

        }

        res.status(200).json(user);

    } catch (error) {

        next(error);

    }

};


// UPDATE USER
const updateUser = async (req, res, next) => {

    try {

        const updatedUser = await User.findByIdAndUpdate(

            req.params.id,

            req.body,

            {
                new: true,
                runValidators: true
            }

        );

        if (!updatedUser) {

            return next(new AppError('User not found', 404));

        }

        res.status(200).json(updatedUser);

    } catch (error) {

        next(error);

    }

};


// DELETE USER
const deleteUser = async (req, res, next) => {

    try {

        const deletedUser = await User.findByIdAndDelete(req.params.id);

        if (!deletedUser) {

            return next(new AppError('User not found', 404));

        }

        res.status(200).json({

            message: 'User deleted successfully'

        });

    } catch (error) {

        next(error);

    }

};


// EXPORT ALL FUNCTIONS
module.exports = {

    createUser,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser

};