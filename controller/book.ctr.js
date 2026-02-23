const BookMdel = require("../schema/book.schema")


const getAllBooks = async (req, res, next) => {
    try {
        const books = await BookMdel.find()
        res.status(200).json(books)
    } catch (error) {
        res.status(500).json({ msg: error.message })
    }
}

const addBook = async (req, res, next) => {
    try {
        const { title, author, genre, rating,
            pageCount, publishYear, language, description, commentary } = req.body

            const existingBook = await BookMdel.findOne({title, author})
            if(existingBook){
                return res.status(400).json({msg:"bu kitob allaqachon mavjud"})
            }
        await BookMdel.create({
            title, author, genre, rating,
            pageCount, publishYear, language, description, commentary
        })
        res.status(201).json({ msg: "added new book" })
    } catch (error) {
        res.status(500).json({ msg: error.message })
    }
}


const getOneBook = async (req, res, next) => {
    try {
        const { id } = req.params
        const book = await BookMdel.findById(id)
        if(!book){
            return res.status(401).json({msg:"book not found"})
        }
        res.status(200).json(book)
    } catch (error) {
        res.status(500).json({ msg: error.message })
    }
}


const updateBook = async (req, res, next) => {
    try {
        const { id } = req.params
        const { title, author, genre, rating,
            pageCount, publishYear, language, description, commentary } = req.body
        const book = await BookMdel.findById(id)
        if(!book){
            return res.status(401).json({msg:"book not found"})
        }

         await BookMdel.findByIdAndUpdate(id, {title, author, genre, rating,
            pageCount, publishYear, language, description, commentary})
        res.status(201).json({msg:"book updated"})
    } catch (error) {
        res.status(500).json({ msg: error.message })
    }
}


const deleteBook = async (req, res, next) => {
    try {
        const { id } = req.params
        const book = await BookMdel.findById(id)
        if(!book){
            return res.status(401).json({msg:"book not found"})
        }

         await BookMdel.findByIdAndDelete(id)
        res.status(201).json({msg:"book deleted"})
    } catch (error) {
        res.status(500).json({ msg: error.message })
    }
}



module.exports = {
    getAllBooks,
    addBook,
    getOneBook,
    updateBook,
    deleteBook
}