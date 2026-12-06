const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');

const userSchema = mongoose.Schema(
    {
        name:{
            type: String,
            required: [true, "Please provide a name"],
        },
        email:{
            type: String,
            required: [true, "Please provide an email"],
            unique: true,
        },
        password:{
            type: String,
            required: [true, "Please provide a password"],
            minLength: 6,
        }
    },
    {timestamps: true}
)

const User = mongoose.model("User", userSchema);

module.exports = User;