// =========================================================
// REJSE.JS – det interaktive Kina-kort
//
// Vil du tilføje eller ændre et sted? Ret listen "steder" herunder.
//   lon/lat = stedets placering på kortet (længde- og breddegrad)
//   type    = "video" eller "billede"
// =========================================================

const steder = [
  {
    navn: "Guangxi",
    sted: "Vestlige Guangxi",
    lon: 106.4, lat: 23.1,
    titel: "Aftensmad i en lille landsby på 200 indbyggere i det vestlige Guangxi",
    tekst: "Lærte et simpelt drukspil, hvor man skal drikke hvis modstanderen gætter det samlede antal fingre rigtigt - jeg tabte stort.",
    type: "video", fil: "rejse/guangxi.mp4", plakat: "rejse/guangxi-plakat.jpg"
  },
  {
    navn: "Sichuan",
    sted: "Litang · Sichuan",
    lon: 100.3, lat: 30.0,
    titel: "Over 4.000 meter oppe",
    tekst: "På højsletten i Litang er luften tynd og yakkerne mange. De var ikke spor imponerede over den forpustede dansker.",
    type: "video", fil: "rejse/sichuan.mp4", plakat: "rejse/sichuan-plakat.jpg"
  },
  {
    navn: "Xinjiang",
    sted: "Xinjiang",
    lon: 87.6, lat: 42.5,
    titel: "Røde bjerge fra luften - en anden side af den berygtede Xinjiang-provins",
    tekst: "Kinas største region føles næsten som et andet land.",
    type: "video", fil: "rejse/xinjiang.mp4", plakat: "rejse/xinjiang-plakat.jpg"
  },
  {
    navn: "Shaanxi",
    sted: "Shaanxi",
    lon: 109.5, lat: 36.6,
    titel: "Historietime i Shaanxi",
    tekst: "Her er partiets fortid stadig en vigtig del af fortællingen om Kina i dag. Jeg gav honnør – kan I genkende kammeraten på billedet?",
    type: "billede", fil: "rejse/shaanxi.jpg"
  },
  {
    navn: "Beijing",
    sted: "Uden for Beijing",
    lon: 116.9, lat: 40.5,
    titel: "Muren. Den lange af slagsen.",
    tekst: "Jeg gik et godt stykke af Den Kinesiske Mur – men ikke det hele. Det har vist ingen gjort på en eftermiddag.",
    type: "billede", fil: "rejse/beijing.jpg"
  }
];

// ---------------------------------------------------------
// 1. Tegn kortet
// ---------------------------------------------------------
const B = 600, H = 480;   // kortets størrelse (bredde × højde)
const svg = document.getElementById("kina-kort");
svg.setAttribute("viewBox", `0 0 ${B} ${H}`);

// "Projektionen" laver jordens runde overflade om til en flad tegning
const projektion = d3.geoConicEqualArea()
  .parallels([25, 47])
  .rotate([-105, 0]);

fetch("https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-50m.json")
  .then(svar => svar.json())
  .then(verden => {
    const lande = topojson.feature(verden, verden.objects.countries).features;
    const kina = lande.find(land => land.id === "156");

    projektion.fitExtent([[16, 16], [B - 16, H - 16]], kina);
    const tegn = d3.geoPath(projektion);

    let html = "";
    lande.forEach(land => {
      if (land !== kina) html += `<path class="nabo" d="${tegn(land)}"/>`;
    });
    html += `<path class="kina" d="${tegn(kina)}"/>`;
    svg.innerHTML = html;

    placerKnapper();
  })
  .catch(() => {
    // Hvis kortet ikke kan hentes, viser vi stadig stederne
    projektion.fitExtent([[16, 16], [B - 16, H - 16]],
      { type: "Feature", geometry: { type: "Polygon", coordinates: [[[73, 18], [135, 18], [135, 54], [73, 54], [73, 18]]] } });
    placerKnapper();
  });

// ---------------------------------------------------------
// 2. Sæt en klikbar prik på hvert sted
// ---------------------------------------------------------
const knapBoks = document.getElementById("kort-knapper");

function placerKnapper() {
  knapBoks.innerHTML = "";
  steder.forEach((sted, nummer) => {
    const [x, y] = projektion([sted.lon, sted.lat]);
    const knap = document.createElement("button");
    knap.type = "button";
    knap.className = "prik";
    knap.style.left = (x / B * 100) + "%";
    knap.style.top = (y / H * 100) + "%";
    knap.innerHTML = `<span class="prik-navn">${sted.navn}</span>`;
    knap.setAttribute("aria-label", "Vis " + sted.navn);
    knap.addEventListener("click", () => visSted(nummer));
    knapBoks.append(knap);
  });
  visSted(0);
}

// ---------------------------------------------------------
// 3. Vis et sted i kortet ved siden af
// ---------------------------------------------------------
let aktiv = 0;

function visSted(nummer) {
  aktiv = (nummer + steder.length) % steder.length;   // så man kan gå "rundt"
  const sted = steder[aktiv];

  document.querySelectorAll(".prik").forEach((p, i) => p.classList.toggle("valgt", i === aktiv));

  const medie = document.getElementById("highlight-medie");
  if (sted.type === "video") {
    medie.innerHTML = `<video src="${sted.fil}" poster="${sted.plakat}" autoplay muted loop playsinline controls></video>`;
  } else {
    medie.innerHTML = `<img src="${sted.fil}" alt="${sted.titel}">`;
  }

  document.getElementById("highlight-sted").textContent = sted.sted;
  document.getElementById("highlight-titel").textContent = sted.titel;
  document.getElementById("highlight-tekst").textContent = sted.tekst;
  document.getElementById("highlight-nr").textContent = `${aktiv + 1} / ${steder.length}`;
}

document.getElementById("forrige").addEventListener("click", () => visSted(aktiv - 1));
document.getElementById("naeste").addEventListener("click", () => visSted(aktiv + 1));
