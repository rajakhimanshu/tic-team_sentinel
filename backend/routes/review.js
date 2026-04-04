const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js")
const ExpressError = require("../utils/ExpressError.js");
const Review = require("../models/review.js");
const {listingSchema , reviewSchema} = require("../schema.js");
const Listing = require("../models/listings.js");
const {isLoggedin} = require("../middleware.js");
const {isReviewAuthor} = require("../middleware.js");
const controllerReview = require("../controller/review.js");

const validateReview = (req,res,next) => {
   let {error} = reviewSchema.validate(req.body);
   if(error ) {
    console.log(error);
    throw new ExpressError(400 , error.message);
   }else{
    next();
   }
}


router.post("/:id/reviews" , isLoggedin , validateReview , wrapAsync(controllerReview.createReview));

//delete review 
router.delete("/:id/reviews/:reviewId", isLoggedin , isReviewAuthor,wrapAsync(controllerReview.deleteReview ));

module.exports = router;
