const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js")
const passport = require("passport");
const { saveRedirect } = require("../middleware.js");
const controllerUser = require("../controller/user.js");

router.get("/signup" , controllerUser.signup);

router.post ("/signup" , wrapAsync (controllerUser.signupPost));

router.get("/login" , controllerUser.login);

router.post("/login" ,
    saveRedirect  ,
    passport.authenticate("local",
    { 
        failureRedirect: "/login" ,
         failureFlash : true,
    }),
    async(req,res) => {
  req.flash("success","Welcome to xezovate ");
//   console.log(req.user._id);
  let redirectSave = res.locals.redirectUrl || "/listings";
   res.redirect(redirectSave);
})

router.get("/logout" , controllerUser.logout);

// ✅ ADD THIS
router.get("/language", (req, res) => {
    res.render("language");  // make sure language.ejs exists
});

router.post("/set-language", (req, res) => {
    req.session.lang = req.body.lang;
    res.redirect("/");
});

module.exports = router;