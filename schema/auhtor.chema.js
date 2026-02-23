const mongoose = require("mongoose")

const AuthorSchema = new mongoose.Schema({
    fulName:{
        type:String,
        required: true
    },
    dateOfBirth:{
        type:Date,
        required: true
    },
    dateOfDeath:{
        type:Date,
        required: false
    },
    countOfBook:{
        type:Number,
        required: false,
        default: 0
    },
    countOfAudioBook:{
        type:Number,
        required: false,
        default: 0
    },
    period:{
        type:String,
        required: true
    },
    bio:{
        type:String,
        required: true
    },
    creativity:{
        type:String,
        required: true
    },
    region:{
        type:String,
        required: true
    },
},
{
    versionKey:false,
    timestamps:true
})

const AuthorMdel=mongoose.model("Author", AuthorSchema)
module.exports=AuthorMdel