const userModel = require('../models/user.model')
// const crypto = require('crypto')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

async function registerController(req, res) {
    const { email, password, username, bio, profileImage } = req.body

    // const isUserExistsByEmail = await userModel.findOne({email})

    // if(isUserExistsByEmail){
    //     return res.status(409).json({
    //         message: "User already exist with same email"
    //     })
    // }

    // const isUserExistsByUsername = await userModel.findOne({username})

    // if(isUserExistsByUsername){
    //     return res.status(409).json({
    //         message: "User already exist by username"
    //     })
    // }

    // $or [dolar_or operator hao]
    const isUserAlredyExist = await userModel.findOne({
        $or: [
            { username },
            { email }
            // check krta thai register time pai username, email 2no mein sai ek ka basis par user exist karta hoga  wohin pai return kr denga
        ]
    })

    if (isUserAlredyExist) {
        return res.status(409).json({
            message: "User already exists" + (isUserAlredyExist.email == email ? "Email already exist" : "username already exist")
        })
    }

    // const hash = crypto.createHash('sha256').update(password).digest('hex')
    const hash = await bcrypt.hash(password, 10)  // jo 10 likha hai usko salt boltai hain kitni bar hasing krna hai yaha par baata hai kitni layer rahengi yaha par bata taa hai salt

    const user = await userModel.create({
        username,
        email,
        password: hash,
        bio,
        profileImage
    })

    // jo bhi data innhi 2 condition ko satisfy karega ohh hi data raha ga  token mein
    /*
      -> user ka data hona chahiye
      -> data unique hona chahiye
    */
    const token = jwt.sign(
        {
            id: user._id
        },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    )

    res.cookie('token', token)

    res.status(201).json({
        message: "User register successfully",
        user: {
            email: user.email,
            username: user.username,
            bio: user.bio,
            profileImage: user.profileImage
        }
    })
}

async function loginController(req, res) {
    const { email, password, username } = req.body

    /*
    - mein 2 basis par login kr raha honga
     * username
     * password
      
     * email
     * password
    */

    const user = await userModel.findOne({
        $or: [   // (dolor or operator ) $or inhia ek condition satisfy ho goi uska acc. user mil jata hai
            {
                /*
                * array rahiata hai condition basis par (ek object ka under ek condition batatai ho)
               */
                username: username
            },
            {
                /*
                * condition
               */
                email: email
            }
        ]
    })

    if (!user) {
        return res.status(404).json({
            message: "user not found"
        })
    }

    // const hash = crypto.createHash('sha256').update(password).digest('hex')
    // const isPasswordValid = user.password == hash

    const isPasswordValid = await bcrypt.compare(password, user.password)

    if (!isPasswordValid) {
        return res.status(401).json({
            message: "Password Invalid"
        })
    }

    const token = jwt.sign(
        {
            id: user._id
        },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    )

    res.cookie('token', token)

    res.status(200).json({
        message: "User login successfuly",
        user: {
            username: user.username,
            email: user.email,
            bio: user.bio,
            profileImage: user.profileImage
        }
    })


}

module.exports = {
    registerController,
    loginController
}