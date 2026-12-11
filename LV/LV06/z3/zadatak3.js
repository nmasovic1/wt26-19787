
const http = require('http');
const fs = require('fs');
const url = require('url');

http.createServer(function (req, res) {

    let adresa = url.parse(req.url, true);

    if (adresa.pathname !== '/provjera') {
        res.writeHead(404);
        res.end('Ruta nije pronađena.');
        return;
    }

    if (req.method !== 'POST') {
        res.writeHead(405, { 'Allow': 'POST' });
        res.end('Dozvoljena je samo POST metoda.');
        return;
    }

    let tijelo = '';

    req.setEncoding('utf8');

    req.on('data', function (data) {
        tijelo += data;
    });

    req.on('end', function () {

        let parametri = new url.URLSearchParams(tijelo);
        let sifra = parametri.get('sifra');
        let kolicina = Number(parametri.get('kolicina'));

        if (!sifra || sifra.trim() === '' ||
            !Number.isSafeInteger(kolicina) || kolicina <= 0) {

            res.writeHead(400, {
                'Content-Type': 'text/plain; charset=utf-8'
            });

            res.end('Unesite šifru i pozitivnu cijelu količinu.');
            return;
        }

        sifra = sifra.trim();

        fs.readFile(__dirname + '/katalog.csv', 'utf8', function (err, data) {

            if (err) {
                res.writeHead(500, {
                    'Content-Type': 'text/plain; charset=utf-8'
                });

                res.end('Greška pri čitanju kataloga.');
                return;
            }

            let redovi = data.trim().split(/\r?\n/);
            redovi.shift();

            let artikl = null;

            for (let red of redovi) {

                let podaci = red.split(',');

                if (podaci[0].trim() === sifra) {
                    artikl = {
                        sifra: podaci[0].trim(),
                        naziv: podaci[1].trim(),
                        dostupno: Number(podaci[2])
                    };

                    break;
                }
            }

            if (artikl === null) {
                res.writeHead(404, {
                    'Content-Type': 'text/plain; charset=utf-8'
                });

                res.end('Artikl sa unesenom šifrom nije pronađen.');
                return;
            }

            let moguceIzdavanje = kolicina <= artikl.dostupno;

            let poruka;

            if (moguceIzdavanje) {
                poruka = 'Artikl je dostupan u traženoj količini.';
            } else {
                poruka = 'Nedovoljna količina artikla.';
            }

            let xml = '<?xml version="1.0" encoding="UTF-8"?>';
            xml += '<provjera>';
            xml += '<sifra>' + artikl.sifra + '</sifra>';
            xml += '<trazeno>' + kolicina + '</trazeno>';
            xml += '<dostupno>' + artikl.dostupno + '</dostupno>';
            xml += '<moguceIzdavanje>' + moguceIzdavanje + '</moguceIzdavanje>';
            xml += '<poruka>' + poruka + '</poruka>';
            xml += '</provjera>';

            res.writeHead(200, {
                'Content-Type': 'application/xml; charset=utf-8'
            });

            res.end(xml);
        });
    });

}).listen(8080, function () {
    console.log('Server radi na http://localhost:8080');
});
