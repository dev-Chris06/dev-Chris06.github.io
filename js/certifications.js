/** Gallery filters and progressive enhancement of the original badge image links. */
(() => {
  const cards = [...document.querySelectorAll(".credential-card")];
  const domain = document.querySelector("#credential-domain");
  const type = document.querySelector("#credential-type");
  const empty = document.querySelector("#credential-empty");
  if (domain && type && empty) {
    const filter = () => {
      let visible = 0;
      cards.forEach((card) => {
        card.hidden = !(
          (domain.value === "all" || domain.value === card.dataset.domain) &&
          (type.value === "all" || type.value === card.dataset.documentType)
        );
        if (!card.hidden) visible += 1;
      });
      empty.hidden = visible > 0;
    };
    domain.addEventListener("change", filter);
    type.addEventListener("change", filter);
    document.querySelector("[data-credential-filters]").hidden = false;
    filter();
  }

  const dialog = document.querySelector("#credential-dialog");
  // Without dialog support, the normal links still open the original image.
  if (!dialog || typeof dialog.showModal !== "function") return;
  const title = document.querySelector("#credential-dialog-title");
  const image = document.querySelector("#credential-full");
  document.querySelectorAll("[data-credential-preview]").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button > 0) return;
      event.preventDefault();
      title.textContent = link.dataset.title;
      image.src = link.href;
      image.alt = link.dataset.title;
      dialog.showModal();
      document.body.classList.add("credential-modal-open");
    });
  });
  dialog.querySelector("[data-credential-close]").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) {
      dialog.close();
    }
  });
  // Native Escape closing and the close button share the same cleanup.
  dialog.addEventListener("close", () => {
    document.body.classList.remove("credential-modal-open");
    image.removeAttribute("src");
  });
})();
