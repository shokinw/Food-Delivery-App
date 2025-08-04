import mongoose from "mongoose";

export const connetDB = async() => {
  await mongoose.connect('mongodb+srv://samridhixxx221:1MIbltgmFbpPdAzQ@cluster0.hv6l4mp.mongodb.net/Food_Delivery').then(()=>console.log("DB Connected"));

}

