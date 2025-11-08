const { Router } = require("express");
const ProductModel = require("../Models/ProductModel");

const corsRoute = Router()

corsRoute.get('/allProducts',async(req,res)=>{
    let products = await ProductModel.find()
    res.json(products)
})

module.exports = corsRoute