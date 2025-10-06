import mongoose from 'mongoose';
import DATABASE_NAME from '../constants.js'

const db_connect = async ()=>{

  try {
    const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URL}/${DATABASE_NAME}`)
    console.log(`MongoDB connected Successfully ! DB Host : ${connectionInstance.connection.host}`)
  } catch (err) {
    console.log("mongoDB Error",err);
  }

}

export default db_connect
