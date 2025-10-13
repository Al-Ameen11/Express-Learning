/*
  id string pk
  username string
  email string
  fullName string 
  avatar string
  coverImage string
  watchHistory ObjectId[] videos
  password string
  refreshToken string
  createdAt Date
  updatedAt Date
*/

import jwt from "jsonwebtoken";
import mongoose , { Schema } from "mongoose";
import bcrypt from "bcrypt"


const userSchema = new Schema(
  {
    username : {
      type : String,
      required : true,
      unique: true,
      lowercase : true,
      trim : true,
      index : true
    },
    email : {
      type : String,
      required : true,
      unique: true,
      trim : true,
      lowercase : true,
    },
    fullname : {
      type : String,
      required :true,
      trim : true,
      index : true,
    },
    avatar : {
      type : String, //cloudinary url
       required : true,
    },
    coverImage :{
      type : String, //cloudinary url
    },
    watchHistory : {
      type : Schema.Types.ObjectId,
      ref : "Video"
    },
    password : {
      type : String,
      required : [true,"password is required"]
    },
    refreshToken : {
      type : String,
    }
  },
  {
    timestamps: true
  }
)

//pre is mongoose hook to pre work middleware

userSchema.pre("save" , async function(next){

  if(!this.isModified("password")) return next()

  this.password = bcrypt.hash(this.password,10)
    next()
})


// check the normal and encrypted pass
userSchema.methods.isPasswordCorrect = async function(password){

  return await bcrypt.compare(password, this.password)
}

//generate access token for user
userSchema.methods.genetateAcessToken = function(){
  // short lived access token
  jwt.sign({
    _id : this._id,
    email: this.email,
    username: this.username,
    fullname: this.fullname,
  },
  process.env.ACCESS_TOKEN_SECRET,
  { expiresIn: process.env.ACCESS_TOKEN_EXPIRY}
)
}

export const User = mongoose.model("User",userSchema)
