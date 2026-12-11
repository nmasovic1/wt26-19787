
const http = require('http');
const fs = require('fs');
const url = require('url');

http.createServer(function (req, res) {

    let adresa = url.parse(req.url, true);

    if (adresa.pathname !== '/sazetak') {
        res.writeHead(404);
        res.end('Ruta nije pronađena.');
        return;
    }

    if (req.method !== 'GET') {
        res.writeHead(405, { 'Allow': 'GET' });
        res.end('Dozvoljena je samo GET metoda.');
        return;
    }

    let format = adresa.query.format;

    if (format === undefined) {
        format = 'json';
    }

    if (format !== 'json' && format !== 'xml') {
        res.writeHead(400, {
            'Content-Type': 'text/plain; charset=utf-8'
        });
        res.end('Nepodržan format. Koristite json ili xml.');
        return;
    }

    fs.readFile(__dirname + '/podaci.csv', 'utf8', function (err, data) {

        if (err) {
            res.writeHead(500);
            res.end('Greška pri čitanju datoteke.');
            return;
        }

        let redovi = data.trim().split(/\r?\n/);
        redovi.shift();

        let ukupnoSati = 0;
        let ukupnoZadataka = 0;
        let brojPredmeta = 0;

        for (let red of redovi) {
            if (red.trim() === '') continue;

            let podaci = red.split(',');

            ukupnoSati += Number(podaci[1]);
            ukupnoZadataka += Number(podaci[2]);
            brojPredmeta++;
        }

        let sazetak = {
            brojPredmeta: brojPredmeta,
            ukupnoSati: ukupnoSati,
            ukupnoZadataka: ukupnoZadataka
        };

        if (format === 'json') {
            res.writeHead(200, {
                'Content-Type': 'application/json; charset=utf-8'
            });

            res.end(JSON.stringify(sazetak, null, 2));
        } else {
            let xml = '<?xml version="1.0" encoding="UTF-8"?>';
            xml += '<sazetak>';
            xml += '<brojPredmeta>' + brojPredmeta + '</brojPredmeta>';
            xml += '<ukupnoSati>' + ukupnoSati + '</ukupnoSati>';
            xml += '<ukupnoZadataka>' + ukupnoZadataka + '</ukupnoZadataka>';
            xml += '</sazetak>';

            res.writeHead(200, {
                'Content-Type': 'application/xml; charset=utf-8'
            });

            res.end(xml);
        }
    });

}).listen(8080, function () {
    console.log('Server radi na http://localhost:8080');
});
