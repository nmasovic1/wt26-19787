# LV05 – HTTP protokol i Postman (Zadatak 2)

## 1. Registracija i dokumentacija

Na TMDB servisu kreiran je besplatni Developer račun i dobiven API ključ. Ključ nije uključen u repozitorij radi sigurnosti.

U [dokumentaciji za pretragu filmova](https://developer.themoviedb.org/reference/search-movie) pronađena je metoda GET i URL `https://api.themoviedb.org/3/search/movie`. Parametar `query` predstavlja naziv filma, a `api_key` služi za autentifikaciju. Opcionalni parametri uključuju `include_adult` i `language`.

![API dokumentacija](slike/01-api-dokumentacija.png)

## 2. Slanje zahtjeva

Zahtjev je poslan putem Postmana metodom GET. Nakon početne greške autentifikacije (401), ispravljen je parametar `api_key` i dobiven status 200 OK. Planirani pojam pretrage bio je Titanic, ali konačna vrijednost parametra `query` nije potvrđena screenshotom.

## 3. Odgovor servera

![Odgovor servera](slike/02-odgovor-servera.png)

- Statusni kod: **200 OK** – server je uspješno obradio zahtjev.
- Vrijeme odgovora: **325 ms** (prema Postmanu).
- Veličina prikazana u Postmanu: **673 B**.
- Tip sadržaja: **application/json;charset=utf-8** – JSON kodiran u UTF-8.

Tijelo odgovora sačuvano je u [odgovor.json](odgovor.json). `page` označava trenutnu stranicu, `results` niz rezultata, `total_pages` ukupan broj stranica, a `total_results` ukupan broj rezultata. Niz je prazan, odnosno odgovor ne sadrži pronađene filmove, iako je HTTP zahtjev uspješan.

## 4. Zaglavlja odgovora

![Prvi dio zaglavlja](slike/03-zaglavlja-gore.png)

![Drugi dio zaglavlja](slike/04-zaglavlja-dolje.png)

| Zaglavlje | Vrijednost | Značenje |
|---|---|---|
| `:status` | 200 | Pseudozaglavlje koje prenosi HTTP status odgovora. |
| `content-type` | application/json;charset=utf-8 | Format i kodiranje tijela odgovora. |
| `date` | Fri, 04 Dec 2026 10:14:15 GMT | Vrijeme nastanka HTTP odgovora prema serveru. |
| `etag` | W/… | Slabi identifikator verzije resursa za provjeru valjanosti keša. |
| `x-az` | us-east-1c | Oznaka zone dostupnosti infrastrukture servera. |
| `server` | openresty | Softver servera naveden u odgovoru. |
| `x-gateway-cache-status` | HIT | Odgovor je pronađen u kešu gatewaya. |
| `x-task-id` | identifikator na slici | Interna oznaka zadatka za praćenje obrade. |
| `cache-control` | public, max-age=19053 | Odgovor se može javno keširati; period svježine je 19053 sekunde. |
| `content-encoding` | gzip | Sadržaj je komprimiran gzip algoritmom. |
| `x-cache` | Miss from cloudfront | CloudFront nije pronašao odgovor u vlastitom kešu. |
| `via` | 1.1 … | Označava posrednika kroz koji je odgovor prošao. |
| `x-amz-cf-pop` | ZAG51-P2 | Oznaka CloudFront lokacije. |
| `alt-svc` | h3=":443"; ma=86400 | Oglašava HTTP/3 na portu 443, s važenjem informacije 86400 sekundi. |
| `x-amz-cf-id` | identifikator na slici | Identifikator CloudFront zahtjeva. |
| `vary` | Origin | Keš treba razlikovati odgovore prema zaglavlju Origin zahtjeva. |

Gateway i CloudFront su različiti slojevi keširanja, pa HIT i Miss nisu nužno kontradiktorni. Značenje nestandardnih zaglavlja opisano je prema njihovim nazivima i prikazanim vrijednostima. Analizirana su sva potpuno vidljiva zaglavlja; između dva screenshota mogu postojati dodatni redovi koji nisu snimljeni. Duge vrijednosti koje su skraćene u Postmanu nisu rekonstruisane.

## Zaključak

Postman omogućava slanje HTTP zahtjeva i pregled statusa, vremena, zaglavlja i tijela odgovora. U ovom testu dobiven je uspješan HTTP odgovor u JSON formatu, ali bez pronađenih filmova.
