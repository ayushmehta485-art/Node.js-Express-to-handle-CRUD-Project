const express = require('express'); 
const { Router } = require("express");
const AdminPanelRoute = Router()
const AdminModel = require("../Models/AdminModel");
const ProductModel = require("../Models/ProductModel");
const multer = require("multer");

AdminPanelRoute.get('/ProductsTable', async (req, res) => {
  let data = await ProductModel.find();
  res.render('ProductsTable', {data}); 
});

const path = require('path');
AdminPanelRoute.use(express.static(path.join(__dirname, 'public')));

AdminPanelRoute.get('/deleteProduct/:id', async (req,res)=>{
     let userId = req.params.id
    await  ProductModel.findByIdAndDelete(userId)
 res.redirect("/admin/ProductsTable")
})



AdminPanelRoute.get('/',async(req,res)=>{
     let admin = await AdminModel.findById(req.session.adminId)
     res.render('home' ,{admin})
})
AdminPanelRoute.get('/blank',(req,res)=>{
     res.render('blank')
})
AdminPanelRoute.get('/ProductsTable',(req,res)=>{
     res.render('ProductsTable')
})
AdminPanelRoute.get('/addproductform',(req,res)=>{
     res.render('addproductform')
})
AdminPanelRoute.get('/chart',(req,res)=>{
     res.render('chart')
})

AdminPanelRoute.get('/form',(req,res)=>{
     res.render('form')
})

AdminPanelRoute.get('/tab',(req,res)=>{
     res.render('tab')
})
AdminPanelRoute.get('/ui',(req,res)=>{
     res.render('ui')
})
AdminPanelRoute.get('/table',(req,res)=>{
     res.render('table')
})


AdminPanelRoute.get('/updateproductform/:id',async(req,res)=>{
  let product = await ProductModel.findById(req.params.id)
     res.render('updateproductform' ,{product})
})



AdminPanelRoute.get('/adminupdateform',async (req, res) => {
          let admin = await AdminModel.findById(req.session.adminId)
  res.render('updateform' ,{admin});
});
AdminPanelRoute.post("/updateAdmin",async(req,res)=>{
let admin =await AdminModel.findOneAndUpdate({_id:req.session.adminId},req.body)
res.redirect("/admin")
})

// ADD PRODUCT WITH IMAGE  START 

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "public/productsImages/");
  },
  filename: function (req, file, cb) {
    cb(null, file.fieldname + "-" + Date.now() + ".jpg");
  },
});

// Define maximum upload file size (10 MB)
const maxSize = 10 * 1000 * 1000;

// Configure Multer
const upload = multer({
  storage: storage,
  limits: { fileSize: maxSize },
  fileFilter: function (req, file, cb) {
    const filetypes = /jpeg|jpg|png/;
    const mimetype = filetypes.test(file.mimetype);
    const extname = filetypes.test(
      path.extname(file.originalname).toLowerCase()
    );

    if (mimetype && extname) {
      return cb(null, true);
    }

    cb(
      "Error: File upload only supports the following filetypes - " + filetypes
    );
  },
}).single("productImage");




AdminPanelRoute.post('/addproduct',(req,res)=>{
   upload(req,res, (err)=>{
   if(err){
       console.log(err);
   }else{
       let product = new ProductModel({...req.body,productImage :req.file.filename})
       product.save()
       res.redirect("/admin")

   }
   })
})
// ADD PRODUCT WITH IMAGE  END 



module.exports =AdminPanelRoute