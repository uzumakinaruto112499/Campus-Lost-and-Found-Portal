const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const path = require("path");

const authRoutes = require("./routes/auth");
const itemRoutes = require("./routes/items");
const adminRoutes = require("./routes/admin");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));
app.use("/uploads", express.static("uploads"));

app.set("view engine", "ejs");

app.use(session({
    secret: "secretkey",
    resave: false,
    saveUninitialized: false
}));

mongoose.connect("mongodb://127.0.0.1:27017/campuslostfound")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.use(authRoutes);
app.use(itemRoutes);
app.use(adminRoutes);

app.get("/", (req, res) => {
    res.render("index");
});

app.get("/dashboard", (req, res) => {

    if(!req.session.user){
        return res.redirect("/login");
    }

    res.render("dashboard", {
        user: req.session.user
    });

});

app.get("/profile", (req, res) => {

    if(!req.session.user){
        return res.redirect("/login");
    }

    res.render("profile", {
        user: req.session.user
    });

});
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`http://localhost:3000`);
});