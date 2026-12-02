/* "Personal projects" showcase: choose a project from the list, and play its trailer, muted and blurred,
   behind the details. The video only loads once the section is on screen, and never on small screens,
   with reduced motion, or when the browser asks to save data. */
(() => {
  const root = document.querySelector("[data-showcase]");
  if (!root) return;
  const tabs = [...root.querySelectorAll('[role="tab"]')];
  const panels = [...root.querySelectorAll('[role="tabpanel"]')];
  const backdrops = [...root.querySelectorAll("[data-backdrop]")];
  const holder = root.querySelector("[data-video-holder]");

  const wide = window.matchMedia("(min-width: 901px)");
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  const saveData = navigator.connection && navigator.connection.saveData;
  const videoAllowed = () => wide.matches && !calm.matches && !saveData;

  let current = 0;
  let onScreen = false;

  const showVideo = () => {
    holder.replaceChildren();
    const id = panels[current].dataset.video;
    if (!id || !onScreen || !videoAllowed()) return;
    const frame = document.createElement("iframe");
    frame.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&disablekb=1&modestbranding=1&playsinline=1&rel=0&iv_load_policy=3`;
    frame.title = "";
    frame.tabIndex = -1;
    frame.allow = "autoplay; encrypted-media";
    frame.setAttribute("aria-hidden", "true");
    // Wait a moment after loading so YouTube's title and spinner have gone before it fades in.
    frame.addEventListener("load", () => setTimeout(() => frame.classList.add("is-ready"), 1200));
    holder.append(frame);
  };

  const select = (index, focus) => {
    current = index;
    const key = tabs[index].dataset.key;
    tabs.forEach((tab, i) => {
      tab.setAttribute("aria-selected", String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
    });
    panels.forEach((panel, i) => { panel.hidden = i !== index; });
    backdrops.forEach((b) => b.classList.toggle("is-active", b.dataset.backdrop === key));
    root.className = root.className.replace(/project-\S+/, `project-${key}`);
    if (focus) tabs[index].focus();
    showVideo();
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => select(index));
    tab.addEventListener("keydown", (event) => {
      const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
      if (!step) return;
      event.preventDefault();
      select((index + step + tabs.length) % tabs.length, true);
    });
  });

  // "My works" cards for my own games jump down here; open that project's tab on the way.
  document.querySelectorAll("[data-show-project]").forEach((link) => link.addEventListener("click", () => {
    const index = tabs.findIndex((tab) => tab.dataset.key === link.dataset.showProject);
    if (index >= 0) select(index);
  }));

  // Load the video when the section scrolls into view, and drop it when it leaves, to save effort.
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting === onScreen) return;
    onScreen = entry.isIntersecting;
    if (onScreen) showVideo(); else holder.replaceChildren();
  }, { rootMargin: "100px" }).observe(root);
  wide.addEventListener("change", showVideo);

  select(0);
})();
