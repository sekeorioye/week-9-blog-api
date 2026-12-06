const Joi = require("joi");
const User = require("../models/user-model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const signUp = async (req,res,next) =>{
    const signUpSchema = Joi.object({
        name: Joi.string().min(2).required("Please provide a name"),
        email: Joi.string().email().required("Please provide a valid email"),
        password: Joi.string().min(6, "Password must be at least 6 characters long").required("Please provide a password")
    })

    const {error} = signUpSchema.validate(req.body);
    if (error){
        return res.status(400).json({message: error.details[0].message});
    }
   const {name, email, password} = req.body;
   
   const salt = await bcrypt.genSalt(10);
   const hashed = await bcrypt.hash(password, salt);

   const user = new User({
        name:name,
        email:email,
        password:hashed
   });

   await user.save();

   try {
    return res.status(201).json({message: "User created successfully"});
   }
   catch (error) {
    next(error);
   }
};

const login = async (req,res,next) =>{
    const loginSchema = Joi.object({
        email: Joi.string().email().required(),
        password: Joi.string().min(6).required()
    });

const {error} = loginSchema.validate(req.body);

    if (error){
        return res.status(400).json({message: error.details[0].message});
    }

   

try{
     const {email, password} = req.body;
    const user = await User.findOne({email:email});
    if (!user){
        return res.status(404).json({message: "User not found"});
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch){
        return res.status(401).json({message: "Invalid credentials"});
    }

    const token = jwt.sign(
        { userId: user._id , name: user.name, email: user.email},
        process.env.JWT_SECRET,
        { expiresIn: "5d" }
    );
    return res.status(200).json({ message: "Login successful", user, token });
}
catch (error) {
    next(error);
} 
}

module.exports = {
    signUp,
    login
}