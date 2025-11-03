let peliculas = [];
const URL_API = "https://japceibal.github.io/japflix_api/movies-data.json";
const lista = document.getElementById("lista");
const btnBuscar = document.getElementById("btnBuscar");

// Offcanvas de Bootstrap
const offcanvas = new bootstrap.Offcanvas(document.getElementById('offcanvasPelicula'));

document.addEventListener("DOMContentLoaded", async () => {
  try {
    const response = await fetch(URL_API);
    peliculas = await response.json();
  } catch (error) {
    console.error("Error al cargar las películas:", error);
  }
});

btnBuscar.addEventListener("click", () => {
  const termino = document.getElementById("inputBuscar").value.trim().toLowerCase();
  lista.innerHTML = "";

  if (termino === "") {
    lista.innerHTML = `<li class="list-group-item text-center text-danger">Por favor ingresa un texto para buscar.</li>`;
    return;
  }

  const filtradas = peliculas.filter(pelicula => {
    return (
      pelicula.title.toLowerCase().includes(termino) ||
      pelicula.genres.join(" ").toLowerCase().includes(termino) ||
      (pelicula.tagline && pelicula.tagline.toLowerCase().includes(termino)) ||
      (pelicula.overview && pelicula.overview.toLowerCase().includes(termino))
    );
  });

  if (filtradas.length === 0) {
    lista.innerHTML = `<li class="list-group-item text-center">No se encontraron resultados.</li>`;
    return;
  }

  filtradas.forEach(pelicula => {
    const li = document.createElement("li");
    li.classList.add("list-group-item", "bg-dark", "text-light", "border-secondary", "d-flex", "justify-content-between", "align-items-center", "py-3");
    li.innerHTML = `
      <div>
        <h5 class="mb-1">${pelicula.title}</h5>
        <p class="mb-1 text-muted fst-italic">${pelicula.tagline || ''}</p>
      </div>
      <div>${crearEstrellas(pelicula.vote_average)}</div>
    `;

    // Al hacer clic, abrimos el offcanvas con más detalles
    li.addEventListener("click", () => mostrarDetalles(pelicula));

    lista.appendChild(li);
  });
});

function crearEstrellas(vote_average) {
  const estrellas = Math.round(vote_average / 2);
  let html = "";
  for (let i = 1; i <= 5; i++) {
    html += `<span class="fa fa-star${i <= estrellas ? ' checked' : ''}"></span>`;
  }
  return html;
}

// Mostrar detalles de la película en el offcanvas
function mostrarDetalles(pelicula) {
  document.getElementById("offcanvasTitulo").innerText = pelicula.title;
  document.getElementById("offcanvasOverview").innerText = pelicula.overview;
  document.getElementById("offcanvasGenres").innerText = pelicula.genres.join(" - ");

  document.getElementById("movieYear").innerText = pelicula.release_date.split("-")[0];
  document.getElementById("movieRuntime").innerText = pelicula.runtime || "N/A";
  document.getElementById("movieBudget").innerText = pelicula.budget ? pelicula.budget.toLocaleString() : "N/A";
  document.getElementById("movieRevenue").innerText = pelicula.revenue ? pelicula.revenue.toLocaleString() : "N/A";

  // Abrir el offcanvas
  offcanvas.show();
}