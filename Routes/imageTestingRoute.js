const path = require("path");
const express = require('express'); 
const multer = require("multer");
const { Router } = require("express");
const { log } = require("console");

const ImageTestRoute = Router()
ImageTestRoute.use(express.static(path.join(__dirname, 'public')));
// Multer disk storage setup

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "public/filePath/");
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
}).single("myimg");





ImageTestRoute.get("/imgTest", function (req, res) {
  res.render("ImageTesting");
});





// ImageTestRoute.post("/imgTest", function (req, res) {
//     upload(req, res, function (err) {
//         if (err) {
//           // Handle errors during file upload
//           res.send(err);
//           console.log(err);
//         } else {
//           // Success message after a successful upload
//           res.send(req.file.filename + "Success, Image uploaded!");
//           let obj = new ImageTestingModel({filePath:req.file.filename})
//           obj.save()
//         }
//       });
// });

ImageTestRoute.post("/imgTest", function (req, res) {
upload(req,res, (err)=>{
if(err){
    console.log(err);
}else{
    console.log(req.file.filename);
    res.send(`uploaded ${req.file.filename}`)
    
}
})

});


module.exports = ImageTestRoute