// ===== Mobile Menu =====
const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");

if (navToggle) {
    navToggle.addEventListener("click", () => {
        nav.classList.toggle("active");
    });
}

document.querySelectorAll(".nav-link").forEach(n => n.addEventListener("click", () => {
    if (nav) nav.classList.remove("active");
}));

// ===== Smart Header (Scroll) =====
let lastScrollY = window.scrollY;
const header = document.querySelector(".header");

window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY;

    // Evitar ocultar el header si el menú móvil está abierto
    if (nav && nav.classList.contains("active")) {
        return;
    }

    // Lógica de Ocultar/Mostrar
    if (currentScrollY > lastScrollY && currentScrollY > 100) {
        header.classList.add("hidden");
    } else {
        header.classList.remove("hidden");
    }

    // Lógica de Transparencia/Fondo
    if (currentScrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

    lastScrollY = currentScrollY;
});

// ===== Scroll suave para enlaces internos =====
document.addEventListener("click", (event) => {
    const link = event.target.closest("a[href^='#']");
    if (!link) return;

    const targetId = link.getAttribute("href").slice(1);
    const targetEl = document.getElementById(targetId);
    if (!targetEl) return;

    event.preventDefault();
    targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
});

// ===== Resaltar sección activa en el menú =====
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav a[href^='#']");

function setActiveLink() {
    let currentId = null;

    sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 120 && rect.bottom >= 120) {
            currentId = section.id;
        }
    });

    navLinks.forEach((link) => {
        const hrefId = link.getAttribute("href").slice(1);
        if (hrefId === currentId) {
            link.classList.add("is-active");
        } else {
            link.classList.remove("is-active");
        }
    });
}

document.addEventListener("scroll", setActiveLink);
window.addEventListener("load", setActiveLink);

// ===== Botón "volver arriba" opcional =====
const backToTopBtn = document.createElement("button");
backToTopBtn.textContent = "↑";
backToTopBtn.setAttribute("aria-label", "Volver arriba");
backToTopBtn.style.position = "fixed";
backToTopBtn.style.bottom = "1.25rem";
backToTopBtn.style.right = "1.25rem";
backToTopBtn.style.width = "2.5rem";
backToTopBtn.style.height = "2.5rem";
backToTopBtn.style.borderRadius = "999px";
backToTopBtn.style.border = "none";
backToTopBtn.style.background = "#0ea5e9";
backToTopBtn.style.color = "#fff";
backToTopBtn.style.boxShadow = "0 8px 16px rgba(15,23,42,0.35)";
backToTopBtn.style.cursor = "pointer";
backToTopBtn.style.fontSize = "1.1rem";
backToTopBtn.style.display = "none";
backToTopBtn.style.zIndex = "30";

document.body.appendChild(backToTopBtn);

backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

window.addEventListener("scroll", () => {
    if (window.scrollY > 500) {
        backToTopBtn.style.display = "block";
    } else {
        backToTopBtn.style.display = "none";
    }
});

// ===== Modal WhatsApp =====
const whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');
const modal = document.getElementById('whatsapp-modal');
const modalConfirm = document.getElementById('modal-confirm');
const modalCancel = document.getElementById('modal-cancel');

// Función abrir modal
function openModal(e) {
    e.preventDefault();
    // Obtener el enlace original
    const targetUrl = this.href;
    // Asignarlo al botón de confirmar
    modalConfirm.href = targetUrl;
    // Mostrar modal
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
}

// Función cerrar modal
function closeModal() {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
}

// Event Listeners
whatsappLinks.forEach(link => {
    link.addEventListener('click', openModal);
});

if (modalCancel) {
    modalCancel.addEventListener('click', closeModal);
}

// Cerrar si clic fuera del contenido
if (modal) {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Cerrar al dar confirmar (opcional, para que al volver no siga abierto)
    modalConfirm.addEventListener('click', () => {
        setTimeout(closeModal, 500);
    });
}

