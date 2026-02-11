const { ApolloServer } = require('apollo-server');
const fs = require('fs');
const path = require('path');

// Read schema file
// Read schema file
const typeDefs = fs.readFileSync(path.join(__dirname, 'type-system/schema.graphql'), 'utf8');

// Import resolvers
const resolvers = require('./resolvers/eventos-resolver');

// Create server
const server = new ApolloServer({
    typeDefs,
    resolvers,
    introspection: true,
    playground: true
});

// Start server
server.listen().then(({ url }) => {
    console.log(`🚀  Server ready at ${url}`);
});
