import app  from './app.js'
import db_connect from './db/index.js'
import dotenv from 'dotenv'

dotenv.config({
  path:"./.env"
})

const PORT = process.env.PORT || 8001

//Database  connection 

db_connect()
.then(()=>{
  app.listen(PORT,()=>{
  console.log(`the server is listening on ${PORT}`)
  })})
.catch((err)=>{
  console.log('MongoDB Error',err)
  process.exit(1)
})

