// =========================================================
// SCRIPT.JS – lidt liv på siden
// =========================================================

// 1. Årstal i bunden (så det altid er det rigtige år)
document.getElementById("aar").textContent = new Date().getFullYear();

// 2. "Du er her": marker den station i metrolinjen, man er ved lige nu.
//    En "IntersectionObserver" holder øje med, hvilken sektion der er på skærmen.
const links = document.querySelectorAll(".metro-linje a");

const vagt = new IntersectionObserver(sektioner => {
  sektioner.forEach(sektion => {
    if (sektion.isIntersecting) {
      links.forEach(link => {
        link.classList.toggle("her", link.getAttribute("href") === "#" + sektion.target.id);
      });
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });   // tæller, når sektionen er midt på skærmen

document.querySelectorAll(".station").forEach(station => vagt.observe(station));
