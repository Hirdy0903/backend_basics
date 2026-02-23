const express = require("express");
const router = express.Router();

const {
  handleGetAllUsers,
  handleGetUserById,
  handleCreateUser,
  handleUpdateUser,
  handleDeleteUser
} = require("../controllers/user");

// GET all + POST
router.route("/")
  .get(handleGetAllUsers)
  .post(handleCreateUser);

// GET by ID + PATCH + DELETE
router.route("/:id")
  .get(handleGetUserById)
  .patch(handleUpdateUser)
  .delete(handleDeleteUser);

module.exports = router;