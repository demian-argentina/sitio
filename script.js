/* =====================================================================
   PORTAFOLIO PROFESIONAL DOCENTE - INTERACCIONES
   ---------------------------------------------------------------------
   Este archivo no necesita ser editado para cambiar tu información.
   Funciones:
   1. Menú desplegable en celulares
   2. Sombra del encabezado y botón "subir" al desplazarse
   3. Resaltado del enlace de la sección actual (solo en la página de inicio)
   4. Animación de aparición de elementos
   5. Año automático en el pie de página
   6. Carrusel de imágenes (página de experiencia laboral)
   7. Carrusel de logos de programas (habilidades técnicas)
   ===================================================================== */

(function () {
  "use strict";

  // Avisa al CSS que JavaScript está activo (las animaciones solo se aplican así)
  document.documentElement.classList.add("con-js");

  /* -------------------------------------------------------------------
     REFERENCIAS A ELEMENTOS DE LA PÁGINA
     ------------------------------------------------------------------- */
  var encabezado = document.getElementById("encabezado-sitio");
  var botonMenu = document.getElementById("boton-menu");
  var menuPrincipal = document.getElementById("menu-principal");
  var botonSubir = document.getElementById("boton-subir");
  var enlacesMenu = document.querySelectorAll(".menu-principal__enlace");

  /* -------------------------------------------------------------------
     1. MENÚ DESPLEGABLE EN CELULARES
     ------------------------------------------------------------------- */
  function cerrarMenu() {
    menuPrincipal.classList.remove("menu-principal--abierto");
    botonMenu.setAttribute("aria-expanded", "false");
    botonMenu.setAttribute("aria-label", "Abrir menú");
  }

  botonMenu.addEventListener("click", function () {
    var estaAbierto = menuPrincipal.classList.toggle("menu-principal--abierto");
    botonMenu.setAttribute("aria-expanded", estaAbierto ? "true" : "false");
    botonMenu.setAttribute("aria-label", estaAbierto ? "Cerrar menú" : "Abrir menú");
  });

  // Cierra el menú al elegir una opción
  enlacesMenu.forEach(function (enlace) {
    enlace.addEventListener("click", cerrarMenu);
  });

  // Cierra el menú con la tecla Escape
  document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape") {
      cerrarMenu();
    }
  });

  /* -------------------------------------------------------------------
     2. SOMBRA DEL ENCABEZADO Y BOTÓN "SUBIR"
     ------------------------------------------------------------------- */
  function alDesplazar() {
    var posicion = window.scrollY || document.documentElement.scrollTop;
    encabezado.classList.toggle("encabezado-sitio--con-sombra", posicion > 10);
    botonSubir.classList.toggle("boton-subir--visible", posicion > 500);
  }
  window.addEventListener("scroll", alDesplazar, { passive: true });
  alDesplazar();

  /* -------------------------------------------------------------------
     3. RESALTADO DEL ENLACE DE LA SECCIÓN ACTUAL
     ------------------------------------------------------------------- */
  var secciones = document.querySelectorAll("main section[id]");

  function marcarSeccionActiva() {
    var posicion = (window.scrollY || document.documentElement.scrollTop) + 140;
    var idActual = "inicio";

    secciones.forEach(function (seccion) {
      if (seccion.offsetTop <= posicion) {
        idActual = seccion.id;
      }
    });

    // Si se llegó al final de la página, se marca la última sección
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
      idActual = secciones[secciones.length - 1].id;
    }

    enlacesMenu.forEach(function (enlace) {
      var coincide = enlace.getAttribute("href") === "#" + idActual;
      enlace.classList.toggle("menu-principal__enlace--activo", coincide);
    });
  }
  // En la página de experiencia el enlace activo ya viene marcado en el HTML
  if (document.body.dataset.pagina !== "experiencia") {
    window.addEventListener("scroll", marcarSeccionActiva, { passive: true });
    window.addEventListener("resize", marcarSeccionActiva);
    marcarSeccionActiva();
  }

  /* -------------------------------------------------------------------
     4. ANIMACIÓN DE APARICIÓN
     Los elementos elegidos aparecen suavemente al entrar en pantalla.
     ------------------------------------------------------------------- */
  var elementosAnimados = document.querySelectorAll(
    ".seccion__encabezado, .bloque-info, .habilidades, .tarjeta-colegio, .contacto-lista__item, .presentacion__foto, .presentacion__texto"
  );

  elementosAnimados.forEach(function (elemento) {
    elemento.classList.add("aparecer");
  });

  if ("IntersectionObserver" in window) {
    var observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visible");
          observador.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.12 });

    elementosAnimados.forEach(function (elemento) {
      observador.observe(elemento);
    });
  } else {
    // Navegadores muy antiguos: se muestra todo sin animación
    elementosAnimados.forEach(function (elemento) {
      elemento.classList.add("visible");
    });
  }

  /* -------------------------------------------------------------------
     5. AÑO AUTOMÁTICO EN EL PIE DE PÁGINA
     ------------------------------------------------------------------- */
  var anio = document.getElementById("anio-actual");
  if (anio) {
    anio.textContent = new Date().getFullYear();
  }

  /* -------------------------------------------------------------------
     6. CARRUSEL DE IMÁGENES
     Agregar o quitar imágenes en el HTML no requiere tocar este código.
     ------------------------------------------------------------------- */
  var sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function iniciarCarrusel(carrusel) {
    var pista = carrusel.querySelector(".carrusel__pista");
    var imagenes = pista.querySelectorAll(".carrusel__slide");
    var botonAnterior = carrusel.querySelector(".carrusel__boton--anterior");
    var botonSiguiente = carrusel.querySelector(".carrusel__boton--siguiente");
    var contenedorPuntos = carrusel.querySelector(".carrusel__puntos");
    var total = imagenes.length;
    var puntos = [];
    var temporizador = null;

    // Con una sola imagen no hacen falta controles
    if (total < 2) {
      botonAnterior.hidden = true;
      botonSiguiente.hidden = true;
      return;
    }

    // Imagen que se está viendo (según cuánto se desplazó la pista)
    function indiceActual() {
      return Math.round(pista.scrollLeft / pista.clientWidth);
    }

    // Desplaza hasta la imagen indicada (vuelve al inicio o al final si se pasa)
    function irA(indice) {
      var destino = (indice + total) % total;
      pista.scrollTo({
        left: destino * pista.clientWidth,
        behavior: sinMovimiento ? "auto" : "smooth"
      });
    }

    // Crea un punto indicador por cada imagen
    imagenes.forEach(function (_, i) {
      var punto = document.createElement("button");
      punto.type = "button";
      punto.className = "carrusel__punto";
      punto.setAttribute("aria-label", "Ir a la imagen " + (i + 1) + " de " + total);
      punto.addEventListener("click", function () { irA(i); });
      contenedorPuntos.appendChild(punto);
      puntos.push(punto);
    });

    function actualizarPuntos() {
      var actual = indiceActual();
      puntos.forEach(function (punto, i) {
        punto.classList.toggle("carrusel__punto--activo", i === actual);
        if (i === actual) {
          punto.setAttribute("aria-current", "true");
        } else {
          punto.removeAttribute("aria-current");
        }
      });
    }

    botonAnterior.addEventListener("click", function () { irA(indiceActual() - 1); });
    botonSiguiente.addEventListener("click", function () { irA(indiceActual() + 1); });
    pista.addEventListener("scroll", actualizarPuntos, { passive: true });
    window.addEventListener("resize", function () { irA(indiceActual()); });

    // Teclas ← y → cuando el carrusel tiene el foco
    pista.addEventListener("keydown", function (evento) {
      if (evento.key === "ArrowLeft") { evento.preventDefault(); irA(indiceActual() - 1); }
      if (evento.key === "ArrowRight") { evento.preventDefault(); irA(indiceActual() + 1); }
    });

    // Avance automático (opcional, se controla con data-autoplay en el HTML)
    var intervalo = parseInt(carrusel.dataset.autoplay, 10);
    if (intervalo > 0 && !sinMovimiento) {
      var iniciarAvance = function () {
        detenerAvance();
        temporizador = setInterval(function () { irA(indiceActual() + 1); }, intervalo);
      };
      var detenerAvance = function () {
        if (temporizador) { clearInterval(temporizador); temporizador = null; }
      };
      // Se pausa mientras la persona interactúa con el carrusel
      carrusel.addEventListener("mouseenter", detenerAvance);
      carrusel.addEventListener("mouseleave", iniciarAvance);
      carrusel.addEventListener("focusin", detenerAvance);
      carrusel.addEventListener("focusout", iniciarAvance);
      carrusel.addEventListener("touchstart", detenerAvance, { passive: true });
      iniciarAvance();
    }

    actualizarPuntos();
  }

  document.querySelectorAll(".carrusel").forEach(iniciarCarrusel);

  /* -------------------------------------------------------------------
     7. CARRUSEL DE LOGOS DE PROGRAMAS
     Muestra varios logos a la vez. Al llegar al final vuelve al principio.
     ------------------------------------------------------------------- */
  function iniciarCarruselLogos(carrusel) {
    var pista = carrusel.querySelector(".logos-carrusel__pista");
    var botonAnterior = carrusel.querySelector(".logos-carrusel__boton--anterior");
    var botonSiguiente = carrusel.querySelector(".logos-carrusel__boton--siguiente");
    var temporizador = null;

    function maximo() {
      return pista.scrollWidth - pista.clientWidth;
    }

    // Ancho de un logo más el espacio entre logos
    function pasoUnLogo() {
      var item = pista.querySelector(".logos-carrusel__item");
      if (!item) { return pista.clientWidth; }
      var estilo = window.getComputedStyle(pista);
      var espacio = parseFloat(estilo.columnGap || estilo.gap) || 0;
      return item.offsetWidth + espacio;
    }

    // Mueve la pista una "página" (los logos visibles) hacia adelante o atrás
    function mover(direccion) {
      var logosVisibles = Math.max(1, Math.floor(pista.clientWidth / pasoUnLogo()));
      var destino = pista.scrollLeft + direccion * logosVisibles * pasoUnLogo();
      if (direccion > 0 && pista.scrollLeft >= maximo() - 2) { destino = 0; }
      if (direccion < 0 && pista.scrollLeft <= 2) { destino = maximo(); }
      pista.scrollTo({ left: destino, behavior: sinMovimiento ? "auto" : "smooth" });
    }

    // Si todos los logos entran en pantalla, no hacen falta flechas
    function actualizarFlechas() {
      var hayDesborde = maximo() > 2;
      botonAnterior.hidden = !hayDesborde;
      botonSiguiente.hidden = !hayDesborde;
    }

    botonAnterior.addEventListener("click", function () { mover(-1); });
    botonSiguiente.addEventListener("click", function () { mover(1); });
    window.addEventListener("resize", actualizarFlechas);
    actualizarFlechas();

    // Avance automático (opcional, se controla con data-autoplay en el HTML)
    var intervalo = parseInt(carrusel.dataset.autoplay, 10);
    if (intervalo > 0 && !sinMovimiento) {
      var iniciarAvance = function () {
        detenerAvance();
        temporizador = setInterval(function () {
          if (maximo() > 2) { mover(1); }
        }, intervalo);
      };
      var detenerAvance = function () {
        if (temporizador) { clearInterval(temporizador); temporizador = null; }
      };
      carrusel.addEventListener("mouseenter", detenerAvance);
      carrusel.addEventListener("mouseleave", iniciarAvance);
      carrusel.addEventListener("focusin", detenerAvance);
      carrusel.addEventListener("focusout", iniciarAvance);
      carrusel.addEventListener("touchstart", detenerAvance, { passive: true });
      iniciarAvance();
    }
  }

  document.querySelectorAll(".logos-carrusel").forEach(iniciarCarruselLogos);
})();
