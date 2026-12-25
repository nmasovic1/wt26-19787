const express = require("express");
const session = require("express-session");
const path = require("path");

const app = express();

app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: "tajna-sifra-primjer1",
    resave: false,
    saveUninitialized: false
}));

app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));

app.get("/", function (req, res) {
    if (req.session.broj == null) {
        req.session.broj =
            Math.floor(Math.random() * 100) + 1;

        req.session.broj_pokusaja = 10;
    }

    res.render("pogodiBroj", {
        pokusaj: {
            broj_pokusaja: req.session.broj_pokusaja,
            poruka: "Pogodite broj!",
            zavrsena: false
        }
    });
});

app.post("/", function (req, res) {
    if (req.session.broj == null) {
        return res.status(409).send(
            "Prvo pokrenite novu igru."
        );
    }

    const unos = String(req.body.pokusaj ?? "").trim();
    const pokusaj = Number(unos);

    if (unos === "" ||
        !Number.isInteger(pokusaj) ||
        pokusaj < 1 || pokusaj > 100) {
        return res.status(400).send(
            "Unesite cijeli broj od 1 do 100."
        );
    }

    const broj = req.session.broj;

    req.session.broj_pokusaja--;

    const preostalo = req.session.broj_pokusaja;

    let poruka;
    let zavrsena = false;

    if (pokusaj === broj) {
        poruka = "Pogodak!";
        zavrsena = true;
    } else if (preostalo === 0) {
        poruka = "Game over!";
        zavrsena = true;
    } else if (pokusaj > broj) {
        poruka = "Broj je manji!";
    } else {
        poruka = "Broj je veći!";
    }

    if (zavrsena) {
        delete req.session.broj;
    }

    res.render("pogodiBroj", {
        pokusaj: {
            broj_pokusaja: preostalo,
            poruka: poruka,
            zavrsena: zavrsena
        }
    });
});

app.listen(3000, function () {
    console.log("Server radi na portu 3000");
});