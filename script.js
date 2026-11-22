// =========================================================
// SCRIPT.JS – lidt liv på siden
// =========================================================

// 1. Årstal i bunden (så det altid er det rigtige år)
document.getElementById("aar").textContent = new Date().getFullYear();

// 2. Vis nyhederne fra nyheder.js
//    På forsiden: kun de 3 nyeste. På nyhedssiden: alle.
function lavNyhed(nyhed) {
  const kort = document.createElement("article");
  kort.className = "nyhed";

  const dato = document.createElement("p");
  dato.className = "nyhed-dato";
  dato.textContent = nyhed.dato;

  const titel = document.createElement("h3");
  titel.textContent = nyhed.titel;

  const tekst = document.createElement("p");
  tekst.textContent = nyhed.tekst;

  kort.append(dato, titel, tekst);

  if (nyhed.link) {
    const link = document.createElement("a");
    link.href = nyhed.link;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = nyhed.linkTekst + " →";
    kort.append(link);
  }
  return kort;
}

const forside = document.getElementById("nyheder-forside");
if (forside) nyheder.slice(0, 3).forEach(n => forside.append(lavNyhed(n)));

const alle = document.getElementById("nyheder-alle");
if (alle) nyheder.forEach(n => alle.append(lavNyhed(n)));

// 3. Toplinjen får en lille skygge, når man har rullet ned
const toplinje = document.querySelector(".top");   // ("top" er et reserveret navn i browseren)
window.addEventListener("scroll", () => {
  toplinje.classList.toggle("rullet", window.scrollY > 10);
});
