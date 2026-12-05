const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        unique: [true, "User name already exist"],
        required: [true, "Email is required"]
    },
    email: {
        type: String,
        unique: [true, "Email is already exist"],
        required: [true, "Email is required"]
    },
    password: {
        type: String,
        required: [true, "password is required"]
    },
    bio: String,
    profileImage: {
        type: String,
        default: "https://ik.imagekit.io/Legend/istockphoto.jpg?updatedAt=1796391047377"
    }
}) 

const userModel = mongoose.model('users', userSchema)

module.exports = userModel