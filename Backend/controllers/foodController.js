import foodModel from "../models/foodModel.js";
import fs from 'fs';

//add food items

 const addFood = async (req, res) => {


  let image_filename=`${req.file.filename}`;

  const food=new foodModel({
    name: req.body.name,
    description: req.body.description,
    price: req.body.price,
    category: req.body.category,
    image: image_filename,
  })

  try{
    await food.save();
    res.json({success:true, message:"Food item added successfully", food});

  }catch(error){
    console.log(error)
    res.json({success:false, message:"Error in adding food item", error});
  }

}

//all food list
const listFood= async (req, res) => {
  try{
    const foods = await foodModel.find({});
    res.json({success: true, data:foods});
  }catch(error){
    console.log(error);
    res.json({success: false, message: "Error in fetching food items", error});
  }
  
}
// remove food item
const removeFood = async (req, res) => {
  try{
    const food = await foodModel.findById(req.body.id);
    fs.unlink(`uploads/${food.image}`, async (err) => {
      if (err) {
        console.log(err);
        return res.json({success: false, message: "Error in deleting image"});
      }
      await foodModel.findByIdAndDelete(req.body.id);
      res.json({success: true, message: "Food item removed successfully",food});
    });
  } catch (error){
    console.log(error);
    res.json({success: false, message: "Error in removing food item", error} );

  }
}



export {addFood, listFood, removeFood};

