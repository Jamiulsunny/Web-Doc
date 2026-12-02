// Create User
const createUser = (req, res) => {
    const name = req.body.name;
    const email = req.body.email;

    res.send(`User created: ${name}, ${email}`);
};

// Update User
const updateUser = (req, res) => {
    res.send('User updated');
};

// Delete User
const deleteUser = (req, res) => {
    res.send('User deleted');
};

// Get User by ID
const getUserById = (req, res) => {
    const userId = req.params.id;

    res.send(`User ID: ${userId}`);
};

// Export all functions
module.exports = {
    createUser,
    updateUser,
    deleteUser,
    getUserById
};