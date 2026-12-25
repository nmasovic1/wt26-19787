const express = require("express");
const path = require("path");

const app = express();

app.use(express.static(path.join(__dirname, "public")));

const katalog = [
    { naziv: "Laptop", kategorija: "Tehnika" },
    { naziv: "Telefon", kategorija: "Tehnika" },
    { naziv: "Monitor", kategorija: "Tehnika" },
    { naziv: "Majica", kategorija: "Odjeća" },
    { naziv: "Hlače", kategorija: "Odjeća" },
    { naziv: "Jakna", kategorija: "Odjeća" },
    { naziv: "Matematika", kategorija: "Knjige" },
    { naziv: "Informatika", kategorija: "Knjige" }
];

app.get("/pretraga", function (req, res) {
    const naziv = String(req.query.naziv || "")
        .trim().toLowerCase();

    const kategorija = String(
        req.query.kategorija || "Sve"
    );

    const rezultati = katalog.filter(function (zapis) {
        const odgovaraNaziv =
            zapis.naziv.toLowerCase().includes(naziv);

        const odgovaraKategorija =
            kategorija === "Sve" ||
            zapis.kategorija === kategorija;

        return odgovaraNaziv && odgovaraKategorija;
    });

    res.json(rezultati);
});

app.listen(8080, function () {
    console.log("Server radi na portu 8080");
});