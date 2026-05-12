const express = require("express");

const router = express.Router();

const User = require("../models/User");
const Item = require("../models/Item");
const Claim = require("../models/Claim");

router.get("/admin-login", (req, res) => {

    res.render("adminLogin");

});

router.post("/admin-login", (req, res) => {

    const { email, password } = req.body;

    if(
        email === "admin@gmail.com"
        &&
        password === "admin123"
    ){

        req.session.admin = true;

        return res.redirect("/admin");

    }

    res.send("Invalid Admin Credentials");

});

router.get("/admin", async (req, res) => {

    if(!req.session.admin){
        return res.redirect("/admin-login");
    }

    const users = await User.find();

    const items = await Item.find();

    const claims = await Claim.find()
    .populate("itemId")
    .populate("userId");

    res.render("admin", {
        users,
        items,
        claims
    });

});

router.post("/approve-claim/:id", async (req, res) => {

    await Claim.findByIdAndUpdate(req.params.id, {
        status: "Approved"
    });

    res.redirect("/admin");

});

router.post("/approve-claim/:id", async (req, res) => {

    const claim = await Claim.findById(req.params.id);

    await Claim.findByIdAndUpdate(req.params.id, {
        status: "Approved"
    });

    await Item.findByIdAndUpdate(claim.itemId, {
        claimed: true
    });

    res.redirect("/admin");

});
router.post("/reject-claim/:id", async (req, res) => {

    await Claim.findByIdAndUpdate(req.params.id, {
        status: "Rejected"
    });

    res.redirect("/admin");

});
router.post("/delete-item/:id", async (req, res) => {

    await Item.findByIdAndDelete(req.params.id);

    res.redirect("/admin");

});

router.post("/delete-user/:id", async (req, res) => {

    await User.findByIdAndDelete(req.params.id);

    res.redirect("/admin");

});
router.get("/admin-logout", (req, res) => {

    req.session.admin = false;

    res.redirect("/admin-login");

});
module.exports = router;