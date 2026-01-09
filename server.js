const express=require("express");
const cors=require("cors");
const dotenv = require("dotenv");
const connectDB=require("./config/db");
const userRoutes=require("./routes/user.routes");


const app=express();

dotenv.config();
app.use(express.json());

app.use("/api/users",userRoutes);
app.use(cors({
    origin:"http://localhost:5174"
}));

const PORT =process.env.PORT;
connectDB();

//CREATING server
app.listen(PORT,()=>{
    console.log(`Server is up and running on port ${PORT}`);
    
});