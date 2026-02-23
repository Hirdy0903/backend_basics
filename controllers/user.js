const User = require("../models/user");

// ------------------- Get All Users -------------------
async function handleGetAllUsers(req, res) {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
}

// ------------------- Get User By ID -------------------
async function handleGetUserById(req, res) {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json(user);
  } catch (err) {
    res.status(400).json({ error: "Invalid ID" });
  }
}

// ------------------- Create User -------------------
async function handleCreateUser(req, res) {
  

  try {
    const body = req.body;

    if (
      !body.first_name ||
      !body.last_name ||
      !body.email ||
      !body.gender ||
      !body.ip_address
    ) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const newUser = await User.create(body);

    res.status(201).json({
      status: "success",
      data: newUser
    });

  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ error: "Email already exists" });
    }
    res.status(500).json({ error: "Server error" });
  }
}

// ------------------- Update User -------------------
async function handleUpdateUser(req, res) {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json(updatedUser);

  } catch (err) {
    res.status(400).json({ error: "Invalid ID" });
  }
}

// ------------------- Delete User -------------------
async function handleDeleteUser(req, res) {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);

    if (!deletedUser) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json({ message: "User deleted successfully" });

  } catch (err) {
    res.status(400).json({ error: "Invalid ID" });
  }
}

module.exports = {
  handleGetAllUsers,
  handleGetUserById,
  handleCreateUser,
  handleUpdateUser,
  handleDeleteUser
};