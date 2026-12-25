const express = require("express");
const path = require("path");

const app = express();

app.use(express.static(path.join(__dirname, "public")));

app.get("/sala1", function (req, res) {
    setTimeout(function () {
        res.json({
            naziv: "Sala 1",
            slobodnaMjesta: 15
        });
    }, 1000);
});

app.get("/sala2", function (req, res) {
    setTimeout(function () {
        res.json({
            naziv: "Sala 2",
            slobodnaMjesta: 8
        });
    }, 2500);
});

app.listen(8080, function () {
    console.log("Server radi na portu 8080");
});