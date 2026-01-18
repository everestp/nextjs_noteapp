

import mongoose from "mongoose"


const MONGODB_URI = process.env.MONGODB_URI
  let isConnected = false;
async function dbConnect() {

    if(isConnected){
        console.log("MongoDB is already connected")
        return
    }
    try {
        const  db = await mongoose.connect(MONGODB_URI)

        isConnected = db.connections[0].readyState === 1
        console.log("Connected to mongodb",db)
    } catch (error) {
        console.log("Failed to connect to mongodv",error)
        throw error
    }
    
}

export default dbConnect
