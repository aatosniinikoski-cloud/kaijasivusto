# Suunnittelupäätökset

## Lähtökohta
Kävijän pitää ymmärtää heti, kuka Kaija on, mitä hän tekee ja miten aikaa pyydetään. Suvun tarina
on Kaijan oma toive ja sivun persoonallisin osa. Se ei kuitenkaan saa hämärtää sitä, että nykyinen
palvelu on fysioterapiaa ja kuntoutusta.

## Rakenne ja perustelut (versio 2)
1. **Aloitus (lämmin pellava, v4):** nimi, ammatti, "Yksilöfysioterapiaa ja kuntoutusta" lihavoituna,
   Pyydä aikaa + Katso palvelut. Oikealla Kaijan harjoituskuva (enintään 380 px). Tausta on liukuma
   pellavasta (#f2e7d4) lämpimään hiekkaan (#e7d5b8). Kuvan takana on heikko metsänvalo, ja pinnassa on
   hienojakoinen paperin rae. "Kolme sukupolvea" on suora viiva: vaakasuora työpöydällä, pystysuora mobiilissa.
   Palava kipinä kulkee viivaa pitkin 7 sekunnissa, ja jokainen piste syttyy hehkumaan, kun kipinä saavuttaa sen.
   Hehku pysyy hetken ja hiipuu, ja koko kierros kestää 10 s. Animaatio on toteutettu Web Animations
   API:lla (transform/opacity sekä pisteiden väri ja varjo). Se pysähtyy, kun aloitus ei ole näkyvissä.
   Vähennetyllä liikkeellä viiva näkyy valmiiksi palaneena ja Nyt-piste hehkuu hillitysti.
2. **Suvun tarina (lämmin tumma):** lyhyt ja ehjä minämuotoinen teksti: isän äiti, isä, Kaija.
   Arkistokuva 02 on tekstin vieressä kehystettynä omana kuvanaan, ei taustana, koska tarkkuus on vain 640 px.
3. **Minusta (vaalea):** paluu nykypäivään. Työpöydällä kuva on tekstin rinnalla, mobiilissa
   heti otsikon jälkeen. Kuva rajattu 4:5 alhaalta, kasvot ylhäällä luontevasti.
4. **Palvelut:** yksilöfysioterapia ensin ja isoimpana, muut kevyenä listana.
5. **Näin sovimme ajan + lomake.** Ei puhelinnumeroa tässä versiossa.
6. **Alatunniste:** nimi, tapaamispaikka sovitaan erikseen.

## Visuaalinen järjestelmä
- **Värit:** historia = lämmin tumma ruskea #221912 / #3a2a1c (triptyykin varjot), vaalea #f3ebd9
  (puukuvituksen kontrasti), metsän valo #d2ad6e korostuksena. Nykyhetki = paperi #f6f1e6,
  muste #221e1a, kuparinruskea #7d3d20 (triptyykin kehys, tummennettu, jotta kontrasti riittää lämpimällä pohjalla) painikkeissa ja linkeissä.
  Violetti ja voimakas oranssi on jätetty pois.
- **Typografia:** Spectral (otsikot, aikamerkinnät) ja Atkinson Hyperlegible (leipäteksti, 18 px).
  Atkinson on tehty heikkonäköisille, ja se valittiin, koska kohderyhmään kuuluu ikääntyneitä.
  Fontit tulevat paikallisista tiedostoista.
- **Ei:** liukuväripalloja, lasikortteja, ikonirivejä, kolmen kortin ruudukkoa, keksittyjä lukuja.
- **Liike:** tarinaosio ilmestyy kerran (600 ms, ease-out). Ilman JavaScriptiä ja
  prefers-reduced-motion-asetuksella kaikki näkyy heti.

## Kontrastit (WCAG AA ≥ 4.5:1)
muste/paperi 14.6 · kupari/paperi 6.3 · valkoinen/kuparipainike 7.1 · harmaa/paperi-2 6.2 ·
vaalea/tumma ruskea 14.6 · vaalea harmaa/tumma 8.7 · metsän valo/tumma 8.2
