const mongoose = require("mongoose");

const ordersSchema = new mongoose.Schema({
    totalAmount : {
        type: Number,
 },
 contactNumber: {
    type: String,
 },
items: {
    type: [
      {
        itemName: {
          type: String,
        },
        quantity: {
          type: String,
        },
      },
    ],
  },
 cName:{
    type: String,
},
city:{
    type:String,

},
street:{
    type:String,
},
deliveryDescription:{
    type:String,
},

});

const Order = mongoose.model("order", ordersSchema);
module.exports = Order;