const express = require("express")
const cors = require("cors")
const connectedDB = require("./config/database.author")
const authorRouter = require("./router/author.routes")
const connectedbookDB = require("./config/database.book")
const BookRouter = require("./router/book.routes")
require("dotenv").config({path: ".env"})


const app=express()
app.use(cors({credentials:true}))
app.use(express.json())
const PORT = process.env.PORT || 4000

///////////////AUTHOR//
 connectedDB()
//author router
app.use(authorRouter)


///////BOOK/////
connectedbookDB()
//router book
app.use(BookRouter)

app.listen(PORT, ()=>{
    console.log("Server Ishladi: "+PORT);
})