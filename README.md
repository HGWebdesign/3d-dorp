# Webwijk

Webwijk is het speelse portfolio van HG Webdesign: een 3D-dorp in de stijl van Winterswijk, waarin elke website een eigen gebouw heeft. Een reiger loopt mee als gids.

## Bestanden

- `dorp.js`: het hele dorp: gebouwen, reiger, seizoenen, verlichting, kerstversiering en opmaak
- `index.html`: pagina om het dorp schermvullend te bekijken
- `werk/`: schermafbeeldingen voor de galerie en de beginbeelden (`begin-…`): per seizoen en met kerst, overdag en 's avonds. De website toont het juiste beginbeeld tot het dorp geladen is. Verandert het dorp zichtbaar, dan moeten ook deze beelden opnieuw gemaakt worden
- `tijdreis/`: de tijdreis waar de trein van Webwijk naartoe rijdt (zie onder)
- `reigerhero/`: de vissende reiger bovenaan de homepage (zie onder)

## Op de website

Het dorp staat op https://www.hgwebdesign.nl/portfolio-hg-webdesign in een blok met `data-webwijk`. Dat blok is afgeschermd (shadow DOM), zodat de opmaak van de website en die van het dorp elkaar niet raken. De website laadt een vaste versie via jsDelivr. Na een wijziging hier moet het versienummer in Webflow dus ook worden aangepast.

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

## Tijdreis

De trein op het station rijdt naar https://www.hgwebdesign.nl/webflow-webpages/tijdlijn-webdesign#instappen. Daar gaat de reis verder: een rit met uitzicht, station Webtijd en negen zwevende eilanden. Op elk eiland staat dezelfde bakkerswebsite, gemaakt zoals dat in dat jaar ging.

- `tijdreis/tijdreis.js`: de hele tijdreis, met opmaak. De teksten staan in de lijst `HALTES`
- `tijdreis/index.html`: pagina om de tijdreis schermvullend te bekijken. Achter het adres kan `#station` of een jaar, zoals `#1996`
- `tijdreis/begin.webp` en `tijdreis/begin-telefoon.webp`: het beginbeeld op de website

De tijdlijnpagina heeft een blok met `data-tijdreis`. Ook dit blok is afgeschermd en laadt een vaste versie met een controlecode (sha384). Na een wijziging moeten in Webflow dus het versienummer én de controlecode mee.

## Vissende reiger

Bovenaan https://www.hgwebdesign.nl loopt een reiger door het water. Hij zoekt vissen, vangt er één en eet hem op. 's Nachts (echte zon in Winterswijk) slaapt hij op een nest in een knotwilg, terwijl vissen en kikkers zwemmen en wolken voor de volle maan trekken. De zonstand (`held.hgZon`) staat in de embed op de pagina; `#dag`, `#schemer`, `#avond` of `#nacht` achter het adres laat dat moment zien. De maan is getekend naar de echte maankaart (`ZEE` en `KR`, in lengte en breedte). Twee baarsjes zwemmen mee (`baars` en `baarsPlek`). Alle vissen zwemmen over de hele breedte en soms even uit beeld (`baan`); hoe vaak per ronde hangt af van de breedte van het scherm. Alles is WebGL zonder bibliotheek of afbeeldingen.

- `reigerhero/visser.js`: de leesbare code. Bovenaan staan de tijden en de houdingen
- `reigerhero/visser-klein.js`: dezelfde code, verkleind. De website laadt hiervan een kopie uit de Webflow-assets (hg-vissende-reiger-9.js), omdat het via jsDelivr op een telefoon niet laadde (oorzaak onbekend; Webwijk en de tijdreis laden daar wel via jsDelivr) (gebruik geen naam op `.min.js`: jsDelivr maakt daar een eigen versie van en dan klopt de controlecode niet)

Verkleinen: `npx terser@5 visser.js -c passes=2 -m --comments false -o visser-klein.js`. Ook hier staan in Webflow een vast versienummer en een controlecode (sha384), die na een wijziging allebei mee moeten.
