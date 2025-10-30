// Create a new router
const express = require("express");
const router = express.Router();
var shopData = {shopName: "Hot Pot", 
                productCategories:["Beer", "Wine", "Soft Drinks", "Hot Drinks"]}
const shops = [
  {
    name: "Kingston Branch",
    manager: "Hakan Coskun",
    address: "123 Victoria Road, Kingston Upon Thmaes"
  },
  {
    name: "Westminister Branch",
    manager: "JOhn Smith",
    address: "45 Chocolate Cake, London"
  },
  {
    name: "Lewisham Branch",
    manager: "Œfbu gfuyi",
    address: "789 Center Road, Lewisham"
  }
];


router.use(express.static('public'));
// Handle the main routes
router.get("/", (req, res) => {
    res.render("index.ejs", shopData)
}); 

router.get("/about", (req, res) => {
    res.render("about.ejs", { shopName: shopData.shopName, shopData, shops });

});
router.get("/search", (req, res) => {
    res.render("search.ejs",shopData)
});
router.get("/search_result", (req, res) => {
    res.send("You searched for " + req.query.Name + " in " + req.query.Category);
});

router.get('/',function(req,res){
    res.render('index.ejs', shopData)
 });
 router.get('/search_result', function (req, res) {
    // TODO: search in the database
    res.send(req.query);
 });
 router.get("/register", (req,res) => {
    res.render("register.ejs",  shopData); 
}); 
 
router.post("/registered", (req,res) => { 
  res.send(' Hello '+ req.body.first + ' '+ req.body.last +' you are now registered!'+ 'We will send you an email to you at '+ req.body.Email);    
});
router.get("/survey", (req, res) => {
  res.render("survey.ejs", shopData); // sends shopName + productCategories
});

// when the user submits the form
router.post("/survey", (req, res) => {
  const formData = req.body;
  res.render("surveyResults.ejs", { ...shopData, formData });
});

// TODO

// Export the router object so index.js can access it
module.exports = router;
