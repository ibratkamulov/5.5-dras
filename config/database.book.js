const mongoose = require("mongoose")

const connectedbookDB = async ()=>{
    try {
        await mongoose.connect("mongodb://localhost:27017/BOOK", {
            useNewUrlParser: true,
            useUnifiedTopology: true
        }).then(()=> console.log("Connected to Book MongoDB"))
        .catch((err) => console.log(err.message))
    } catch (error) {
        throw new Error(error.message)
    }
}

module.exports=connectedbookDB