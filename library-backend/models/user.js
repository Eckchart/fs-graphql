const mongoose = require('mongoose')

const schema = new mongoose.Schema({
  username: {
    required: true,
    type: String,
    minLength: 4
  },
  favoriteGenre: {
    required: true,
    type: String,
    minLength: 3
  }
})

module.exports = mongoose.model('User', schema)
