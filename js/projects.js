(function () {
  if (typeof projects === "undefined") return;

  function card(project) {
    const detail = project.detailsUrl === "#" ? "javascript:void(0)" : project.detailsUrl;
    return `<article class="project-card" data-category="${project.category}" data-title="${project.title.toLowerCase()}">
      <a class="project-image" href="${detail}" aria-label="View ${project.title}">
        <div class="project-preview ${project.preview}" role="img" aria-label="${project.title} project preview"></div>
      </a>
      <div class="project-content"><h3>${project.title}</h3><p>${project.description}</p>
        <div class="project-tags">${project.technologies.map(tag => `<span>${tag}</span>`).join("")}</div>
        <div class="project-links"><a href="${detail}">View details →</a><a href="${project.githubUrl}" target="_blank" rel="noreferrer">GitHub ↗</a></div>
      </div>
    </article>`;
  }

  const featured = document.querySelector("#featured-projects");
  if (featured) featured.innerHTML = projects.slice(0, 3).map(card).join("");

  const gallery = document.querySelector("#projects-gallery");
  if (!gallery) return;
  gallery.innerHTML = projects.map(card).join("");

  const filters = document.querySelectorAll(".filter");
  const search = document.querySelector("#project-search");
  const empty = document.querySelector("#empty-state");
  let activeFilter = "all";

  function filterProjects() {
    const term = search ? search.value.trim().toLowerCase() : "";
    let visible = 0;
    gallery.querySelectorAll(".project-card").forEach(item => {
      const categoryMatch = activeFilter === "all" || item.dataset.category === activeFilter;
      const searchMatch = !term || item.dataset.title.includes(term);
      const show = categoryMatch && searchMatch;
      item.hidden = !show;
      if (show) visible++;
    });
    if (empty) empty.hidden = visible !== 0;
  }

  filters.forEach(button => button.addEventListener("click", () => {
    filters.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    filterProjects();
  }));
  if (search) search.addEventListener("input", filterProjects);
})();
