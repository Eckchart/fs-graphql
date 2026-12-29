const mongoose = require('mongoose')

const schema = new mongoose.Schema({
  title: {
    required: true,
    type: String,
    unique: true,
    minlength: 5,
  },
  published: {
    type: Number,
  },
  author: {
    required: true,
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Author',
  },
  genres: [{ type: String }],
})

module.exports = mongoose.model('Book', schema)
