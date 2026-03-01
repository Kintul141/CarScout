const cloudinary = require('cloudinary').v2;

const uploadToCloud=async(path)=>{
    cloudinary.config({
        cloud_name: "dvtcedvru",
        api_key: "385485651185323",
        api_secret:"DkoKBnyq5KJGvWMHXpsD7_9qxzo"
    })

    return await cloudinary.uploader.upload(path)
}

module.exports={uploadToCloud};