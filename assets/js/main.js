// ===== reveal Animations (Scroll Observer) =====
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
        }
    });
}, { threshold: 0.1 });

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
});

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

// ===== Modal Dinámico de Redirección =====
const redirectModal = document.getElementById('redirect-modal');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const modalConfirm = document.getElementById('modal-confirm');
const modalCancel = document.getElementById('modal-cancel');

const reservationLinks = document.querySelectorAll('a[href*="fresha.com"], a[href*="wa.me/56990915094"]');

function openRedirectModal(e) {
    e.preventDefault();
    const url = this.getAttribute('href');
    modalConfirm.setAttribute('href', url);

    if (url.includes('fresha.com')) {
        modalTitle.textContent = 'Agenda en Chillán';
        modalDesc.textContent = 'Serás redirigido a nuestra plataforma de reserva online Fresha para coordinar tu cita en la clínica de Chillán.';
        modalConfirm.textContent = 'Ir a la Agenda Online';
    } else if (url.includes('wa.me/56990915094')) {
        modalTitle.textContent = 'Atención en Concepción';
        modalDesc.textContent = 'Serás redirigido a WhatsApp para coordinar directamente tu atención a domicilio en Concepción.';
        modalConfirm.textContent = 'Ir a WhatsApp';
    }

    if (redirectModal) {
        redirectModal.classList.add('active');
        redirectModal.setAttribute('aria-hidden', 'false');
    }
}

function closeRedirectModal() {
    if (redirectModal) {
        redirectModal.classList.remove('active');
        redirectModal.setAttribute('aria-hidden', 'true');
    }
}

reservationLinks.forEach(link => {
    link.addEventListener('click', openRedirectModal);
});

if (modalCancel) {
    modalCancel.addEventListener('click', closeRedirectModal);
}

if (redirectModal) {
    redirectModal.addEventListener('click', (e) => {
        if (e.target === redirectModal) closeRedirectModal();
    });
}

if (modalConfirm) {
    modalConfirm.addEventListener('click', () => {
        setTimeout(closeRedirectModal, 500);
    });
}
