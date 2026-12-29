const mongoose = require('mongoose')

const schema = new mongoose.Schema({
  name: {
    required: true,
    type: String,
    unique: true,
    minlength: 4,
  },
  born: {
    type: Number,
  },
})

module.exports = mongoose.model('Author', schema)
