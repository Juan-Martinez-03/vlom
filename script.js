// Información detallada de cada servicio para el Modal
const infoServicios = {
  profunda: {
    titulo: "Limpieza Profunda",
    desc: "Pensada para antes de mudarte o para una puesta a punto completa de una casa ya habitada, llegando a cada detalle.",
    items: [
      "Limpieza a fondo de cocina: alacenas por dentro y por fuera, mesadas, horno y campana.",
      "Desinfección y brillo en baños: sanitarios, griferías, mamparas y azulejos.",
      "Aspirado y lavado profundo de pisos, zócalos y esquinas.",
      "Vidrios, marcos y aberturas: retiro de polvo acumulado y marcas de pintura más grandes.",
    ],
  },
  finalObra: {
    titulo: "Limpieza Final de Obra",
    desc: "Ideal para propiedades recién construidas o refaccionadas antes de la mudanza. Dejamos la casa lista para habitar.",
    items: [
      "Remoción cuidadosa de manchas de pintura, enduido, cemento y pastina.",
      "Limpieza de rieles, guías corredizas, cintas y stickers en vidrios y marcos.",
      "Lavado específico de porcelanatos, pisos y terminación final de entrega.",
    ],
  },
};

document.addEventListener("DOMContentLoaded", () => {
  // Menú hamburguesa responsive
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const abierto = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", abierto);
      menuToggle.innerHTML = abierto
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
      });
    });
  }

  // Elementos del Modal de Servicios
  const modalOverlay = document.getElementById("serviceModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalList = document.getElementById("modalList");
  const closeModalBtn = document.getElementById("closeModalBtn");

  function abrirModal(clave) {
    const data = infoServicios[clave];
    if (!data) return;

    modalTitle.textContent = data.titulo;
    modalDesc.textContent = data.desc;

    modalList.innerHTML = "";
    data.items.forEach((item) => {
      const li = document.createElement("li");
      li.innerHTML = `<i class="fa-solid fa-check"></i> <span>${item}</span>`;
      modalList.appendChild(li);
    });

    modalOverlay.classList.add("open");
  }

  function cerrarModal() {
    modalOverlay.classList.remove("open");
  }

  document.querySelectorAll(".service-card").forEach((card) => {
    card.addEventListener("click", () => {
      const clave = card.getAttribute("data-servicio");
      abrirModal(clave);
    });
  });

  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", cerrarModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener("click", (event) => {
      if (event.target === modalOverlay) {
        cerrarModal();
      }
    });
  }

  // Lightbox de la galería (soporta fotos y videos sin audio)
  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxVideo = document.getElementById("lightboxVideo");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const closeLightboxBtn = document.getElementById("closeLightboxBtn");

  function cerrarLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.remove("open");
    if (lightboxVideo) {
      lightboxVideo.pause();
      lightboxVideo.src = "";
      lightboxVideo.style.display = "none";
    }
  }

  document.querySelectorAll(".gallery-item").forEach((item) => {
    item.addEventListener("click", () => {
      const img = item.querySelector("img");
      const video = item.querySelector("video");
      const caption = item.querySelector(".gallery-overlay span");
      if (!lightboxModal) return;

      if (video) {
        lightboxImg.style.display = "none";
        lightboxVideo.src = video.src;
        lightboxVideo.muted = true;
        lightboxVideo.style.display = "block";
        lightboxVideo.play().catch(() => {});
        lightboxCaption.textContent = caption ? caption.textContent : "";
      } else if (img) {
        lightboxVideo.pause();
        lightboxVideo.style.display = "none";
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxImg.style.display = "block";
        lightboxCaption.textContent = caption ? caption.textContent : img.alt;
      }

      lightboxModal.classList.add("open");
    });
  });

  if (closeLightboxBtn) {
    closeLightboxBtn.addEventListener("click", cerrarLightbox);
  }

  if (lightboxModal) {
    lightboxModal.addEventListener("click", (event) => {
      if (event.target === lightboxModal) {
        cerrarLightbox();
      }
    });
  }

  // Cerrar modales con tecla Escape
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      cerrarModal();
      cerrarLightbox();
    }
  });

  // Acordeón de Preguntas Frecuentes
  document.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.parentElement.classList.toggle("active");
    });
  });

  // Slider de imágenes de fondo en el Hero (efecto fade)
  const heroSlides = document.querySelectorAll(".hero-slide");
  let slideActual = 0;

  if (heroSlides.length > 1) {
    heroSlides.forEach((slide, index) => {
      slide.classList.toggle("active", index === 0);
    });

    setInterval(() => {
      heroSlides[slideActual].classList.remove("active");
      slideActual = (slideActual + 1) % heroSlides.length;
      heroSlides[slideActual].classList.add("active");
    }, 4000);
  }
});
