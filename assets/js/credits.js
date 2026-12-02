/* "My works": filter by personal or professional work, and show only the first few until "View more" is
   pressed. Without JavaScript every credit shows. */
(() => {
  const filter = document.querySelector("[data-credit-filter]");
  if (!filter) return;
  const LIMIT = 12;
  const buttons = [...filter.querySelectorAll("button")];
  const credits = [...document.querySelectorAll("#credits .credit")];
  const more = document.querySelector("[data-credit-more]");
  let type = "all";
  let expanded = false;

  const update = () => {
    const matching = credits.filter((credit) => type === "all" || credit.dataset.type === type);
    credits.forEach((credit) => { credit.hidden = true; });
    matching.forEach((credit, i) => { credit.hidden = !expanded && i >= LIMIT; });
    more.hidden = expanded || matching.length <= LIMIT;
  };

  buttons.forEach((button) => button.addEventListener("click", () => {
    type = button.dataset.filter;
    expanded = false;
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    update();
  }));

  more.querySelector("button").addEventListener("click", () => {
    const next = credits.find((credit) => credit.hidden && (type === "all" || credit.dataset.type === type));
    expanded = true;
    update();
    // Move focus to the first newly shown card, so keyboard users carry on from where they were.
    next?.querySelector("a, [tabindex]")?.focus();
  });

  filter.hidden = false;
  update();
})();
