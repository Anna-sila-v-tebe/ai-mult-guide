document.addEventListener("DOMContentLoaded", () => {
  const list = document.querySelector("#style-list");
  const button = document.querySelector(".styles-toggle");

  if (!list || !button) return;

  button.addEventListener("click", () => {
    const expanded = list.classList.toggle("is-expanded");
    list.classList.toggle("is-collapsed", !expanded);
    button.setAttribute("aria-expanded", String(expanded));
    button.textContent = expanded ? "Скрыть дополнительные стили" : "Посмотреть все 20 стилей";

    if (!expanded) {
      list.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});
