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

import mongoose , { Schema } from "mongoose";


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

userSchema.pre("save" , async function(next){

  if(!this.modified("password")) return next()

  this.password = bcrypt.hash(this.password)
    next()
})

userSchema.methods.isPasswordCorrect = async function(password){
  await bcrypt.compare(password, this.password)
}


export const User = mongoose.model("User",userSchema)
