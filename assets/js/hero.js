/* Builds the hero's drifting poster wall from the posters in the credits and work
   sections, so there's only one list to maintain. */
(() => {
  const wall = document.querySelector(".hero-posters");
  const images = [...document.querySelectorAll("#credits img.poster, #work img.poster")];
  const columns = Array.from({ length: Number(wall.dataset.columns) || 3 }, () => []);
  // At least six posters per column, or a column can run out before its loop restarts.
  const total = Math.max(images.length, columns.length * 6);
  for (let i = 0; i < total; i++) {
    columns[i % columns.length].push(`<img src="${images[i % images.length].src}" alt="">`);
  }
  wall.innerHTML = columns.map((column) => {
    const items = column.join("");
    // Two copies, so each column can loop without a visible jump.
    return `<div class="poster-column"><div class="poster-track">${items}${items}</div></div>`;
  }).join("");
})();
