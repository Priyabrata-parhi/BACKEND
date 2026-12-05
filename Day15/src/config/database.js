const mongoose = require('mongoose')

async function connectToDB(){
    await mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("DB is connected")
    })
}

module.exports = connectToDB