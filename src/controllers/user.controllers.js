import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js" 
import { User } from "../models/user.models.js";
import { uploadOnCloudinary, deleteOnCloudinary } from "../utils/cloudinary.js"
import { ApiResponse } from "../utils/ApiResponse.js"


const registerUser = asyncHandler(async (req , res) => {
    const {fullname , email , username , password} = req.body

//validation
if(
  [fullname,username,email,password].some((field) => field?.trim() === "")
){
  throw new ApiError(400, "All fields are required")
}

const existedUser = await User.findOne({
  $or : [{username} , {email}]
})


if (existedUser){
  throw new ApiError(400,"User with email or username already exists")
}

const avatarLocalPath = req.files?.avatar?.[0]?.path
const coverImageLocalPath = req.files?.coverImage?.[0]?.path

if (!avatarLocalPath){
  throw new ApiError(400, "Avatar file is missing")
}

// upload on clouldinary
let avatar;
try {
  avatar = await uploadOnCloudinary(avatarLocalPath)
} catch (error) {
  console.log("Error to upload avatar")
  throw new ApiError(500,"Failed to upload avatar")
}

let coverImage;
try {
  coverImage = await uploadOnCloudinary(coverImageLocalPath)
} catch (error) {
  console.log("Error to upload coverImage")
  throw new ApiError(500,"Failed to upload coverImage")
}

try {
  const user = await User.create({
    fullname,
    avatar: avatar?.url,
    coverImage: coverImage?.url,
    email,
    password,
    username: username.toLowerCase()
  })
   
  const createdUser = await User.findById(user._id).select("-password -refreshToken")
  
  if (!createdUser){
    throw new ApiError(500,"Something went wrong while registering a user")
  }
} catch (error) {
  console.log("User Registration failed");
  if(avatar) deleteOnCloudinary(avatar.public_id)
  if(coverImage) deleteOnCloudinary(coverImage.public_id)
}

return res
  .status(201)
  .json(new ApiResponse(200, createdUser, "User registered successfully"))

})
export { registerUser }
