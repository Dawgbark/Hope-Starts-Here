/* Mobile Navigation */

document.documentElement.classList.add("js");

const menu = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");

if (menu && navigation) {

  const closeMenu = () => {
    navigation.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
  };

  menu.addEventListener("click", () => {

    const expanded = navigation.classList.toggle("open");

    menu.setAttribute("aria-expanded", String(expanded));

  });

  document.addEventListener("keydown", (event) => {

    if (
      event.key === "Escape" &&
      navigation.classList.contains("open")
    ) {
      closeMenu();
      menu.focus();
    }

  });

  navigation.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", closeMenu);

  });

  window.matchMedia("(min-width: 801px)")
    .addEventListener("change", closeMenu);

}


/* Educational Resource Filters */

const filters = document.querySelectorAll("[data-filter]");
const resources = document.querySelectorAll("[data-category]");

filters.forEach((button) => {

  button.addEventListener("click", () => {

    filters.forEach((item) => {

      item.setAttribute(
        "aria-pressed",
        String(item === button)
      );

    });

    let shown = 0;

    resources.forEach((resource) => {

      resource.hidden =
        button.dataset.filter !== "all" &&
        resource.dataset.category !== button.dataset.filter;

      if (!resource.hidden) {
        shown++;
      }

    });

    const status = document.getElementById("filter-status");

    if (status) {

      status.textContent =
        shown + (shown === 1
          ? " resource shown"
          : " resources shown");

    }

  });

});


/* Automatically Update Footer Copyright Year */

const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}
/* ========================================
   FAQ ACCORDION
======================================== */

const faqItems = document.querySelectorAll(
  ".faq-list details"
);

faqItems.forEach((faq) => {

  faq.addEventListener("toggle", () => {

    if (faq.open) {

      faqItems.forEach((otherFaq) => {

        if (otherFaq !== faq) {

          otherFaq.removeAttribute("open");

        }

      });

    }

  });

});
