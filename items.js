const express = require("express");

const router = express.Router();

const Item = require("../models/Item");
const Claim = require("../models/Claim");

const upload = require("../middleware/upload");
const User = require("../models/User");
router.get("/post-item", (req, res) => {

    res.render("postItem");

});

router.post(
    "/post-item",
    upload.single("image"),
    async (req, res) => {

        const {
            itemName,
            description,
            category,
            location,
            status
        } = req.body;

        const item = new Item({

            itemName,
            description,
            category,
            location,
            status,

            image: req.file.filename

        });

        await item.save();

        res.redirect("/items");

});

router.get("/items", async (req, res) => {

    const search = req.query.search || "";

    const items = await Item.find({

        claimed: { $ne: true },

        itemName: {
            $regex: search,
            $options: "i"
        }

    });

    res.render("items", {
        items,
        search
    });

});

router.post("/claim/:id", async (req, res) => {

    if(!req.session.user){
        return res.redirect("/login");
    }

    const claim = new Claim({

        itemId: req.params.id,

        userId: req.session.user._id

    });

    await claim.save();

    res.render("claimSuccess");

});
router.get("/my-claims", async (req, res) => {

    if(!req.session.user){
        return res.redirect("/login");
    }

    const claims = await Claim.find({
        userId: req.session.user._id
    }).populate("itemId");

    res.render("myClaims", {
        claims
    });

});
module.exports = router;