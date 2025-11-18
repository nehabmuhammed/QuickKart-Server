const jsonserver = require('json-server')

const server = jsonserver.create()

const middleWares = jsonserver.defaults()

const route = jsonserver.router('db.json')

server.use(middleWares)
server.use(route)

const PORT = process.env.PORT || 3000

server.listen(PORT,() => {
    console.log("Server Running Successfull")
})