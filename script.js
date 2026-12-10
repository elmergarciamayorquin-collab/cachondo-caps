// ===== Configuración =====
const TIENDA = "cachondos-Caps";
const WHATSAPP = "526951102022"; // +52 695 110 2022 (solo números, con código de país)

// Catálogo estático (para GitHub Pages). Para agregar precio: pon precio: "$45"
// Para ocultar una gorra: bórrala de la lista o ponle activo: false
const TALLAS = ["6 7/8","7","7 1/8","7 1/4","7 3/8","7 1/2","7 5/8","7 3/4","7 7/8","8"];

const GORRAS = [
  { id: 1, nombre: "Cupidos rojo",          descripcion: "Roja con cupidos bordados en blanco.",      color: "roja",  foto: "img/cupido-rojo.jpg",         precio: "", activo: true },
  { id: 2, nombre: "Caballo dorado",        descripcion: "Negra con caballo y letras en dorado.",     color: "negra", foto: "img/caballo-dorado.png",      precio: "", activo: true },
  { id: 3, nombre: "Yankees Subway Series", descripcion: "Azul marino con detalles y pin.",           color: "azul",  foto: "img/subway-series.jpg",       precio: "", activo: true },
  { id: 4, nombre: "Yankees World Series",  descripcion: "Roja con parche World Series.",             color: "roja",  foto: "img/yankees-world-series.jpg",precio: "", activo: true },
  { id: 5, nombre: "Negra letras grandes",  descripcion: "Negra con letras blancas estilo graffiti.", color: "negra", foto: "img/negra-graffiti.jpg",      precio: "", activo: true },
  { id: 6, nombre: "Yankees roja clásica",  descripcion: "La roja de siempre con logo NY blanco.",    color: "roja",  foto: "img/yankees-clasica.jpg",     precio: "", activo: true }
];

// ===== Utilidades =====
const grid = document.getElementById("grid");
const toast = document.getElementById("toast");
let toastTimer;

function avisar(texto) {
  toast.textContent = texto;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2500);
}

function escapar(t) {
  const d = document.createElement("div");
  d.textContent = t ?? "";
  return d.innerHTML;
}

function enlaceWhatsApp(mensaje) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
}

function mensajePedido(gorra, talla) {
  return (
    `Hola ${TIENDA} 👋\n` +
    `Quiero pedir esta gorra:\n\n` +
    `• Modelo: ${gorra.nombre}\n` +
    `• Talla: ${talla}\n\n` +
    `¿La tienen disponible?`
  );
}

// ===== Dibujar el catálogo =====
function crearTarjeta(gorra, tallas) {
  const art = document.createElement("article");
  art.className = "gorra";
  art.dataset.color = gorra.color;

  const opciones = tallas.map(t => `<option value="${escapar(t)}">${escapar(t)}</option>`).join("");
  const precio = gorra.precio ? `<p class="precio">${escapar(gorra.precio)}</p>` : "";

  art.innerHTML = `
    <div class="gorra-foto">
      <img src="${escapar(gorra.foto)}" alt="Gorra ${escapar(gorra.nombre)}" loading="lazy">
    </div>
    <h3>${escapar(gorra.nombre)}</h3>
    <p class="desc">${escapar(gorra.descripcion)}</p>
    ${precio}
    <div class="gorra-pedido">
      <select aria-label="Talla de ${escapar(gorra.nombre)}">${opciones}</select>
      <button type="button" class="btn">Pedir por WhatsApp</button>
    </div>
  `;

  const select = art.querySelector("select");
  art.querySelector("button").addEventListener("click", () => {
    const url = enlaceWhatsApp(mensajePedido(gorra, select.value));
    avisar(`Abriendo WhatsApp: ${gorra.nombre}, talla ${select.value}`);
    window.open(url, "_blank", "noopener");
  });

  return art;
}

function cargarCatalogo() {
  grid.innerHTML = "";
  GORRAS.filter(g => g.activo).forEach(g => grid.appendChild(crearTarjeta(g, TALLAS)));
}

cargarCatalogo();

// ===== Filtros por color =====
document.querySelectorAll(".chip").forEach(chip => {
  chip.addEventListener("click", () => {
    document.querySelector(".chip.activo").classList.remove("activo");
    chip.classList.add("activo");

    const filtro = chip.dataset.filtro;
    grid.querySelectorAll(".gorra").forEach(tarjeta => {
      tarjeta.hidden = filtro !== "todas" && tarjeta.dataset.color !== filtro;
    });
  });
});

// ===== Enlace de contacto del pie =====
document.getElementById("contacto-link").href =
  enlaceWhatsApp(`Hola ${TIENDA} 👋 Quisiera más información.`);
