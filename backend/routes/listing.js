const express = require("express");
const router = express.Router();
const Listing = require("../models/listings.js");
const wrapAsync = require("../utils/wrapAsync.js")
const ExpressError = require("../utils/ExpressError.js");
const {listingSchema , reviewSchema} = require("../schema.js");
const {isLoggedin} = require("../middleware.js");
const {isOwner} = require("../middleware.js");
const controller = require("../controller/listings.js");
const multer  = require("multer");
const {storage} = require("../cloudinary.js");
const upload = multer({ storage });

const validateListings = (req,res,next) => {
   let {error} = listingSchema.validate(req.body);
   if(error ) {
    console.log(error);
    throw new ExpressError(400 , error.message);
   }else{
    next();
   }
}

router.get("/" , wrapAsync(async (req, res) => {
    if (req.headers.authorization) {
        const listings = await Listing.find({});
        return res.json({ data: listings });
    }
    await controller.index(req, res);
}));

router.get("/new" , isLoggedin , controller.createNew);

const allowApiOrSession = (req, res, next) => {
    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
        // Mock user for API from React
        req.user = { _id: new (require("mongoose").Types.ObjectId)() };
        req.isApi = true;
        return next();
    }
    if (!req.isAuthenticated()) {
        if (req.session) req.session.redirectUrl = req.originalUrl;
        req.flash("fail", "Please login first");
        return res.redirect("/login");
    }
    next();
};

router
.post("/" ,
    allowApiOrSession,
    // validateListings,
    upload.single("listing[image]"),
    wrapAsync(async(req,res)=> {
      let url = req.file ? req.file.path : "";
      let filename = req.file ? req.file.filename : "";
      
      if (!req.body.listing) req.body.listing = {};

      // If React sends flat data, merge it into listing
      const fields = ['title', 'description', 'location', 'country', 'jobType', 'salaryType', 'workingHours', 'numberOfOpenings', 'price_min', 'price_max'];
      fields.forEach(f => {
          if (req.body[f]) req.body.listing[f] = req.body[f];
      });
      if (req.body.requiredSkills) {
          req.body.listing.requiredSkills = Array.isArray(req.body.requiredSkills) ? req.body.requiredSkills : req.body.requiredSkills.split(',');
      }

      // Convert price inputs to numbers and remove commas
      if(req.body.listing.price_min && typeof req.body.listing.price_min === 'string') {
        req.body.listing.price_min = Number(req.body.listing.price_min.replace(/,/g, ''));
      }
      if(req.body.listing.price_max && typeof req.body.listing.price_max === 'string') {
        req.body.listing.price_max = Number(req.body.listing.price_max.replace(/,/g, ''));
      }

      const newListing = new Listing(req.body.listing);
      newListing.owner = req.user._id;
      if (url) {
         newListing.image = {url,filename};
      }
      
      await newListing.save();
      
      if (req.isApi) {
          return res.status(201).json({ success: true, listing: newListing });
      }

      req.flash("success" , "New listing added ! ");
      res.redirect("/listings");
}));

router.get("/:id/edit" , isLoggedin ,controller.editpage);
//UPDATE ROUTE 

// router.put("/:id" ,isLoggedin , isOwner, upload.single("listing[image]") , wrapAsync(async(req,res)=> {
//     const {id} = req.params;
//     let listing  = await Listing.findByIdAndUpdate(id , {...req.body.listing});

//     if(typeof req.file !== "undefined"){
//     let url = req.file.path;
//     let filename = req.file.filename;
//     listing.image = {url , filename};
//     await listing.save();
//     }
//     req.flash("success" , "New listing created ");
//     console.log(id);
//    res.redirect(`/listings/${id}`);
// }));

// routes/listings.js
router.put(
  "/:id",
  isLoggedin,
  isOwner,                // ✅ after fixing above
  upload.single("listing[image]"),
  wrapAsync(async (req, res) => {
    const { id } = req.params;
    const listingData = req.body.listing || {};

    // Map any flat fields (useful if editing via API)
    const fields = ['title', 'description', 'location', 'country', 'jobType', 'salaryType', 'workingHours', 'numberOfOpenings', 'price_min', 'price_max', 'status'];
    fields.forEach(f => {
        if (req.body[f]) listingData[f] = req.body[f];
    });

    if (req.body.requiredSkills) {
        listingData.requiredSkills = Array.isArray(req.body.requiredSkills) ? req.body.requiredSkills : req.body.requiredSkills.split(',').map(s => s.trim());
    }

    if (listingData.price_min && typeof listingData.price_min === 'string') 
        listingData.price_min = Number(listingData.price_min.replace(/,/g, ""));
    if (listingData.price_max && typeof listingData.price_max === 'string') 
        listingData.price_max = Number(listingData.price_max.replace(/,/g, ""));

    const updatedListing = await Listing.findByIdAndUpdate(id, listingData, {
      runValidators: true,
      new: true,
    });

    if (req.file) {
      updatedListing.image = {
        url: req.file.path,
        filename: req.file.filename,
      };
      await updatedListing.save();
    }

    if (req.headers.authorization) {
        return res.json({ success: true, listing: updatedListing });
    }

    req.flash("success", "Listing updated successfully");
    res.redirect(`/listings/${id}`);
  })
);

router.patch("/:id/status", allowApiOrSession, wrapAsync(async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    await Listing.findByIdAndUpdate(id, { status });
    res.json({ success: true });
}));
router.get("/:id" , wrapAsync(controller.showListings));

router.delete("/:id" , allowApiOrSession, wrapAsync(async(req,res) => {
    //console.log(id);
    let {id} = req.params;
    console.log(id);
    let deleted  = await Listing.findByIdAndDelete(id);
      console.log(deleted);
      
      if (req.headers.authorization) {
          return res.json({ success: true });
      }

      req.flash("success" , "Listing Deleted ");
      res.redirect("/listings");
}));


module.exports = router;