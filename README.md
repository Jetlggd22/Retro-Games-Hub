# Retro-Games-Hub
Ovaj projekat predstavljao je demonstraciju praktičnog znanja iz oblasti Node.js, Express.js, SQL i JavaScript-a, sa posebnim fokusom na razvoj korisničkog interfejsa, responzivni dizajn, rad sa JSON formatom i implementaciju osnovnih funkcionalnosti web aplikacije.

Aplikacija funkcioniše lokalno, koristeći http-server u kombinaciji sa Node.js fajlom koji definiše sve ključne API endpoint-e: 
    - registraciju korisnika 
    - prijavu
    - brisanje korisničkih naloga
    - prikaz proizvoda
    - uređivanje i dodavanje novih proizvoda
    - povezivanje sa bazom podataka.

Iako je JSON fajl korišćen samo u svrhu demonstracije formatiranja i prikaza podataka na stranici, ostatak aplikacije oslanja se na realnu obradu podataka putem SQL baze, jer je tako zadatak zahtjevao.

Sistem korpe razvijen je kombinacijom JavaScript-a, Node-a i SQL-a. Kada korisnik odabere jedan ili više proizvoda, cijena se dinamički izračunava — iako je sama kupovina simulacija, klikom na dugme, generiše se kompletan račun koji se cuva u bazu podataka.
Racun sadrzi: 
    - ID korisnika 
    - ukupnu cijenu
    - količinu proizvoda
    - tip plaćanja (pouzece, klarna, paypal).

Nakon toga, sadržaj korpe se briše, a korisniku se prikazuje prazan interfejs, čime je simuliran završetak kupovine.

*Projekat nije do kraja zavrsen, vecina proizvoda ne postoji ili nije implementovana na dobar nacin. To je zbog vremenskog ogranicenja (imao sam samo 10 dana da uradim od nule) i samo je simulacija bila potrebna da se prikaze.*
