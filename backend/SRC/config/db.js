import mongoose from "mongoose"

export const connectDB = async () => {
    try {
        await mongoose.connect("mongodb+srv://akaz9579_db_user:KpLZicCWlUlSkmQe@cluster0.moigww4.mongodb.net/?appName=Cluster0")
        console.log("MongoDB Connected Sucessfully ")

    }catch (error){
        console.error("error connecting to MongoDB", error)
        process.exit(1) 
    }
    
}