const mongoose=require("mongoose");

//creating connection
const connectDB = async()=>{
    try{
        const connect=await mongoose.connect(process.env.MONGO_URI);
        console.log("Database connected:",connect.connection.host);
        }
        catch(error){
            console.error("Failed to connect to database",error);
            process.exit(1);
            
        }
};

module.exports=connectDB;
