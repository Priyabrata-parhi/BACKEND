// ish file ka under app jo register api hai ish file ka under create karoga  iidhar pa create krna ka baad app.js file mein use kar loga

// jitni bhi authentication api rahengi inhi sabhi ka code  ish paricular file mein rahega


const express = require('express')
const userModel = require('../models/user.model')

const jwt = require('jsonwebtoken')

const authRouter =  express.Router()
// authRouter help sai hee aap kish aur file mein auther then app.js matlab app.js ka alabaa agar kish aur file mein api create krna hai to uska liye Router ka use krna padta hai 

// ye hogoi hamri ek api jiski method hai POST api ka name hai /register
// hama mein li 2 kaam krna hai (i)user ka data DB mein save krna hai aur       (ii) [Token create user ka liye, user data ka sath] signature with jwt_secret

/*
  -  /api/auth/register
*/

authRouter.post('/register', async (req,res) => { 
    const { name, email, password } = req.body

    const isUserAlreadyExists = await userModel.findOne({email})

    if(isUserAlreadyExists){
        return res.status(400).json({
            message: "User already exists with this email address"
        })
    }

    const user = await userModel.create({
        name, email, password
    })
// (ii) [Token create user ka liye, user data ka sath]
// jo Jwt.sign method hota hai jab token create hota hai ushi time par server token par signature ka sath create kr ta hai

    const token = jwt.sign(
        {
            id: user._id,
            email: user.email
        },
        process.env.JWT_SECRET
    )
// user ki data jwt_secret ka sath ek token create krenga uska baad rseponce mein send kr denga
// token create krna ka liye user data Jwt_secret pehela user data obj ka format mein jayega and obj format mein user data jata hai generally id data hain jo user create hua uski ID daita tai hain then jwt_secret detai hoo

// token ek string hoti hai  token ka under user ka data raheta hai kaise check karoga ek web site hai  [ jwt decode]


// 1st step user register krega register time pai kuch data bhejega ush data ka sath server rakega DB mein ek token create karega  token create karneka baad apaka user ko daidega

// authentication mein ek simple sa rule hota hai jab user ek baar register kr diya agar uska pass token hai  to iska baad jitni bhi req jayega user sai hamarai server pai wahh par har ek req ka under token present hona jaruri hota hai ishmein kam mein ati hai storages


// Browser mein bahaot sari storage hoti hain (i)Local storage : [uska under kuch bhi rakhe sakte ho] (ii)Session storage: [jab tak aapka tab rahega taab tak storage ka use kar sakta ho] (iii)IndexDB : [kind of database ka jaise kam kar ta hai]  (iv)Cache storage : [images, video, font ka use hota hai]  (V) storage buckets: [badi file ko store karna ka liye]

// cookies storage client par raheti hai aur cookies storage ka access apka server ka pass raheta hai kaise server cookies storage ka under kohi bhi data likhe sakta hai cookies storage storage ka under koi bhi data hai usa padhi sakata hai
   

    res.cookie("jwt_Token",token)
     // server token create krna ka baad ush token ko set kar dega client ki cookie storage mein

    // cookies ka under Token ko rakha kyu jata hain iska jaurat kyu paad ti hai cookies storage ka under hamara token raheta hai iska baad client kuch bhi req karega server pai toh server sidha cookies storage mein sai token nikal ta hai aur padhe laeta hai
    
    // token har baar create nahi hota token 2 condition mein create hota hai jab user register karega yaa user login karta hai iska alaba token nahi create hota 



    res.status(201).json({
        message: "user register",
        user,
        token
    })
})


module.exports = authRouter