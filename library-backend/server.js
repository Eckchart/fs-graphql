const { ApolloServer } = require("@apollo/server");
const { startStandaloneServer } = require("@apollo/server/standalone");
const typeDefs = require('./schema')
const resolvers = require('./resolvers')
const jwt = require('jsonwebtoken')
const User = require('./models/user')

const getTokenFromAuthHeader = async (authHeader) => {
  if (!authHeader?.startsWith("Bearer ")) {
    return null
  }

  const decodedToken = jwt.verify(authHeader.substring(7), process.env.JWT_SECRET)
  return User.findById(decodedToken.id)
}

const startServer = (port) => {
  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  startStandaloneServer(server, {
    listen: { port },
    context: async ({ req }) => {
      const authHeader = req.headers.authorization
      const currentUser = await getTokenFromAuthHeader(authHeader)
      return { currentUser }
    }
  }).then(({ url }) => {
    console.log(`Server ready at ${url}`);
  });
};

module.exports = startServer;
