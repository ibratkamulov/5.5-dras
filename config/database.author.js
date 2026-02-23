const mongoose = require("mongoose")

const connectedDB = async ()=>{
    try {
        await mongoose.connect("mongodb://localhost:27017/LABRARY", {
            useNewUrlParser: true,
            useUnifiedTopology: true
        }).then(()=> console.log("Connected to MongoDB"))
        .catch((err) => console.log(err.message))
    } catch (error) {
        throw new Error(error.message)
    }
}

module.exports=connectedDB