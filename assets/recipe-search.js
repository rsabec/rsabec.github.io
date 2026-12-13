(() => {
  const index = document.querySelector(".recipe-index");
  const input = index.querySelector("#recipe-query");
  const status = index.querySelector("#recipe-status");
  const groupLinks = new Map(
    Array.from(index.querySelectorAll(".recipe-jumps a"), (link) => [link.hash.slice(1), link])
  );

  function normalize(text) {
    return text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "")
      .replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  }

  const groups = Array.from(index.querySelectorAll(".recipe-group"), (section) => ({
    section,
    jumpLink: groupLinks.get(section.id),
    recipes: Array.from(section.querySelectorAll("[data-search]"), (row) => ({
      row,
      text: normalize(`${row.textContent} ${section.querySelector("h2").textContent} ${row.dataset.search}`)
    }))
  }));

  function filterRecipes() {
    const terms = normalize(input.value).split(" ").filter(Boolean);
    let matchCount = 0;

    for (const { section, jumpLink, recipes } of groups) {
      let groupMatches = 0;
      for (const { row, text } of recipes) {
        const matches = terms.every((term) => text.includes(term));
        row.hidden = !matches;
        groupMatches += Number(matches);
      }

      section.hidden = jumpLink.hidden = groupMatches === 0;
      matchCount += groupMatches;
    }

    status.textContent = matchCount ? `${matchCount} ${matchCount === 1 ? "recipe" : "recipes"}`
      : "No recipes found. Try another dish or ingredient.";
  }

  input.addEventListener("input", filterRecipes);
  filterRecipes();
  index.querySelector(".recipe-search").hidden = false;
})();
