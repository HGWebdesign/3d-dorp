# Webwijk

Webwijk is het speelse portfolio van HG Webdesign: een 3D-dorp in de stijl van Winterswijk, waarin elke website een eigen gebouw heeft. Een reiger loopt mee als gids.

## Bestanden

- `index.html`: de pagina met de opmaak
- `dorp.js`: het dorp, de reiger, de seizoenen, de verlichting en de kerstversiering
- `werk/`: schermafbeeldingen voor de galerie

Er is geen bouwstap. Three.js (r159) wordt geladen via jsDelivr en het lettertype Overpass via Google Fonts.

## Lokaal bekijken

```
python3 -m http.server
```

Open daarna http://localhost:8000.

## Aanpassen

De gebouwen, teksten en links staan bovenin `dorp.js`, in de lijst `PLEKKEN`.

## Seizoen en licht uitproberen

Bezoekers zien vanzelf het seizoen en het licht van dat moment. Houd het bord 'Webwijk' linksboven een seconde ingedrukt om de menu's voor seizoen en licht te tonen. Nog een keer ingedrukt houden verbergt ze weer.
