import express from 'express';
import cors from 'cors'
import cookieParser from 'cookie-parser';



const app = express()

//cors middleware
app.use(
  cors({
    origin : process.env.CORS_ORIGIN,
    Credential : true
  })
)

//express middleware
app.use(express.json({ limit:"14kb" }))
app.use(express.urlencoded({ extended : true , limit : "14kb" }))
app.use(express.static( "public" ))
app.use(cookieParser())

//import Routes
import healthcheckRouter from './routes/healthcheck.routes.js'


//routes
app.use("/api/v1/healthcheck",healthcheckRouter)

export default app;
