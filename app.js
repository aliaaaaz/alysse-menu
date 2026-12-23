(() => {
  const data = window.ALysseMenu || [];
  const nav = document.querySelector("#category-nav");
  const container = document.querySelector("#menu-sections");
  const search = document.querySelector("#search");
  const clear = document.querySelector("#clear-search");
  const empty = document.querySelector("#no-results");

  data.forEach((category) => {
    const id = `category-${category.categoryId}`;
    const link = document.createElement("a");
    link.href = "#" + id;
    link.textContent = category.category;
    nav.append(link);

    const section = document.createElement("section");
    section.className = "menu-category";
    section.id = id;
    section.dataset.categoryId = category.categoryId;
    const heading = document.createElement("div");
    heading.className = "section-heading";
    const title = document.createElement("h2");
    title.className = "category-title";
    title.dataset.translate = `categoryTitle`; // Will be overridden by script.js
    title.textContent = category.category;
    heading.append(title);
    section.append(heading);
    if (category.note) {
      const note = document.createElement("p");
      note.className = "section-subtitle";
      note.textContent = category.note;
      section.append(note);
    }
    const list = document.createElement("div");
    list.className = "item-list";
    category.items.forEach((item, itemIndex) => {
      const menuItem = document.createElement("div");
      menuItem.className = "menu-item";
      
      // Search data attribute (French source text for filtering)
      const searchText = [item.name, item.description, category.category].join(" ").toLocaleLowerCase("fr");
      menuItem.dataset.search = searchText;
      
      // Placeholder image (emoji)
      const placeholder = document.createElement("div");
      placeholder.className = "placeholder-img";
      placeholder.textContent = "✨"; // Default, could be category-specific
      menuItem.append(placeholder);
      
      const itemInfo = document.createElement("div");
      itemInfo.className = "item-info";
      
      const itemHeader = document.createElement("div");
      itemHeader.className = "item-header";
      
      const itemTitle = document.createElement("h3");
      itemTitle.className = "item-name";
      itemTitle.dataset.catalogKey = item.nameKey;
      itemTitle.textContent = item.name;
      itemHeader.append(itemTitle);
      
      if (item.price != null) {
        const priceSpan = document.createElement("span");
        priceSpan.className = "item-price";
        priceSpan.textContent = item.price + " dh";
        itemHeader.append(priceSpan);
      }
      
      itemInfo.append(itemHeader);
      
      if (item.description) {
        const desc = document.createElement("p");
        desc.className = "item-desc";
        desc.dataset.catalogKey = item.descKey;
        desc.textContent = item.description;
        itemInfo.append(desc);
      }
      
      menuItem.append(itemInfo);
      list.append(menuItem);
    });
    section.append(list);
    container.append(section);
  });

  function filterMenu() {
    const query = search.value.trim().toLocaleLowerCase("fr");
    let visibleCount = 0;
    document.querySelectorAll(".menu-category").forEach(section => {
      let matches = 0;
      section.querySelectorAll(".menu-item").forEach(item => {
        const visible = !query || item.dataset.search.includes(query);
        item.hidden = !visible;
        if (visible) matches++;
      });
      section.hidden = matches === 0;
      visibleCount += matches;
    });
    empty.hidden = visibleCount > 0;
    clear.hidden = !search.value;
  }

  search.addEventListener("input", filterMenu);
  clear.addEventListener("click", () => {
    search.value = "";
    filterMenu();
    search.focus();
  });
  nav.addEventListener("click", event => {
    const link = event.target.closest("a");
    if (!link) return;
    nav.querySelectorAll("a").forEach(item => item.removeAttribute("aria-current"));
    link.setAttribute("aria-current", "true");
  });
  const firstLink = nav.querySelector("a");
  if (firstLink) firstLink.setAttribute("aria-current", "true");
})();
