const pages = [
   
    "drones.html",
    "electricos.html",
    
    "filtros.html",
    "fotogrametria.html",
    "hidraulicos.html",
    "hyundai_excavadoras_grandes.html",
    "hyundai_excavadoras_med.html",
    "hyundai_miniexcavadora.html",
    
    "mantenimiento.html",
    "Maquinaria.html",
    "motor.html",
    
 
    "Repuestos.html"
    
];

const input = document.getElementById("searchInput");
const resultsBox = document.getElementById("searchResults");
const searchBtn = document.getElementById("searchBtn");

const normalize = text =>
    text
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

/* CACHE para no recargar páginas cada vez */
const pageCache = {};

/* BÚSQUEDA */
async function performSearch() {
    const query = normalize(input.value.trim());

    if (query.length < 2) {
        resultsBox.style.display = "none";
        return;
    }

    const words = query.split(/\s+/);
    resultsBox.innerHTML = "";

    let foundAny = false;

    for (const page of pages) {
        try {
            if (!pageCache[page]) {
                const res = await fetch(page);
                const html = await res.text();

                pageCache[page] = normalize(
                    html
                        .replace(/<script[\s\S]*?<\/script>/gi, "")
                        .replace(/<style[\s\S]*?<\/style>/gi, "")
                        .replace(/<[^>]+>/g, " ")
                );
            }

            const text = pageCache[page];
            const matches = words.every(word => text.includes(word));

            if (matches) {
                foundAny = true;

                const link = document.createElement("a");
                link.href = page;
                link.innerHTML = `
                    <strong>${page.replace(".html", "")}</strong>
                    <span>Coincidencias: ${words.join(", ")}</span>
                `;

                resultsBox.appendChild(link);
            }
        } catch (e) {
            console.warn("Error leyendo:", page);
        }
    }

    if (!foundAny) {
        resultsBox.innerHTML = `<div class="no-results">Sin resultados</div>`;
    }

    resultsBox.style.display = "block";
}

/* LIVE SEARCH */
let typingTimer;
input.addEventListener("input", () => {
    clearTimeout(typingTimer);
    typingTimer = setTimeout(performSearch, 250);
});

/* BOTÓN LUPA (opcional) */
searchBtn.addEventListener("click", performSearch);

/* Cerrar resultados al hacer click fuera */
document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-box")) {
        resultsBox.style.display = "none";
    }
});


const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

