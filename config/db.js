import mongoose, { Mongoose } from "mongoose";

export const connectDB = async () => {

   try {

    mongoose.connection.on("connected", () => {
      console.log("DB connected successfully");
    });
    await mongoose.connect(`${process.env.MONGODB_URI}/fyp_management_system`);
    
   } catch (error) {
    console.log("DB connection failed",error)
   }
}