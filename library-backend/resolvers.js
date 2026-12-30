const { GraphQLError } = require('graphql')
const Book = require('./models/book')
const Author = require('./models/author')
const User = require('./models/user')
const jwt = require('jsonwebtoken')

const resolvers = {
  Author: {
    bookCount: async (parent) => Book.countDocuments({ author: parent._id })
  },
  
  Query: {
    bookCount: async () => Book.collection.countDocuments(),

    authorCount: async () => Author.collection.countDocuments(),

    allBooks: async (root, args) => {
      if (!(args.author || args.genre)) {
        return Book.find({}).populate('author')
      }
      if (args.author && args.genre) {
        const author = await Author.findOne({ name: args.author })
        if (!author) {
          return []
        }
        return Book.find({ author: author._id, genres: args.genre }).populate('author')
      }
      if (args.author) {
        const author = await Author.findOne({ name: args.author })
        if (!author) {
          return []
        }
        return Book.find({ author: author._id }).populate('author')
      }
      // args.genre is the only defined field of `args` by this point.
      return Book.find({ genres: args.genre }).populate('author')
    },

    allAuthors: async () => Author.find({}),

    me: (root, args, context) => context.currentUser
  },

  Mutation: {
    addBook: async (root, args, context) => {
      if (!context.currentUser) {
        throw new GraphQLError("Not authenticated", {
          extensions: {
            code: "NOT_AUTHENTICATED"
          }
        })
      }
      
      let author = await Author.findOne({ name: args.author });
      if (!author) {
        // add author
        author = new Author({ name: args.author });
        try {
          await author.save();
        } catch (error) {
          throw new GraphQLError(`Saving author failed: ${error.message}`, {
            extensions: {
              code: "BAD_USER_INPUT",
              invalidArgs: args.author,
              error,
            },
          });
        }
      }

      const newBook = new Book({ ...args, author });
      try {
        await newBook.save();
      } catch (error) {
        throw new GraphQLError(`Saving book failed: ${error.message}`, {
          extensions: {
            code: "BAD_USER_INPUT",
            invalidArgs: args,
            error,
          },
        });
      }
      return newBook;
    },

    editAuthor: async (root, args, context) => {
      if (!context.currentUser) {
        throw new GraphQLError("Not authenticated", {
          extensions: {
            code: "NOT_AUTHENTICATED"
          }
        })
      }

      const author = await Author.findOne({ name: args.name });
      if (!author) {
        return null;
      }

      author.born = args.setBornTo;
      try {
        await author.save();
      } catch (error) {
        throw new GraphQLError(`Saving author failed: ${error.message}`, {
          extensions: {
            code: "BAD_USER_INPUT",
            invalidArgs: args.setBornTo,
            error,
          },
        });
      }
      return author;
    },

    createUser: async (root, args) => {
      const user = new User(args)
      try {
        await user.save()
      } catch (error) {
        throw new GraphQLError(`Error when creating user: ${error.message}`, {
          extensions: {
            code: "BAD_USER_INPUT",
            invalidArgs: args,
            error
          }
        })
      }
      return user
    },

    login: async (root, args) => {
      const user = await User.findOne({ username: args.username })
      if (!(user && args.password === "secret")) {
        // this is the message the tests require!
        throw new GraphQLError("login failed", {
          extensions: {
            code: "BAD_USER_INPUT"
          }
        })
      }

      // need to pass a simple (plain) javascript object to `jwt.sign()`.
      const userForToken = {
        username: user.username,
        favoriteGenre: user.favoriteGenre,
        id: user._id
      }
      const token = jwt.sign(userForToken, process.env.JWT_SECRET)
      return { value: token }
    },

    _resetDatabase: async () => {
      if (process.env.NODE_ENV !== 'test') {
        throw new GraphQLError('_resetDatabase is only available in test mode')
      }
      await Author.deleteMany({})
      await Book.deleteMany({})
      await User.deleteMany({})
      return true
    },
  }
}

module.exports = resolvers
