import jsonServer from 'json-server'

const server = jsonServer.create()
const router = jsonServer.router('./data/questions.json')
const middlewares = jsonServer.defaults()

server.use(middlewares)

// Ajouter header CORS
server.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*')
  next()
})

server.use(router)

server.listen(9000, () => {
  console.log('JSON Server is running on port 9000')
})
