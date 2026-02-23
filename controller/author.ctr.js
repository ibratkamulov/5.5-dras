const AuthorMdel = require("../schema/auhtor.chema")


const getAllAuthors = async (req, res, next) => {
    try {
        const authors = await AuthorMdel.find()
        res.status(200).json(authors)
    } catch (error) {
        res.status(500).json({ msg: error.message })
    }
}

const addAuthor = async (req, res, next) => {
    try {
        const { fulName, dateOfBirth, dateOfDeath, countOfBook,
            countOfAudioBook, period, bio, creativity, region } = req.body
        await AuthorMdel.create({
            fulName, dateOfBirth, dateOfDeath, countOfBook,
            countOfAudioBook, period, bio, creativity, region
        })

        res.status(201).json({ msg: "added new author" })
    } catch (error) {
        res.status(500).json({ msg: error.message })
    }
}


const getOneAuthor = async (req, res, next) => {
    try {
        const { id } = req.params
        const author = await AuthorMdel.findById(id)
        if(!author){
            return res.status(401).json({msg:"author not found"})
        }
        res.status(200).json(author)
    } catch (error) {
        res.status(500).json({ msg: error.message })
    }
}


const updateAuthor = async (req, res, next) => {
    try {
        const { id } = req.params
        const { fulName, dateOfBirth, dateOfDeath, countOfBook,
            countOfAudioBook, period, bio, creativity, region } = req.body
        const author = await AuthorMdel.findById(id)
        if(!author){
            return res.status(401).json({msg:"author not found"})
        }

         await AuthorMdel.findByIdAndUpdate(id, {fulName, dateOfBirth, dateOfDeath, countOfBook,
            countOfAudioBook, period, bio, creativity, region})
        res.status(201).json({msg:"Author updated"})
    } catch (error) {
        res.status(500).json({ msg: error.message })
    }
}


const deleteAuthor = async (req, res, next) => {
    try {
        const { id } = req.params
        const author = await AuthorMdel.findById(id)
        if(!author){
            return res.status(401).json({msg:"author not found"})
        }

         await AuthorMdel.findByIdAndDelete(id)
        res.status(201).json({msg:"Author deleted"})
    } catch (error) {
        res.status(500).json({ msg: error.message })
    }
}



module.exports = {
    getAllAuthors,
    addAuthor,
    getOneAuthor,
    updateAuthor,
    deleteAuthor
}