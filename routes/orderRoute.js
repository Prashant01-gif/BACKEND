const express = require("express");
const Order = require("../Model/orderModel")
const route = express.Router();
const { jwtAuthMiddleWare, generateJwtToken } = require("../jwt");
const User = require("../Model/userModel")

route.get("/", async (req, res) => {
    try {
        const order = await Order.find();
        res.status(200).json({message: "Order route is created successfully", data: order})
    } catch (error) {
        res.status(500).json({ message: "Internal server error" })
    }
})

route.post("/",jwtAuthMiddleWare, async (req, res) => {
    try {
      const userId = req.user.id;
      const user = await User.findById(userId);
        const data = req.body;
        data.contactNumber = user.contactNumber;
        data.cName = user.userName;
        data.street = user.street;
        data.city = user.city;
        data.deliveryDescription = user.deliveryDescription;
        const order = new Order(data);
        const response = await order.save();
        res.status(200).json({ message: "{product data saved successfully}", response: response })
    } catch (error) {
        res.status(500).json({ message: "Internal server error" })
    }
})
  
route.patch("/", async(req,res)=>{
  try {
    const {id, ...updatedData} = req.body;
  const order =  await Order.findByIdAndUpdate(id,updatedData, {
        new: true, 
    })
      res.status(200).json({
        message: "Data updated succesfully",
        data : order
    })
  } catch (error) {
  res.status(401).json({
    message: "Server error",
  })
  }
})

route.delete("/", async(req,res)=>{
  try {
    const {id } = req.body;
    await Order.findByIdAndDelete(id,
       
    )
      res.status(200).json({
        message: "Data deleted succesfully",
    })
  } catch (error) {
  res.status(401).json({
    message: "Server error",
  })
  }
})
module.exports = route;