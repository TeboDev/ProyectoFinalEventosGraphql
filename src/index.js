//packages
const { ApolloServer } = require('apollo-server')
const { fileLoader, mergeTypes } = require('merge-graphql-schemas')

//Inicialitation
const typeDefs = mergeTypes(fileLoader('./type-system/schema.graphql'), { all: true })
const resolvers = require('../resolvers/eventos-resolver')

//configuration

const server = new ApolloServer({
    typeDefs,
    resolvers
})

server.listen(process.env.PORT || 4000).then(({ url }) => {
    console.log(`Run server in the URL: ${url}`)
})

