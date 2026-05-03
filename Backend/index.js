import express from "express";
import mongoose from "mongoose";
import Authcontroller from "./controllers/Authcontroller.js";
import dotenv from "dotenv";
dotenv.config();
const app = express();
app.use(express.json());
app.use(express.urlencoded({extended:true}));
const PORT =process.env.PORT || 3000;
mongoose.connect(process.env.MONGODB_URI)
.then(()=>{
    console.log("connected to moongo")

}).catch((err)=>{
    console.log("error");

})
app.use("/api/auth", Authcontroller);
app.get("/", (req, res) => {
    res.send("hii");

});
app.listen(process.env.PORT,()=>{
    console.log(`server is running on http://localhost:${PORT}`);

})