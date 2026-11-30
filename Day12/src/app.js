const express = require('express')
const authRouter = require('./routes/auth.routes')
const cookieParser = require('cookie-parser')

const app = express()

app.use(express.json())
app.use(cookieParser()) // abhi hamara server cookie mein data rakhe sakta hai paodhe(read kar) sakta hai

//yaha string ka under prefix dena padta hai (prefix  /api/auth)
app.use("/api/auth",authRouter)
// iska matlab authRouter ka sath jitni bhi api create kiya tha inhe API ko heat karna chaheta ho unka aaga lagana padega  /api/auth

module.exports = app