const mongoose = require("mongoose")

const BookSchema = new mongoose.Schema({
    title:{
        type:String,
        required: true
    },
    author:{
        type:String,
        required: true
    },
    genre:{
        type:String,
        required: true
    },
    rating:{
        type:Number,
        required: false,
        default: 0
    },
    pageCount:{
        type:Number,
        required: true
    },
    publishYear:{
        type:Date,
        required: true
    },
    language:{
        type:String,
        required: true
    },
    description:{
        type:String,
        required: true
    },
    commentary:{
        type:String,
        required: false,
        default: 0
    }
},
{
    versionKey:false,
    timestamps:true
})

const BookMdel=mongoose.model("Book", BookSchema)
module.exports=BookMdel