const mongoose = require("mongoose");

const adminSchema = new mongoose.Schema({
  name: { type: String,  },
  email: { type: String, },
  password : { type: String },
  
});

const AdminModel = mongoose.model("admindata", adminSchema);
module.exports = AdminModel;
  