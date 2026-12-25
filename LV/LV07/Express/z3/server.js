const express = require("express");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post("/procjena", function (req, res) {
    const { naziv, trajanje } = req.body || {};

    const broj = typeof trajanje === "number" ||
        typeof trajanje === "string"
        ? Number(trajanje)
        : NaN;

    if (typeof naziv !== "string" ||
        !naziv.trim() ||
        !Number.isFinite(broj) ||
        broj <= 0) {
        return res.status(400).json({
            poruka: "Neispravni podaci."
        });
    }

    const oznaka = broj < 60 ? "kratka" : "duga";

    res.json({
        naziv: naziv.trim(),
        oznaka: oznaka
    });
});

app.listen(8080, function () {
    console.log("Server radi na portu 8080");
});