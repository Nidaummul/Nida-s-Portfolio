// =========================================
// NIDA PORTFOLIO — INTERACTIONS
// =========================================

// Ambil elemen dari HTML
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");
const progress = document.getElementById("scrollProgress");
const backToTop = document.getElementById("backToTop");
const contactForm = document.getElementById("contactForm");

// MOBILE NAVIGATION
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

// Tutup menu setelah salah satu navigasi diklik
navItems.forEach((link) => {
  link.addEventListener("click", () => {
    if (navLinks) {
      navLinks.classList.remove("open");
    }

    if (menuToggle) {
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
});

// REVEAL ANIMATION
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12
    }
  );

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => {
    element.classList.add("visible");
  });
}

// SCROLL PROGRESS, BACK TO TOP, ACTIVE NAVIGATION
function handleScroll() {
  const scrollable =
    document.documentElement.scrollHeight - window.innerHeight;

  const percentage =
    scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;

  if (progress) {
    progress.style.width = `${percentage}%`;
  }

  if (backToTop) {
    backToTop.classList.toggle("show", window.scrollY > 450);
  }

  let currentSection = "home";

  document.querySelectorAll("main section[id]").forEach((section) => {
    if (window.scrollY >= section.offsetTop - 150) {
      currentSection = section.id;
    }
  });

  navItems.forEach((link) => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${currentSection}`
    );
  });
}

window.addEventListener("scroll", handleScroll, {
  passive: true
});

handleScroll();

// BACK TO TOP BUTTON
if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

// AUTOMATIC FOOTER YEAR
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// CONTACT FORM
// Form akan membuka aplikasi email pengunjung.
// Tidak membutuhkan database atau backend.

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("senderName").value.trim();
    const email = document.getElementById("senderEmail").value.trim();
    const message = document.getElementById("senderMessage").value.trim();

    if (!name || !email || !message) {
      alert("Mohon lengkapi semua kolom pesan terlebih dahulu.");
      return;
    }

    const subject = encodeURIComponent(
      `Pesan portofolio dari ${name}`
    );

    const body = encodeURIComponent(
      `Halo Nida,\n\n${message}\n\nDari: ${name}\nEmail: ${email}`
    );

    const mailtoLink =
      `mailto:nidaummul@gmail.com?subject=${subject}&body=${body}`;

    window.location.href = mailtoLink;
  });
}