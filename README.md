# Kaija Rintala-Paasonen – etusivuluonnos

Paikallinen, julkaisematon luonnos. Lomake ei lähetä eikä tallenna mitään.

## Käynnistys

Vaatii Node.js 18 tai uudemman.

```bash
npm install
npm run dev        # kehityspalvelin: http://127.0.0.1:5173/
```

Valmiin version esikatselu:

```bash
npm run build      # tyyppitarkistus + build kansioon dist/
npm run preview    # http://127.0.0.1:4173/
```

`npm run build` tuottaa kansion `dist/` (ei versionhallinnassa). Sen voi avata millä tahansa staattisella palvelimella,
esim. `npx serve dist` tai `python3 -m http.server -d dist 8080`. Suoraan tiedostona (file://)
avattuna teksti ja kuvat näkyvät, mutta fontit, mobiilivalikko ja lomakkeen tarkistus eivät toimi.

## Rakenne

- `index.html` – koko sivun sisältö ja rakenne
- `src/styles.css` – värit, typografia ja taitto (tokenit tiedoston alussa)
- `src/main.ts` – mobiilivalikko, tarinan ilmestyminen ja lomakkeen tarkistus
- `public/kuvat/` – optimoidut kuvat (webp + jpg)
- `DESIGN.md` – suunnittelupäätökset
- `MATERIAALIMUISTIO.md` – lähteet, kuvat ja käyttöoikeudet, puuttuvat tiedot

Riippuvuudet: Vite, TypeScript ja kaksi fonttipakettia (@fontsource). Ei UI-kirjastoa.

## Julkaisu GitHub Pagesiin

`.github/workflows/pages.yml` buildaa sivun ja julkaisee sen jokaisesta `main`-haaran pushista.
Pagesin buildissa polut kirjoitetaan alipolkuun `/kaijasivusto/` (ympäristömuuttuja `BASE_PATH`).
Sivulla on `noindex`, joten hakukoneet eivät indeksoi luonnosta.

Käyttöönotto kerran: Settings → Pages → Build and deployment → Source: **GitHub Actions**.
Osoite: https://aatosniinikoski-cloud.github.io/kaijasivusto/
