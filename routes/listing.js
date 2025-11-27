const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const {isLoggedIn, isOwner, validateListing} = require("../middleware.js"); //function
const multer = require("multer");
const {storage} = require("../cloudConfig.js");
const upload = multer({storage});
const { searchListings } = require("../controllers/listings");


const listingController = require("../controllers/listings.js");


//Index route
//Create route and add new item
router.route("/")
.get(wrapAsync(listingController.index))
.post(isLoggedIn,upload.single('listing[image]'),validateListing , wrapAsync(listingController.createListing));


//Create Route - new route
router.get("/new", isLoggedIn, listingController.renderNewForm);

//here some error occur that when we create route if find id becz before create we make show route so place create route before show route

//search route
router.get("/search", searchListings);


//Show route
//update route
//Destroy route
router.route("/:id")
.get(wrapAsync(listingController.showListing))
.put(isLoggedIn, isOwner,upload.single('listing[image]'),  validateListing , wrapAsync(listingController.updateListing))
.delete(isLoggedIn,isOwner, wrapAsync(listingController.destroyListing));

//Edit route
router.get("/:id/edit",isLoggedIn,isOwner, wrapAsync(listingController.renderEditForm));




module.exports = router;