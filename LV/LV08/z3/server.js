const express = require("express");
const session = require("express-session");
const path = require("path");

const app = express();

app.use(express.json());

app.use(session({
    secret: "tajna-sifra-nacrt",
    resave: false,
    saveUninitialized: false
}));

app.use(express.static(path.join(__dirname, "public")));

app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));

const kategorije = [
    "Sport",
    "Edukacija",
    "Kultura"
];

app.get("/", function (req, res) {
    res.render("index", {
        kategorije: kategorije
    });
});

app.get("/nacrt", function (req, res) {
    res.json({
        postoji: !!req.session.nacrt,
        nacrt: req.session.nacrt || null
    });
});

app.post("/nacrt", function (req, res) {
    const { naslov, opis, kategorija } = req.body || {};

    if (!kategorije.includes(kategorija)) {
        return res.status(400).json({
            poruka: "Odaberite ispravnu kategoriju."
        });
    }

    if (typeof naslov !== "string" ||
        typeof opis !== "string") {
        return res.status(400).json({
            poruka: "Neispravni podaci."
        });
    }

    req.session.nacrt = {
        naslov: naslov,
        opis: opis,
        kategorija: kategorija
    };

    res.json({
        poruka: "Nacrt je uspješno sačuvan."
    });
});

app.delete("/nacrt", function (req, res) {
    delete req.session.nacrt;

    res.json({
        poruka: "Nacrt je uspješno obrisan."
    });
});

app.listen(3000, function () {
    console.log("Server radi na portu 3000");
});