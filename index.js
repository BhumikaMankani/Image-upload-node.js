const express = require("express");
const app = express();
const multer = require("multer");
const image = multer({ dest: 'uploads/' })

app.set("view engine", "ejs");
app.set("views", "./views");

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "./uploads");
    },
    filename: function (req, file, cb) {
        const uniqueSuffix =
            Date.now() + "-" + Math.round(Math.random() * 1e9);
        cb(null, file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname));
    },
});

const imageStorage = multer({ storage });

app.get("/", (req, res) => {
    res.render("home");
});

app.post("/upload", image.single("image"), function (req, res) {
    console.log(req.file);
    console.log(req.body);
    res.redirect("/");
});

app.listen(8002, () => {
    console.log("Server started on port 8002");
});