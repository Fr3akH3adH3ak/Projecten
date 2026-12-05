# Projecten van Silvano Rinaldi

**Live: [freakyshits.org](https://freakyshits.org)**

Ik ben Silvano Rinaldi en bouw praktisch aan mijn vaardigheden in Linux, Python,
C, PHP en cyberbeveiliging. Hier deel ik onder andere een hackerspel in de browser,
het ontwerp van een eigen ESP32-multitool en oude apparaten die ik ombouwde tot
werkende Kali- en Linux-machines.

Bij elk project staat welk probleem ik oploste, hoe ik het aanpakte en wat ik
ervan leerde. Ik test alleen op mijn eigen apparaten, en alles in mijn spellen
is verzonnen.

![De voorpagina van freakyshits.org](screenshots/voorpagina.png)

## Wat staat hier

| Project | Wat het is | Bekijken |
| --- | --- | --- |
| Mijn portfolio | Wie ik ben, wat ik kan en hoe ik werk, ook als PDF van 2 A4 | [lees](https://freakyshits.org/portfolio/) |
| Mijn commando's | De Linux- en Git-commando's die ik elke dag gebruik, om te kopiëren | [bekijk](https://freakyshits.org/commandos/) |
| System Access Simulator | Een hackerspel in de browser: drie levels, geluid, highscores, een wachtwoordtest en Matrix-regen | [speel](https://freakyshits.org/system-access-simulator/) · [code](system-access-simulator/) |
| Linux op een oude tablet | Een oude Android-tablet die zelf in Alpine Linux startte, met mijn eigen U-Boot en kernel; ligt even stil | [lees](https://freakyshits.org/tablet/) |
| Kali op een oude laptop | Een laptop met een kapot scherm als Kali-machine aan de tv: opnieuw en sterker gezet, nagelopen en dichtgezet | [lees](https://freakyshits.org/kali/) |
| Mijn hackerkamer | Een bewegende kamer bij nacht in canvas, met een terminal en Matrix-regen | [bekijk](https://freakyshits.org/hackerkamer/) |
| ESP32-multitool | Een zelf ontworpen handapparaat met scherm, IR, twee radio's, SD-kaart en accu | [lees](https://freakyshits.org/esp32-multitool/) |
| Matrix-regen in C | Vallende tekens over je hele terminal, met kleur- en snelheidskeuze | [code](matrix-in-c/) |

## System Access Simulator

Gemaakt met HTML, CSS, JavaScript en Bootstrap 5. Typ `help` om te beginnen en
`matrix` voor de regen. Alle servers en wachtwoorden in het spel zijn verzonnen.

![Het spel System Access Simulator](screenshots/system-access-simulator.png)

- **Probleem:** tekst die een speler intypt, toonde ik eerst met `innerHTML`. Zo
  kan iemand eigen code in de pagina laten draaien (XSS).
- **Aanpak:** invoer toon ik nu met `textContent`, zodat het altijd gewone tekst blijft.
- **Geleerd:** tekst van een gebruiker vertrouw je nooit, en een spel test je door
  elk level zelf te spelen.

Zelf openen: download `system-access-simulator/index.html` en dubbelklik erop.

## Linux op een oude tablet

- **Probleem:** na "Starting kernel" bleef het scherm zwart, en zonder beeld kon ik
  niet zien wat er misging.
- **Aanpak:** ik liet de tablet herstarten als teken en een logbestand op de
  SD-kaart schrijven. Zo vond ik dat de klok-regelaar van de A33-chip ontbrak, en
  bouwde ik zelf Linux 6.12 met alles voor deze tablet erin.
- **Geleerd:** zoeken zonder scherm, en eerst testen via USB voordat ik iets op de
  kaart schrijf.

## Kali op een oude laptop

![De Kali-pagina](screenshots/kali.png)

- **Probleem:** het inlogscherm sprong steeds terug, en SSH stond open voor het
  hele netwerk.
- **Aanpak:** in `~/.xsession-errors` vond ik de oorzaak (de Wayland-versie van Xfce),
  die heb ik weggehaald. Met `ss -tulpn` zag ik de open poort; SSH staat nu uit en
  een firewall houdt in- en uitgaand verkeer tegen.
- **Geleerd:** een logbestand lezen in plaats van gokken, en wat uit staat, kan niet
  worden aangevallen.
- **Opnieuw (5 december):** de USB van de laptop kon niet schrijven (`dmesg`: `error -71`).
  Via de SD-kaartlezer op het moederbord zette ik een schone Kali 2026.3 neer, eerst
  dubbel gecontroleerd met `gpgv` en `sha256sum`. Een achterlopende klok en een foute
  firewall-regel (`123/tcp` in plaats van `udp`) opgespoord en opgelost.

## Mijn hackerkamer

![Mijn hackerkamer bij nacht](screenshots/hackerkamer.png)

Een bewegende kamer bij nacht, helemaal getekend in canvas met JavaScript.

## ESP32-multitool (ontwerp)

- **Probleem:** in mijn eerste schets deelden twee onderdelen één pin, en de
  SD-kaart zat op een pin die het opstarten van de ESP32 blokkeert.
- **Aanpak:** voor ik soldeer, loop ik het schema na. Nu heeft elke pin één taak.
- **Geleerd:** opstartpinnen vermijden, en weerstanden uitrekenen met de wet van Ohm.

## Matrix-regen in C

```
gcc -Wall -Wextra matrix_v2.c -o matrix_v2
./matrix_v2 groen 50
```

Stoppen met Ctrl+C.

- **Aanpak:** speciale escape-codes besturen de terminal, en het geheugen regel ik
  zelf met `malloc` en `free`.
- **Geleerd:** hoe gcc C compileert, en dat geheugenfouten in C een bekende bron van
  lekken zijn.

## Contact

Mail me via de knop op [freakyshits.org](https://freakyshits.org/#contact).

## Rechten

© 2026 Silvano Rinaldi. Alle rechten voorbehouden. Je mag de projecten bekijken
en uitproberen, maar niet kopiëren, hergebruiken of verspreiden zonder mijn
toestemming. Zie [LICENSE](LICENSE).
