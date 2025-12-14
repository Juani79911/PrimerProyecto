document.addEventListener("DOMContentLoaded", () => {
    const usuario = JSON.parse(localStorage.getItem("usuarioLogueado"));

    const usuarioLi = document.querySelector(".usuario"); // li completo
    const biblotecaLi = document.querySelector('a[href="./pagina.html"]')?.parentElement; // li de Bibloteca
    const accederLi = document.querySelector(".acceder"); // Link "Acceder"
    const navbar = document.querySelector(".navbar ul");

    if (usuario) {
        // Mostrar usuario y bibloteca
        if (usuarioLi) usuarioLi.style.display = "block";
        if (biblotecaLi) biblotecaLi.style.display = "block";

        // Cambiamos el texto del link principal (izquierda)
        if (usuarioLi && usuarioLi.querySelector("a")) usuarioLi.querySelector("a").textContent = usuario.nombre;

        // Ocultamos "Acceder"
        if (accederLi) accederLi.style.display = "none";

        // Creamos un li a la derecha con solo "Cerrar sesión"
        const usuarioDerechaLi = document.createElement("li");
        usuarioDerechaLi.classList.add("usuario-derecha", "dropdown");
        usuarioDerechaLi.style.marginLeft = "auto";

        const linkDerecha = document.createElement("a");
        linkDerecha.textContent = usuario.nombre;
        linkDerecha.href = "#";

        const submenuDerecha = document.createElement("ul");
        submenuDerecha.classList.add("submenu");

        const cerrarSesionLi = document.createElement("li");
        const cerrarSesionLink = document.createElement("a");
        cerrarSesionLink.textContent = "Cerrar sesión";
        cerrarSesionLink.href = "#";
        cerrarSesionLink.addEventListener("click", () => {
            localStorage.removeItem("usuarioLogueado");
            window.location.reload();
        });

        cerrarSesionLi.appendChild(cerrarSesionLink);
        submenuDerecha.appendChild(cerrarSesionLi);
        usuarioDerechaLi.appendChild(linkDerecha);
        usuarioDerechaLi.appendChild(submenuDerecha);

        if (navbar) navbar.appendChild(usuarioDerechaLi);

    } else {
        // Ocultar usuario y bibloteca
        if (usuarioLi) usuarioLi.style.display = "none";
        if (biblotecaLi) biblotecaLi.style.display = "none";

        // Mostrar "Acceder"
        if (accederLi) accederLi.style.display = "block";
    }

    // ===== Dropdowns =====
    const dropdowns = document.querySelectorAll(".navbar .dropdown > a");
    dropdowns.forEach(link => {
        link.addEventListener("click", e => {
            e.preventDefault();
            const parent = link.parentElement;
            document.querySelectorAll(".navbar .dropdown").forEach(item => {
                if (item !== parent) item.classList.remove("active");
            });
            parent.classList.toggle("active");
        });
    });
});

// ===== Código de modal/juegos protegido para evitar errores en páginas sin esos elementos =====
(function(){
    const juegos = document.querySelectorAll(".juego");
    const modal = document.getElementById("modalJuego");

    if (!modal || !juegos) return; // si no hay modal/juegos, salimos

    const modalImagen = document.getElementById("modalImagen");
    const modalNombre = document.getElementById("modalNombre");
    const modalCategorias = document.getElementById("modalCategorias");
    const modalDescripcion = document.getElementById("modalDescripcion");
    const modalPrecio = document.getElementById("modalPrecio");
    const modalComprar = document.getElementById("modalComprar");
    const modalCerrar = document.querySelector(".cerrar");

    juegos.forEach(juego => {
        juego.addEventListener("click", () => {
            // Datos del juego desde data-atributos
            const nombre = juego.dataset.nombre;
            const precio = juego.dataset.precio;
            const link = juego.dataset.link;
            const descripcion = juego.dataset.descripcion;
            const categorias = juego.dataset.categorias || "";
            const imgEl = juego.querySelector("img");
            const img = imgEl ? imgEl.src : "";

            // Cargar datos en el modal (comprobando existencia)
            if (modalImagen) {
                modalImagen.src = img;
                modalImagen.alt = `Imagen de ${nombre}`; // accesibilidad: alt dinámico
            }
            if (modalNombre) modalNombre.textContent = nombre;
            if (modalCategorias) {
                modalCategorias.innerHTML = ""; // limpiar antes
                categorias.split(",").forEach(cat => {
                    if (cat.trim().length === 0) return;
                    const span = document.createElement("span");
                    span.textContent = cat.trim();
                    modalCategorias.appendChild(span);
                });
            }
            if (modalDescripcion) modalDescripcion.textContent = descripcion;
            if (modalPrecio) modalPrecio.textContent = precio;

            // Acción dinámica del botón
            if (modalComprar) {
                modalComprar.textContent = precio === "Gratis" ? "Jugar ahora" : "Añadir al carro";
                modalComprar.onclick = () => {
                    if (precio === "Gratis") {
                        alert(`Has agregado ${nombre} a tu biblioteca`);
                    } else {
                        // agregar al carrito y redirigir al carrito
                        addToCart({
                            nombre: nombre,
                            precio: precio,
                            img: img,
                            link: link || ''
                        });
                    }
                };
            }

            // Abrir modal
            modal.classList.add("show");

            // ===== Reseñas por juego (dentro del modal) =====
            (function(){
                const REV_PREFIX = 'reviews_';
                let currentGameKey = null;

                function sanitizeKey(name) {
                    return REV_PREFIX + encodeURIComponent(String(name).trim().toLowerCase().replace(/\s+/g, '_'));
                }

                function loadReviewsFor(key) {
                    try {
                        return JSON.parse(localStorage.getItem(key)) || [];
                    } catch {
                        return [];
                    }
                }

                function saveReviewsFor(key, list) {
                    localStorage.setItem(key, JSON.stringify(list));
                }

                function createReviewCardHTML(r) {
                    const name = escapeHtml(r.name || 'Anónimo');
                    const text = escapeHtml(r.text || '');
                    const ratingStars = '★'.repeat(Number(r.rating)||0);
                    const initials = (r.name || 'U').trim().charAt(0).toUpperCase();
                    return `
                      <div class="modal-review-card">
                        <div class="review-top">
                          <div class="review-avatar">${initials}</div>
                          <div class="review-name">${name}</div>
                          <div class="review-rating">${ratingStars}</div>
                        </div>
                        <div class="review-text">${text}</div>
                      </div>
                    `;
                }

                function escapeHtml(s) {
                    return String(s).replace(/[&<>"']/g, function(m){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]; });
                }

                function renderModalReviews(gameName) {
                    if (!gameName) return;
                    const key = sanitizeKey(gameName);
                    currentGameKey = key;
                    const container = document.getElementById('modalReviewsList');
                    if (!container) return;
                    const list = loadReviewsFor(key);
                    container.innerHTML = '';
                    if (!list.length) {
                        container.innerHTML = '<div class="modal-review-empty">Aún no hay reseñas. Sé el primero.</div>';
                        return;
                    }
                    // mostrar más recientes primero
                    list.slice().reverse().forEach(r => {
                        container.insertAdjacentHTML('beforeend', createReviewCardHTML(r));
                    });
                }

                // Manejo del envío del formulario dentro del modal
                const form = document.getElementById('modalReviewForm');
                if (form) {
                    form.addEventListener('submit', function(e){
                        e.preventDefault();
                        const name = document.getElementById('modalReviewName')?.value?.trim() || 'Anónimo';
                        const rating = document.getElementById('modalReviewRating')?.value;
                        const text = document.getElementById('modalReviewText')?.value?.trim();

                        const status = document.getElementById('modalReviewStatus');

                        if (!currentGameKey) {
                            if (status) { status.textContent = 'Abre un juego para reseñar.'; status.style.color = '#ffb7b7'; }
                            return;
                        }
                        if (!rating || !text) {
                            if (status) { status.textContent = 'Completa la valoración y el texto.'; status.style.color = '#ffb7b7'; }
                            return;
                        }

                        const list = loadReviewsFor(currentGameKey);
                        list.push({ name, rating: Number(rating), text });
                        saveReviewsFor(currentGameKey, list);

                        form.reset();
                        if (status) { status.textContent = 'Reseña publicada.'; status.style.color = '#b7ffb7'; }

                        renderModalReviews(decodeURIComponent(currentGameKey.replace(/^reviews_/, '')).replace(/_/g,' '));
                    });
                }

                // Exponer la función para que el código que abre el modal la llame.
                window.renderModalReviews = renderModalReviews;
            })();

            // Llamar a la función para renderizar reseñas del juego
            renderModalReviews(nombre);
        });
    });

    // Cerrar modal (comprobando existencia de elementos)
    if (modalCerrar) modalCerrar.addEventListener("click", () => modal.classList.remove("show"));
    modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.classList.remove("show");
    });
})();

// ===== Menú hamburguesa (comprobando existencia) =====
(function(){
  const menu = document.getElementById('menu');
  const toggle = document.getElementById('hamburguesa');
  if (!menu || !toggle) return;
  toggle.addEventListener('click', () => {
    menu.classList.toggle('activo');
  });
})();

// ===== Gestión del carrito (localStorage) =====
function getCart() {
  try {
    return JSON.parse(localStorage.getItem("cartItems")) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem("cartItems", JSON.stringify(cart));
}

function addToCart(item) {
  const cart = getCart();
  // evitar duplicados exactos: sumar otro registro
  cart.push(item);
  saveCart(cart);
  updateCartCount();
  // redirigir al carrito para completar la compra
  window.location.href = './cart.html';
}

function updateCartCount() {
  const count = getCart().length;
  const el = document.getElementById('cartCount');
  if (el) el.textContent = String(count);
}

// Llamar updateCartCount al cargar
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
});


