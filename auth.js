const express = require("express");
const bcrypt = require("bcryptjs");

const router = express.Router();

const User = require("../models/User");

router.get("/login", (req, res) => {
    res.render("login");
});

router.get("/register", (req, res) => {
    res.render("register");
});

router.post("/register", async (req, res) => {

    const { name, email, department, contact, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
        name,
        email,
        department,
        contact,
        password: hashedPassword
    });

    await user.save();

    res.redirect("/login");
});

router.post("/login", async (req, res) => {

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
        return res.send("User not found");
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        return res.send("Incorrect password");
    }

    req.session.user = user;

    res.redirect("/dashboard");
});

router.get("/logout", (req, res) => {

    req.session.destroy();

    res.redirect("/");
});
router.get("/edit-profile", (req, res) => {

    if(!req.session.user){
        return res.redirect("/login");
    }

    res.render("editProfile", {
        user: req.session.user
    });

});

router.post("/edit-profile", async (req, res) => {

    const {
        name,
        email,
        department,
        contact
    } = req.body;

    await User.findByIdAndUpdate(req.session.user._id, {

        name,
        email,
        department,
        contact

    });

    req.session.user.name = name;
    req.session.user.email = email;
    req.session.user.department = department;
    req.session.user.contact = contact;

    res.redirect("/profile");

});
module.exports = router;