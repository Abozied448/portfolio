document.getElementById("year").textContent = new Date().getFullYear();

/* Hero staggered entrance */
const hero = document.querySelector(".hero");
if (hero) {
  requestAnimationFrame(() => {
    hero.classList.add("is-ready");
  });
}

/* Scroll reveal */
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!prefersReducedMotion) {
  const revealEls = document.querySelectorAll(".reveal-on-scroll");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { root: null, rootMargin: "0px 0px -5% 0px", threshold: 0.06 }
  );

  const revealIfVisible = (el) => {
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    if (rect.top < vh * 0.92 && rect.bottom > 0) {
      el.classList.add("is-visible");
      io.unobserve(el);
      return true;
    }
    return false;
  };

  revealEls.forEach((el) => {
    io.observe(el);
    revealIfVisible(el);
  });

  window.addEventListener(
    "load",
    () => {
      revealEls.forEach((el) => {
        if (!el.classList.contains("is-visible")) revealIfVisible(el);
      });
    },
    { once: true }
  );
} else {
  document.querySelectorAll(".reveal-on-scroll").forEach((el) => el.classList.add("is-visible"));
}

/* Header shadow on scroll */
const header = document.getElementById("site-header");
const onScroll = () => {
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > 12);
};
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* Mobile nav */
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");
const backdrop = document.querySelector(".nav-backdrop");

function setMenuOpen(open) {
  if (!toggle || !nav) return;
  nav.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", open ? "true" : "false");
  toggle.setAttribute("aria-label", open ? "إغلاق القائمة" : "فتح القائمة");
  document.body.classList.toggle("menu-open", open);
}

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    setMenuOpen(!nav.classList.contains("is-open"));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  if (backdrop) {
    backdrop.addEventListener("click", () => setMenuOpen(false));
  }

  window.addEventListener("resize", () => {
    if (window.innerWidth > 860) setMenuOpen(false);
  });
}

/* ——— معرض المشاريع (projects.json + assets/projects/) ——— */
function initProjectGallery() {
  const root = document.getElementById("project-gallery");
  const lightbox = document.getElementById("lightbox");
  const lbImg = lightbox?.querySelector(".lightbox__img");
  const lbCloseEls = lightbox?.querySelectorAll("[data-lightbox-close]");
  if (!root) return;

  const motionOk = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function renderEmpty(messageHtml) {
    root.classList.add("project-gallery--empty");
    root.innerHTML = "";
    const p = document.createElement("p");
    p.className = "project-empty";
    p.innerHTML = messageHtml;
    root.appendChild(p);
  }

  async function load() {
    let data = [];
    try {
      const res = await fetch("projects.json", { cache: "no-store" });
      if (res.ok) {
        data = await res.json();
      }
    } catch {
      /* غالباً فتح الملف من القرص مباشرة (file://) */
    }

    if (!Array.isArray(data)) data = [];

    const items = data
      .map((item) => ({
        image: typeof item.image === "string" ? item.image.trim() : "",
        title: typeof item.title === "string" ? item.title.trim() || "Project" : "Project",
        caption: typeof item.caption === "string" ? item.caption.trim() : "",
      }))
      .filter((item) => item.image.length > 0);

    if (items.length === 0) {
      renderEmpty(
        'No projects yet. Add images under <strong dir="ltr">assets/projects/</strong> and list them in <strong dir="ltr">projects.json</strong> (English <code>title</code> / <code>caption</code>). Local preview: <code dir="ltr">npx serve .</code>'
      );
      return;
    }

    root.classList.remove("project-gallery--empty");
    root.innerHTML = "";

    items.forEach((item, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "project-tile";
      btn.setAttribute("aria-label", `View full size: ${item.title}`);
      btn.style.setProperty("--i", String(index));

      const wrap = document.createElement("span");
      wrap.className = "project-tile__img-wrap";
      const img = document.createElement("img");
      img.className = "project-tile__img";
      img.src = item.image;
      img.alt = item.title;
      img.loading = "lazy";
      img.decoding = "async";
      img.addEventListener("error", () => {
        img.alt = "Image failed to load — check the path in projects.json";
        img.style.opacity = "0.35";
      });
      wrap.appendChild(img);
      btn.appendChild(wrap);

      const body = document.createElement("span");
      body.className = "project-tile__body";
      const titleEl = document.createElement("span");
      titleEl.className = "project-tile__title";
      titleEl.textContent = item.title;
      body.appendChild(titleEl);
      if (item.caption) {
        const cap = document.createElement("span");
        cap.className = "project-tile__caption";
        cap.textContent = item.caption;
        body.appendChild(cap);
      }
      const hint = document.createElement("span");
      hint.className = "project-tile__hint";
      hint.setAttribute("lang", "en");
      hint.textContent = "Tap to view full size";
      body.appendChild(hint);

      btn.appendChild(body);
      btn.addEventListener("click", () => openLightbox(item.image, item.title));
      root.appendChild(btn);
    });

    if (motionOk) {
      requestAnimationFrame(() => root.classList.add("gallery-animated"));
    }
  }

  function openLightbox(src, alt) {
    if (!lightbox || !lbImg) return;
    lbImg.src = src;
    lbImg.alt = alt;
    lightbox.removeAttribute("hidden");
    document.body.classList.add("lightbox-open");
  }

  function closeLightbox() {
    if (!lightbox || !lbImg) return;
    lightbox.setAttribute("hidden", "");
    lbImg.removeAttribute("src");
    lbImg.alt = "";
    document.body.classList.remove("lightbox-open");
  }

  if (lightbox && lbImg && lbCloseEls) {
    lbCloseEls.forEach((el) => el.addEventListener("click", closeLightbox));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !lightbox.hasAttribute("hidden")) closeLightbox();
    });
  }

  load();
}

initProjectGallery();
