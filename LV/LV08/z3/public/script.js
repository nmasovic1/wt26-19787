const naslov = document.getElementById("naslov");
const opis = document.getElementById("opis");
const kategorija = document.getElementById("kategorija");
const poruka = document.getElementById("poruka");

const sacuvaj = document.getElementById("sacuvaj");
const obrisi = document.getElementById("obrisi");

function zahtjev(metoda, podaci, callback) {
    const ajax = new XMLHttpRequest();

    sacuvaj.disabled = true;
    obrisi.disabled = true;

    ajax.onload = function () {
        try {
            const odgovor = JSON.parse(ajax.responseText);

            if (ajax.status >= 200 && ajax.status < 300) {
                callback(odgovor);
            } else {
                poruka.textContent =
                    odgovor.poruka || "Došlo je do greške.";
            }
        } catch (e) {
            poruka.textContent = "Neispravan odgovor servera.";
        }
    };

    ajax.onerror = function () {
        poruka.textContent = "Greška u komunikaciji.";
    };

    ajax.onloadend = function () {
        sacuvaj.disabled = false;
        obrisi.disabled = false;
    };

    ajax.open(metoda, "/nacrt", true);

    if (podaci !== null) {
        ajax.setRequestHeader(
            "Content-Type", "application/json"
        );

        ajax.send(JSON.stringify(podaci));
    } else {
        ajax.send();
    }
}

function ucitajNacrt() {
    zahtjev("GET", null, function (odgovor) {
        if (odgovor.postoji) {
            naslov.value = odgovor.nacrt.naslov;
            opis.value = odgovor.nacrt.opis;
            kategorija.value = odgovor.nacrt.kategorija;

            poruka.textContent = "Prethodni nacrt je učitan.";
        } else {
            poruka.textContent = "Nema sačuvanog nacrta.";
        }
    });
}

sacuvaj.addEventListener("click", function () {
    const podaci = {
        naslov: naslov.value,
        opis: opis.value,
        kategorija: kategorija.value
    };

    zahtjev("POST", podaci, function (odgovor) {
        poruka.textContent = odgovor.poruka;
    });
});

obrisi.addEventListener("click", function () {
    zahtjev("DELETE", null, function (odgovor) {
        document.getElementById("forma").reset();

        poruka.textContent = odgovor.poruka;
    });
});

document.getElementById("forma").addEventListener(
    "submit", function (event) {
        event.preventDefault();
    }
);

ucitajNacrt();