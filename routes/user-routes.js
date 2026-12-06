const express = require("express");

const router = express.Router();

const { signUp, login } = require("../controllers/user.controllers");


// We create two post routes for user registration and login. 

router.post("/sign-up", signUp);

router.post("/login", login);

module.exports = router;