/* Project and guide pages: videos load YouTube on click, screenshots open in a lightbox,
   and guides get tabs and a phone menu. Without JavaScript the videos and screenshots are
   ordinary links, to YouTube and to the full image. */
(() => {
  document.querySelectorAll("a.video").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const frame = document.createElement("iframe");
      frame.src = `https://www.youtube-nocookie.com/embed/${link.dataset.video}?autoplay=1`;
      frame.title = link.querySelector("img").alt;
      frame.allow = "autoplay; encrypted-media; picture-in-picture";
      frame.allowFullscreen = true;
      const player = document.createElement("div");
      player.className = "video is-playing";
      player.append(frame);
      link.replaceWith(player);
    });
  });

  // Guide tabs. Every panel stays visible if this script doesn't run.
  document.querySelectorAll(".tabs").forEach((tabs) => {
    const buttons = [...tabs.querySelectorAll('[role="tab"]')];
    const panels = [...tabs.querySelectorAll('[role="tabpanel"]')];
    const select = (index, focus) => {
      buttons.forEach((button, i) => {
        button.setAttribute("aria-selected", String(i === index));
        button.tabIndex = i === index ? 0 : -1;
        panels[i].hidden = i !== index;
      });
      if (focus) buttons[index].focus();
    };
    buttons.forEach((button, index) => {
      button.addEventListener("click", () => select(index));
      button.addEventListener("keydown", (event) => {
        if (event.key === "ArrowRight") select((index + 1) % buttons.length, true);
        if (event.key === "ArrowLeft") select((index - 1 + buttons.length) % buttons.length, true);
      });
    });
    select(0);
  });

  // The guide list is a menu you open on phones and always open on wider screens.
  const guideNav = document.querySelector("details.guide-nav");
  if (guideNav) {
    const narrow = window.matchMedia("(max-width: 860px)");
    const sync = () => { guideNav.open = !narrow.matches; };
    narrow.addEventListener("change", sync);
    // Only ever opens here: phones fire resize while scrolling, which mustn't close the menu.
    window.addEventListener("resize", () => { if (!narrow.matches) guideNav.open = true; });
    sync();
  }

  const shots = [...document.querySelectorAll(".gallery a, a.zoom, .showcase-shots a")];
  if (!shots.length) return;

  const box = document.createElement("dialog");
  box.className = "lightbox";
  box.setAttribute("aria-label", "Screenshot viewer");
  box.innerHTML = `
    <img alt="">
    <button class="lightbox-close" type="button" aria-label="Close">×</button>
    <button class="lightbox-prev" type="button" aria-label="Previous screenshot">‹</button>
    <button class="lightbox-next" type="button" aria-label="Next screenshot">›</button>`;
  document.body.append(box);

  if (shots.length === 1) box.querySelectorAll(".lightbox-prev, .lightbox-next").forEach((button) => button.remove());

  const image = box.querySelector("img");
  let current = 0;
  const show = (index) => {
    current = (index + shots.length) % shots.length;
    image.src = shots[current].href;
    image.alt = shots[current].querySelector("img").alt;
  };

  shots.forEach((shot, index) => {
    shot.addEventListener("click", (event) => {
      event.preventDefault();
      show(index);
      box.showModal();
    });
  });
  box.querySelector(".lightbox-close").addEventListener("click", () => box.close());
  box.querySelector(".lightbox-prev")?.addEventListener("click", () => show(current - 1));
  box.querySelector(".lightbox-next")?.addEventListener("click", () => show(current + 1));
  box.addEventListener("click", (event) => { if (event.target === box) box.close(); });
  box.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") show(current - 1);
    if (event.key === "ArrowRight") show(current + 1);
  });
})();
