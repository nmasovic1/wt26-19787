# LV05 – Zadatak 6 – Postman i TMDB API

## 1. Registracija i dokumentacija

Za ovaj zadatak koristila sam TMDB (The Movie Database). Nakon registracije dobila sam API ključ koji mi je potreban za slanje zahtjeva.

U dokumentaciji sam pronašla URL adresu za pretragu filmova:

`https://api.themoviedb.org/3/search/movie`

Parametar `api_key` koristila sam za autentifikaciju, a parametar `query` za unos naziva filma koji želim pronaći.

![API dokumentacija](slike/01-api-dokumentacija.png)

## 2. Slanje zahtjeva

Za slanje zahtjeva koristila sam Postman i odabrala GET metodu jer sam željela dobiti podatke o filmovima.

U kartici Params unijela sam svoj API ključ i naziv filma Titanic.

Nakon slanja zahtjeva dobila sam status 200 OK, što znači da je zahtjev uspješno izvršen.

## 3. Odgovor servera

![Odgovor servera](slike/02-odgovor-servera.png)

Nakon uspješnog slanja zahtjeva dobila sam sljedeće rezultate:

- Statusni kod: 200 OK
- Vrijeme odgovora: 241 ms
- Veličina odgovora: 5.76 KB
- Format odgovora: JSON
- Ukupan broj rezultata: 217
- Ukupan broj stranica: 11

U odgovoru servera dobila sam podatke o pronađenim filmovima, kao što su naziv filma, ID, opis, originalni jezik, datum izlaska i ocjena filma.

Odgovor servera sačuvala sam u datoteci [odgovor.json](odgovor.json).

Neka od svojstava JSON odgovora su:

- `page` – trenutna stranica rezultata.
- `results` – niz pronađenih filmova.
- `total_pages` – ukupan broj stranica.
- `total_results` – ukupan broj pronađenih rezultata.

## 4. Analiza zaglavlja odgovora

U kartici Headers pregledala sam zaglavlja koja je server vratio prilikom prethodnog uspješnog zahtjeva.

![Prvi dio zaglavlja](slike/03-zaglavlja-gore.png)

![Drugi dio zaglavlja](slike/04-zaglavlja-dolje.png)

| Zaglavlje | Značenje |
|---|---|
| :status | Prikazuje statusni kod odgovora. |
| content-type | Označava format podataka koje server vraća. |
| date | Prikazuje datum i vrijeme nastanka odgovora. |
| etag | Oznaka verzije resursa. |
| x-az | Oznaka zone u kojoj se nalazi serverska infrastruktura. |
| server | Daje informacije o softveru servera. |
| x-gateway-cache-status | Pokazuje da li je odgovor pronađen u kešu gatewaya. |
| x-task-id | Identifikator zadatka na serveru. |
| cache-control | Određuje pravila čuvanja podataka u kešu. |
| content-encoding | Označava način kompresije podataka. |
| x-cache | Pokazuje da li je odgovor pronađen u CloudFront kešu. |
| via | Daje informacije o posredniku kroz kojeg je odgovor prošao. |
| x-amz-cf-pop | Oznaka CloudFront lokacije. |
| alt-svc | Daje informacije o alternativnom načinu povezivanja. |
| x-amz-cf-id | Identifikator CloudFront zahtjeva. |
| vary | Određuje prema kojim zaglavljima se razlikuju keširani odgovori. |

## Zaključak

Kroz ovaj zadatak naučila sam kako koristiti Postman za slanje HTTP zahtjeva, čemu služi API ključ i kako pomoću parametara mogu pretraživati podatke. Uspješno sam pretražila film Titanic, dobila podatke u JSON formatu i analizirala zaglavlja odgovora servera.
