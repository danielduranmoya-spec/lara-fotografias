// Lara Fotografías · interacción mínima, sin dependencias.

// Correo de prueba: sustituir por el real de Lara antes de publicar.
const CONTACT_EMAIL = "hola@ejemplo.com";

(() => {
  // Cabecera con fondo al hacer scroll
  const header = document.querySelector("[data-header]");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Menú móvil
  const toggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav]");
  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
    toggle.querySelector(".sr-only").textContent = open ? "Cerrar menú" : "Abrir menú";
  };
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });

  // Los enlaces "Reservar X" preseleccionan la sesión en el formulario
  document.querySelectorAll("[data-session]").forEach((link) => {
    link.addEventListener("click", () => {
      const radio = document.querySelector(`input[name="sesion"][value="${link.dataset.session}"]`);
      if (radio) radio.checked = true;
    });
  });

  // Formulario: abre el cliente de correo con la consulta redactada
  const form = document.querySelector("[data-form]");
  const status = document.querySelector("[data-status]");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const required = ["nombre", "email"];
    let ok = true;
    required.forEach((name) => {
      const input = form.elements[name];
      const valid = input.value.trim() !== "" && input.checkValidity();
      input.setAttribute("aria-invalid", String(!valid));
      if (!valid) ok = false;
    });
    if (!data.get("sesion")) ok = false;
    if (!ok) {
      status.textContent = "Revisa tu nombre, email y el tipo de sesión, por favor.";
      return;
    }
    if (!CONTACT_EMAIL) {
      status.textContent = "El formulario aún no tiene correo configurado. Mientras tanto, escríbeme por Instagram: @_larafotografias_";
      return;
    }
    const body = [
      `Nombre: ${data.get("nombre")}`,
      `Email: ${data.get("email")}`,
      `Sesión: ${data.get("sesion")}`,
      `Fecha aproximada: ${data.get("fecha") || "sin definir"}`,
      "",
      data.get("mensaje") || "",
    ].join("\n");
    const subject = `Consulta sesión ${data.get("sesion")}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    status.textContent = "¡Gracias! Se abrirá tu correo con la consulta lista para enviar.";
  });

  // Año del footer
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Aparición al entrar en pantalla (texto sube, fotos se descubren)
  if ("IntersectionObserver" in window && !reduce) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("is-in"); io.unobserve(entry.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    const stagger = (selector, extra = "") => {
      document.querySelectorAll(selector).forEach((el, i, all) => {
        const siblings = [...el.parentElement.children].filter((c) => c.matches(selector));
        const idx = siblings.indexOf(el);
        el.style.setProperty("--i", idx);
        el.style.transitionDelay = `${Math.min(idx, 6) * 90}ms`;
        el.classList.add("reveal");
        if (extra) el.classList.add(extra);
        io.observe(el);
      });
    };
    stagger(".section-head, .session-body, .contact-copy, .form, .more-feature");
    stagger(".step");
    stagger(".faq details");
    stagger(".review");
    stagger(".more-list li:not(.more-feature)");
    stagger(".session-media, .g", "reveal--img");
  }

  // Parallax suave en las piezas del hero
  const layers = [...document.querySelectorAll("[data-parallax]")];
  if (layers.length && !reduce) {
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      if (y < window.innerHeight * 1.2) {
        layers.forEach((el) => { el.style.translate = `0 ${(y * parseFloat(el.dataset.parallax)).toFixed(1)}px`; });
      }
      ticking = false;
    };
    window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  }
})();
