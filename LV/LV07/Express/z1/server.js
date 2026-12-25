const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const datoteka = path.join(__dirname, "imenik.txt");

app.use(express.urlencoded({ extended: true }));

app.get("/unos", function (req, res) {
    res.sendFile(path.join(__dirname, "forma.html"));
});

function escapeHTML(tekst) {
    return String(tekst)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

app.post("/", function (req, res) {
    const { ime, prezime, adresa, broj_telefona } = req.body;
    const podaci = [ime, prezime, adresa, broj_telefona];

    if (podaci.some(p => typeof p !== "string" ||
        !p.trim() || /[,\r\n]/.test(p))) {
        return res.status(400).send("Neispravan unos.");
    }

    const novaLinija = podaci.join(",") + "\n";

    fs.appendFile(datoteka, novaLinija, function (err) {
        if (err) {
            return res.status(500).send("Greška pri upisu.");
        }

        fs.readFile(datoteka, "utf8", function (err, data) {
            if (err) {
                return res.status(500).send("Greška pri čitanju.");
            }

            let tabela = `
                <meta charset="UTF-8">
                <h1>Telefonski imenik</h1>
                <table border="1" cellpadding="10">
                <tr>
                    <th>Ime</th>
                    <th>Prezime</th>
                    <th>Adresa</th>
                    <th>Broj telefona</th>
                </tr>`;

            data.trim().split(/\r?\n/).forEach(function (red) {
                tabela += "<tr>";

                red.split(",").forEach(function (podatak) {
                    tabela += "<td>" + escapeHTML(podatak) + "</td>";
                });

                tabela += "</tr>";
            });

            tabela += '</table><br><a href="/unos">Novi unos</a>';

            res.send(tabela);
        });
    });
});

app.listen(8080, function () {
    console.log("Server radi na http://localhost:8080/unos");
});