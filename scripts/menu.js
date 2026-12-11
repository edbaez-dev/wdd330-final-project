// Menu module: opens and closes the navigation on small screens
export function setupMenu() {
  const button = document.querySelector("#menu-button");
  const nav = document.querySelector("#main-nav");

  button.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    button.setAttribute("aria-expanded", isOpen);
  });
}