/* ==========================================================
   Portafolio - interacciones y animaciones
   ========================================================== */
document.documentElement.classList.add('js-ready');

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasSwal = typeof window.Swal !== 'undefined';

/* SweetAlert2 puede no cargar sin conexión: degradamos con alert() */
function notify(options) {
  if (hasSwal) return window.Swal.fire(options);
  window.alert(`${options.title || ''}\n${options.text || ''}`.trim());
  return Promise.resolve();
}

const Toast = hasSwal
  ? window.Swal.mixin({
      toast: true,
      position: 'top-end',
      showConfirmButton: false,
      timer: 1800,
      timerProgressBar: true,
      didOpen: (toast) => {
        toast.addEventListener('mouseenter', window.Swal.stopTimer);
        toast.addEventListener('mouseleave', window.Swal.resumeTimer);
      }
    })
  : { fire: (options) => notify(options) };

/* ==========================================================
   Tema claro / oscuro
   ========================================================== */
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const root = document.documentElement;

function applyTheme(theme) {
  root.setAttribute('data-theme', theme);
  themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
  themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Activar tema claro' : 'Activar tema oscuro');
  try {
    localStorage.setItem('portfolio-theme', theme);
  } catch (error) {
    /* Almacenamiento no disponible (modo privado, file://, etc.) */
  }
}

let savedTheme = 'dark';
try {
  savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
} catch (error) {
  savedTheme = 'dark';
}
applyTheme(savedTheme);

themeToggle.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  Toast.fire({
    icon: 'info',
    title: next === 'dark' ? 'Modo oscuro activado' : 'Modo claro activado'
  });
});

/* ==========================================================
   Menú móvil
   ========================================================== */
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

function closeMenu() {
  navMenu.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
}

menuToggle.addEventListener('click', () => {
  const open = navMenu.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('.nav-link').forEach((link) => {
  link.addEventListener('click', closeMenu);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});

/* ==========================================================
   Efecto máquina de escribir
   ========================================================== */
const typewriter = document.getElementById('typewriter');
const roles = ['Aprendiz permanente', 'Creativo por naturaleza', 'Siempre en movimiento'];

if (!reduceMotion && typewriter) {
  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function typeStep() {
    const current = roles[roleIndex];
    if (!deleting) {
      charIndex += 1;
      typewriter.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        window.setTimeout(typeStep, 1700);
        return;
      }
      window.setTimeout(typeStep, 80);
    } else {
      charIndex -= 1;
      typewriter.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        window.setTimeout(typeStep, 350);
        return;
      }
      window.setTimeout(typeStep, 40);
    }
  }
  window.setTimeout(typeStep, 500);
} else if (typewriter) {
  typewriter.textContent = roles[0];
}

/* ==========================================================
   Animación de entrada al hacer scroll
   ========================================================== */
const revealElements = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add('is-visible'));
}

/* ==========================================================
   Header, botón "volver arriba" y enlace activo
   ========================================================== */
const header = document.getElementById('siteHeader');
const backToTop = document.getElementById('backToTop');

function handleScroll() {
  const scrolled = window.scrollY > 30;
  header.classList.toggle('is-scrolled', scrolled);
  backToTop.classList.toggle('is-visible', window.scrollY > 450);
}

window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
});

const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-link');

if ('IntersectionObserver' in window) {
  const activeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        });
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );
  sections.forEach((section) => activeObserver.observe(section));
}

/* ==========================================================
   Formulario de contacto
   ========================================================== */
const contactForm = document.getElementById('contactForm');
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const nombre = document.getElementById('nombre');
  const email = document.getElementById('email');
  const mensaje = document.getElementById('mensaje');
  const fields = [nombre, email, mensaje];

  fields.forEach((field) => field.classList.remove('is-invalid'));

  let firstInvalid = null;
  if (!nombre.value.trim()) firstInvalid = nombre;
  if (!emailPattern.test(email.value.trim())) firstInvalid = firstInvalid || email;
  if (!mensaje.value.trim()) firstInvalid = firstInvalid || mensaje;

  if (firstInvalid) {
    fields.forEach((field) => {
      const invalid =
        !field.value.trim() || (field === email && !emailPattern.test(field.value.trim()));
      field.classList.toggle('is-invalid', invalid);
    });
    notify({
      icon: 'error',
      title: 'Revisa el formulario',
      text: 'Completa los campos obligatorios y usa un correo válido.',
    });
    firstInvalid.focus();
    return;
  }

  notify({
    icon: 'success',
    title: '¡Mensaje enviado!',
    text: `Gracias, ${nombre.value.trim()}. Te responderé lo antes posible.`,
    confirmButtonText: 'Perfecto',
  });
  contactForm.reset();
});

document.getElementById('year').textContent = new Date().getFullYear();
