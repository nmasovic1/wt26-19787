const poruka = document.getElementById("poruka");
const brojPokusaja = document.getElementById("brojPokusaja");
const pokusaj = document.getElementById("pokusaj");
const posalji = document.getElementById("posalji");
const novaIgra = document.getElementById("novaIgra");

let zavrsena = true;

function pokusajAjax(vrijednost) {
    posalji.disabled = true;
    novaIgra.disabled = true;
    pokusaj.disabled = true;

    const ajax = new XMLHttpRequest();

    ajax.onload = function () {
        try {
            const odgovor = JSON.parse(ajax.responseText);
            const rezultat = odgovor.pokusaj;

            poruka.textContent = rezultat.poruka;
            brojPokusaja.textContent = rezultat.broj_pokusaja;
            zavrsena = rezultat.zavrsena;
        } catch (e) {
            poruka.textContent = "Greška u odgovoru servera.";
        }
    };

    ajax.onerror = function () {
        poruka.textContent = "Greška pri slanju zahtjeva.";
    };

    ajax.onloadend = function () {
        novaIgra.disabled = false;
        posalji.disabled = zavrsena;
        pokusaj.disabled = zavrsena;
    };

    ajax.open("POST", "/", true);
    ajax.setRequestHeader("Content-Type", "application/json");

    ajax.send(JSON.stringify({
        pokusaj: vrijednost
    }));
}

posalji.addEventListener("click", function () {
    const unos = pokusaj.value.trim();
    const broj = Number(unos);

    if (unos === "" ||
        !Number.isInteger(broj) ||
        broj < 1 || broj > 100) {
        poruka.textContent = "Unesite cijeli broj od 1 do 100.";
        return;
    }

    pokusajAjax(broj);
});

novaIgra.addEventListener("click", function () {
    pokusaj.value = "";
    pokusajAjax(null);
});

pokusajAjax(null);