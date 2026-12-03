# LV5 – HTTP protokol

## Zadatak 1

Snimanje HTTP zahtjeva i odgovora izvršeno je 03.12.2026. godine korištenjem Developer Tools alata u Google Chrome web pretraživaču, u kartici Network.

Analizirana web stranica: https://etf.unsa.ba/

### a) Kojom HTTP metodom se šalje zahtjev?

Zahtjev se šalje HTTP metodom GET, koja služi za dobavljanje resursa sa servera.

Server je vratio statusni kod 200 OK, što znači da je zahtjev uspješno obrađen.

### b) Koliko je vremena trebalo da dođe prvi, a koliko posljednji odgovor od servera?

- Vrijeme čekanja na odgovor glavnog zahtjeva (TTFB): 22,07 ms.
- Ukupno trajanje prvog zahtjeva: 146,64 ms.
- Vrijeme završetka svih snimljenih zahtjeva (Finish): 4,13 s.
- Vrijeme učitavanja stranice (Load): 1,92 s.
- DOMContentLoaded: 607 ms.

### c) Analiza zahtjeva i odgovora za dobavljanje slike

Analizirana je PNG slika sa stranice Elektrotehničkog fakulteta.

- HTTP metoda: GET
- Statusni kod: 200 OK
- Veličina tijela odgovora: 455362 bajta
- Tip sadržaja: image/png
- Dimenzije slike: 1200 × 1200 piksela

URL slike:

https://etf.unsa.ba/c25a3f4e5c2e904125f32a691b061303.png

#### Zaglavlja zahtjeva (Request headers)

| Zaglavlje | Vrijednost i značenje |
|---|---|
| :authority | etf.unsa.ba – označava server kojem se šalje zahtjev. |
| :method | GET – metoda za dobavljanje resursa. |
| :path | /c25a3f4e5c2e904125f32a691b061303.png – putanja tražene slike. |
| :scheme | https – koristi se sigurna komunikacija. |
| Accept | image/jxl, image/avif, image/webp, image/apng, image/svg+xml, image/*, */*;q=0.8 – formati sadržaja koje klijent prihvata. |
| Accept-Encoding | gzip, deflate, br, zstd – podržani načini kompresije. |
| Accept-Language | en-GB,en-US;q=0.9,en;q=0.8,bs;q=0.7 – preferirani jezici klijenta. |
| Cache-Control | no-cache – zahtijeva provjeru valjanosti keširanog odgovora prije ponovne upotrebe. |
| Pragma | no-cache – stariji način kontrole keširanja. |
| Priority | i – označava da se odgovor može prenositi postepeno uz druge odgovore. |
| Referer | https://etf.unsa.ba/ – stranica sa koje je zahtjev pokrenut. |
| Sec-Ch-Ua | Chromium i Google Chrome, verzija 158 – informacije o pretraživaču. |
| Sec-Ch-Ua-Mobile | ?1 – klijent se predstavlja kao mobilni uređaj. |
| Sec-Ch-Ua-Platform | Android – platforma klijenta. |
| Sec-Fetch-Dest | image – traženi resurs je slika. |
| Sec-Fetch-Mode | no-cors – način dobavljanja resursa bez CORS provjere. |
| Sec-Fetch-Site | same-origin – resurs se nalazi na istom originu kao stranica. |
| User-Agent | Informacije o pretraživaču, operativnom sistemu i uređaju. |

Prve četiri stavke predstavljaju HTTP pseudozaglavlja.

#### Zaglavlja odgovora (Response headers)

| Zaglavlje | Vrijednost i značenje |
|---|---|
| Accept-Ranges | bytes – server podržava dobavljanje dijelova resursa prema rasponu bajtova. |
| Cache-Control | no-store, no-cache, must-revalidate – određuje pravila čuvanja i ponovne upotrebe odgovora. |
| Content-Length | 455362 – veličina tijela odgovora izražena u bajtovima. |
| Content-Type | image/png – sadržaj odgovora je PNG slika. |
| Date | Thu, 03 Dec 2026 21:52:29 GMT – vrijeme generisanja HTTP odgovora. |
| ETag | "675021b5-6f2c2" – identifikator verzije resursa. |
| Last-Modified | Wed, 04 Dec 2024 09:32:37 GMT – vrijeme posljednje izmjene resursa. |
| Server | nginx/1.24.0 – naziv i verzija web servera. |

U kartici Response prikazani su binarni podaci PNG slike u heksadecimalnom obliku, dok je u kartici Preview prikazana sama slika.

### d) Pronađite zaglavlje u kojem piše koji web pretraživač koristite.

Zaglavlje User-Agent sadrži informacije o web pretraživaču i uređaju klijenta.

Vrijednost zaglavlja:

Mozilla/5.0 (Linux; Android 16; Pixel 10) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Mobile Safari/537.36

Prilikom snimanja zahtjeva bio je uključen mobilni prikaz u Developer Tools alatu, zbog čega se klijent predstavlja kao Android uređaj Pixel 10.

### e) Koliko je ukupno zahtjeva upućeno?

Ukupno je upućen 61 zahtjev, od kojih se 15 odnosi na slike.

Ukupna količina prenesenih podataka iznosi približno 12 MB.

## Zaključak

Korištenjem Network kartice moguće je analizirati HTTP zahtjeve i odgovore, njihove metode, statusne kodove, zaglavlja, veličinu sadržaja i vrijeme potrebno za dobavljanje resursa.