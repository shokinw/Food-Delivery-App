import  express from "express";
import cors from "cors";
import { connetDB } from "./config/db.js";
import foodRouter from "./routes/foodRoute.js";
import userRouter from "./routes/userRoute.js";
import 'dotenv/config'




// app config
const app= express()
const port= 4000;

//middleware
app.use(express.json())
app.use(cors())

//db connection
connetDB();

//api routes
app.use("/api/food",foodRouter)
app.use("/images",express.static("uploads"))
app.use("/api/user",userRouter)


app.get("/", (req, res) => {
  res.send("Hello World!");
})

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
})

//mongodb+srv://samridhixxx221:1MIbltgmFbpPdAzQ@cluster0.hv6l4mp.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0