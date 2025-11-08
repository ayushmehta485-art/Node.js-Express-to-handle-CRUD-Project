const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  title: { type: String,  },
  description: { type: String, },
  price : { type: Number },
  brand : { type: String },
  productImage : { type: String }
  
});

const ProductModel = mongoose.model("products", productSchema);
module.exports = ProductModel;
  