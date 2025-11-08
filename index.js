const express = require('express');
const mongoose = require('mongoose'); 
const session = require('express-session');
const AdminPanelRoute = require('./Routes/AdminPanel');
const AdminModel = require('./Models/AdminModel');
const ImageTestRoute = require('./Routes/imageTestingRoute');
const corsRoute = require('./Routes/CorsRoute');
const cors = require('cors');
const app = express();

mongoose.connect("mongodb://localhost:27017/eshopdatabase")
  .then(() => console.log("Connected Successfully"))
  .catch(err => console.log("Error in Connection"));


  app.use(cors({
  origin: 'http://localhost:3000', // React dev server
  credentials: true // if you're using cookies or sessions
}));


app.set('view engine', 'ejs');
app.set('views', './views');

app.use(express.static('public'));
app.use(express.urlencoded({ extended: false }));

app.use(session({ secret: 'keyboard cat', cookie: { maxAge: 60000 } }));



const sessionChecker = (req, res, next) => {
  if (req.session.adminId) {
    next();
  } else {
    res.redirect("/adminLogin");
  }
};

app.use('/admin', sessionChecker, AdminPanelRoute);

app.get("/adminLogin", (req, res) => {
  if (req.session.adminId) {
    res.redirect("/admin");
  } else {
    res.render("login");
  }
});


app.post("/adminLogin", async (req, res) => {
  let admin = await AdminModel.findOne(req.body);
  if (admin) {
    req.session.adminId = admin._id;
    req.session.adminname = admin.name;
    res.redirect("/admin");
  } else {
    res.redirect("/adminLogin?msg=notfound");
  }
});

app.get("/adminRegister", (req, res) => {
  res.render("register");
});

app.post("/adminRegister", (req, res) => {
  let obj = new AdminModel(req.body);
  obj.save();
  res.redirect("/adminLogin");
});

app.get("/adminLogout", (req, res) => {
  req.session.destroy();
  res.redirect("/adminLogin");
});

app.use("",ImageTestRoute)
app.use('',corsRoute)


app.get("/", (req, res) => {
  res.redirect("/adminLogin");
});



app.listen(9000, () => {
  console.log('Server is running on http://localhost:9000');
});
