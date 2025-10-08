import {v2 as cloudinary} from 'cloudinary'
import fs from 'fs'

//configure clouldinary
cloudinary.config(
  {
    cloud_name: process.env.CLOULDINARY_CLOUD_NAME,
    api_key :process.env.CLOULDINARY_CLOUD_NAME,
    api_secret :process.env.CLOULDINARY_API_SECRET
  }
)

const uploadOnCloudinary = async (localFilePath) => {
  try {

    if(!localFilePath) return null

    const response = await cloudinary.uploader.upload(
      localFilePath , {
        resource_type :"auto"
      }
    )
    console.log("File uploaded on cloudinary. File src :" + response.url)

    //once the file is uploaded , we would like to delete it from our server
    fs.unlinkSync(localFilePath)
    return response
    
  } catch(error){
    fs.unlinkSync(localFilePath)
    return null
  }
}

export {uploadOnCloudinary}
