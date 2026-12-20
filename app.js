(() => {
  const data = window.ALysseMenu || [];
  const container = document.querySelector("#menu-sections");
  const search = document.querySelector("#search");
  const clear = document.querySelector("#clear-search");
  const empty = document.querySelector("#no-results");

  // Translation keys (see script.js) for each category's title and note.
  const titleKeys = {
    breakfast: "breakfastTitle", brunch: "brunchTitle", eggs: "eggsTitle",
    savoryWaffleToast: "gaufreSaleeTitle", croissandwiches: "croisandwichesTitle",
    patisserie: "patisserieTitle", tarts: "tartesTitle", macarons: "macaronsTitle",
    classicHotDrinks: "hotDrinksClassicTitle", specialHotDrinks: "hotDrinksSpecialTitle",
    water: "waterTitle", tchaba: "tchabaTitle", iceTea: "iceTeaTitle", iceCream: "iceCreamTitle",
    iceCoffee: "iceCoffeeTitle", wonderland: "wonderlandTitle", cafeGourmand: "cafeGourmandTitle",
    teaTime: "teaTimeTitle", chocoTime: "chocoTimeTitle", tableAlysse: "tableAlysseTitle",
    sweetBreak: "pauseSucreeTitle", painPerdu: "painPerduTitle", saintSebastian: "saintSebastianTitle",
    waffles: "gaufresTitle", pancakes: "pancakesTitle", crepes: "crepesTitle",
    cocktails: "cocktailTitle", juices: "jusTitle", frappuccino: "frappuccinoTitle",
    smoothies: "smoothiesTitle", detox: "detoxTitle", milkshakes: "milkshakesTitle"
  };
  const noteKeys = {
    breakfast: "breakfastNote", brunch: "brunchNote", savoryWaffleToast: "gaufreSaleeKicker",
    macarons: "macaronsNote", iceCream: "iceCreamNote", wonderland: "wonderlandNote",
    tableAlysse: "tableAlysseNote"
  };
  const fallbackNotes = { savoryWaffleToast: "Le Réveil de la Magie" };

  // Line icons (24×24, drawn with currentColor) shown beside each item.
  const icons = {
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>',
    plate: '<circle cx="13" cy="12" r="5.5"/><path d="M3 4v5a1.5 1.5 0 0 0 3 0V4M4.5 10v10"/><path d="M21 4c-1.3 0-2 2-2 5h2v11"/>',
    egg: '<path d="M12 3c3.5 0 6 6 6 10a6 6 0 0 1-12 0c0-4 2.5-10 6-10z"/>',
    waffle: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9.3 4v16M14.7 4v16M4 9.3h16M4 14.7h16"/>',
    croissant: '<path d="M3 16c2-6 5.5-9 9-9s7 3 9 9c-2.5-1-4.5-.8-5.5.8-1.2-2.6-5.8-2.6-7 0C7.5 15.2 5.5 15 3 16z"/><path d="M10 7.3l.6 7M14 7.3l-.6 7"/>',
    cake: '<path d="M3 19h18v-8L3 7.5z"/><path d="M3 14h18"/><circle cx="7" cy="5" r="1.5"/>',
    macaron: '<path d="M4 10.5a8 4 0 0 1 16 0z"/><path d="M4 13.5a8 4 0 0 0 16 0z"/><path d="M5 12h14"/>',
    coffee: '<path d="M5 10h11v4a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M16 11h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M9 3c-1 1 1 2 0 4M12.5 3c-1 1 1 2 0 4"/>',
    teapot: '<path d="M5 11h11v3a5.5 5.5 0 0 1-11 0z"/><path d="M16 12l3.5-2.5-1 5.5"/><path d="M5 12.5H3.5a1.8 1.8 0 0 0 0 3.6h2"/><path d="M8 11a2.5 2.5 0 0 1 5 0"/><circle cx="10.5" cy="7.3" r=".8"/>',
    drop: '<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/>',
    glass: '<path d="M6 7h12l-1.5 13h-9z"/><path d="M14 7l2-4h3"/><path d="M6.6 12h10.8"/>',
    iceCream: '<path d="M7 11l5 10 5-10"/><path d="M6.5 11a5.5 5.5 0 1 1 11 0z"/>',
    flower: '<circle cx="12" cy="6.5" r="2.5"/><circle cx="16.3" cy="9.6" r="2.5"/><circle cx="7.7" cy="9.6" r="2.5"/><circle cx="14.6" cy="14.4" r="2.5"/><circle cx="9.4" cy="14.4" r="2.5"/><circle cx="12" cy="10.8" r="1.1"/>',
    chocolate: '<rect x="6" y="3" width="12" height="18" rx="1.5"/><path d="M6 9h12M6 15h12M12 3v18"/>',
    toast: '<path d="M6 20v-9a4 4 0 0 1-1-7.5C7 2 17 2 19 3.5a4 4 0 0 1-1 7.5v9z"/>',
    pancakes: '<ellipse cx="12" cy="8" rx="8" ry="2.5"/><path d="M4 8v3c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5V8"/><path d="M4 11v3c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5v-3"/>',
    crepe: '<path d="M3 18L12 5l9 13z"/><path d="M7 18l5-8 5 8"/>'
  };
  const categoryIcons = {
    breakfast: "sun", brunch: "plate", eggs: "egg", savoryWaffleToast: "waffle",
    croissandwiches: "croissant", patisserie: "cake", tarts: "cake", macarons: "macaron",
    classicHotDrinks: "coffee", specialHotDrinks: "coffee", water: "drop", tchaba: "teapot",
    iceTea: "glass", iceCream: "iceCream", iceCoffee: "glass", wonderland: "flower",
    cafeGourmand: "coffee", teaTime: "teapot", chocoTime: "chocolate", tableAlysse: "flower",
    sweetBreak: "cake", painPerdu: "toast", saintSebastian: "cake", waffles: "waffle",
    pancakes: "pancakes", crepes: "crepe", cocktails: "glass", juices: "glass",
    frappuccino: "glass", smoothies: "glass", detox: "glass", milkshakes: "glass"
  };
  const iconMarkup = (categoryId) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${icons[categoryIcons[categoryId] || "flower"]}</svg>`;

  data.forEach((category) => {
    const section = document.createElement("section");
    section.className = "menu-category";
    section.dataset.categoryId = category.categoryId;
    const heading = document.createElement("div");
    heading.className = "section-heading";
    const title = document.createElement("h2");
    title.className = "category-title";
    if (titleKeys[category.categoryId]) title.dataset.translate = titleKeys[category.categoryId];
    title.textContent = category.category;
    heading.append(title);
    section.append(heading);
    const noteText = category.note || fallbackNotes[category.categoryId];
    if (noteText) {
      const note = document.createElement("p");
      note.className = "section-subtitle";
      if (noteKeys[category.categoryId]) note.dataset.translate = noteKeys[category.categoryId];
      note.textContent = noteText;
      section.append(note);
    }
    const list = document.createElement("div");
    list.className = "item-list";
    category.items.forEach((item) => {
      const menuItem = document.createElement("div");
      menuItem.className = "menu-item";

      // French source text, so a French search works in every language.
      menuItem.dataset.search = [item.name, item.description, category.category].join(" ").toLocaleLowerCase("fr");

      const icon = document.createElement("div");
      icon.className = "item-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.innerHTML = iconMarkup(category.categoryId);
      menuItem.append(icon);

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
        const currency = document.createElement("span");
        currency.className = "currency";
        currency.dataset.translate = "currency";
        currency.textContent = "dh";
        priceSpan.append(document.createTextNode(item.price + " "), currency);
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
    const query = search.value.trim().toLocaleLowerCase();
    let visibleCount = 0;
    container.querySelectorAll(".menu-category").forEach(section => {
      const sectionTitle = section.querySelector(".category-title").textContent;
      let matches = 0;
      section.querySelectorAll(".menu-item").forEach(item => {
        // Match the French source or the text shown in the current language.
        const shown = (item.querySelector(".item-info").textContent + " " + sectionTitle).toLocaleLowerCase();
        const visible = !query || item.dataset.search.includes(query) || shown.includes(query);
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
})();
