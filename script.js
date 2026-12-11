const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

// Мобильное меню
if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", (event) => {
    const clickedInsideMenu = navigation.contains(event.target);
    const clickedButton = menuButton.contains(event.target);

    if (!clickedInsideMenu && !clickedButton) {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    }
  });
}

// Плавное появление элементов при прокрутке
const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if ("IntersectionObserver" in window && !reduceMotion) {
  const revealElements = document.querySelectorAll(
    ".section-topline, .intro-grid, .values-heading, .value-card, " +
    ".statement-section > *, .services-heading, .service-card, " +
    ".faq-layout, .gallery-heading, .gallery-card, .contact-inner"
  );

  revealElements.forEach((element, index) => {
    element.classList.add("reveal");

    if (element.classList.contains("value-card") ||
        element.classList.contains("gallery-card") ||
        element.classList.contains("service-card")) {
      element.style.transitionDelay = `${(index % 3) * 100}ms`;
    }
  });

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -35px 0px"
    }
  );

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });
}

// При открытии сайта всегда начинаем с самого верха
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

window.addEventListener("pageshow", () => {
  // Убираем якорь только при загрузке страницы
  if (window.location.hash) {
    history.replaceState(
      null,
      "",
      window.location.pathname + window.location.search
    );
  }

  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "instant"
  });
});
