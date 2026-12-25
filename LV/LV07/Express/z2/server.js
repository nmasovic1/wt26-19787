/*const express = require("express");
const app = express();

const ponude = [
    { id: 1, naziv: "Laptop", cijena: 1200 },
    { id: 2, naziv: "Telefon", cijena: 600 },
    { id: 3, naziv: "Monitor", cijena: 300 },
    { id: 4, naziv: "Tastatura", cijena: 50 }
];

app.get("/ponude/:id", function (req, res) {
    const id = Number(req.params.id);
    const ponuda = ponude.find(p => p.id === id);

    if (!ponuda) {
        return res.status(404).json({
            poruka: "Ponuda nije pronađena."
        });
    }

    res.json(ponuda);
});

app.get("/ponude/izvjestaj", function (req, res) {
    const ukupno = ponude.reduce(
        (suma, p) => suma + p.cijena, 0
    );

    res.json({
        brojPonuda: ponude.length,
        ukupnaVrijednost: ukupno
    });
});

app.listen(8080, function () {
    console.log("Server radi na portu 8080");
});
*/
const express = require("express");
const app = express();

const ponude = [
    { id: 1, naziv: "Laptop", cijena: 1200 },
    { id: 2, naziv: "Telefon", cijena: 600 },
    { id: 3, naziv: "Monitor", cijena: 250 },
    { id: 4, naziv: "Tastatura", cijena: 100 }
];

app.get("/ponude/izvjestaj", function (req, res) {
    let ukupnaVrijednost = 0;

    ponude.forEach(function (ponuda) {
        ukupnaVrijednost += ponuda.cijena;
    });

    res.json({
        brojPonuda: ponude.length,
        ukupnaVrijednost: ukupnaVrijednost
    });
});

app.get("/ponude/:id", function (req, res) {
    const id = Number(req.params.id);

    const ponuda = ponude.find(function (p) {
        return p.id === id;
    });

    if (!ponuda) {
        return res.status(404).json({
            poruka: "Ponuda nije pronađena."
        });
    }

    res.json(ponuda);
});

app.listen(8080, function () {
    console.log("Server radi na portu 8080");
});