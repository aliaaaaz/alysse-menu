(() => {
  const data = window.ALysseMenu || [];
  const container = document.querySelector("#menu-sections");
  const search = document.querySelector("#search");
  const clear = document.querySelector("#clear-search");
  const empty = document.querySelector("#no-results");
  const sheet = document.querySelector("#dish-sheet");
  const sheetBody = sheet.querySelector(".sheet-body");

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

  // Small line icons (24×24, currentColor) shown beside each item.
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

  // Larger drawings in the style of the printed menu's line art (80×64).
  const petals = (cx, cy) => [[0, -4], [3.8, -1.2], [2.35, 3.2], [-2.35, 3.2], [-3.8, -1.2]]
    .map(([dx, dy]) => `<circle cx="${cx + dx}" cy="${cy + dy}" r="2.6"/>`).join("") + `<circle cx="${cx}" cy="${cy}" r="1.1"/>`;
  const art = {
    teacup: '<ellipse cx="40" cy="53" rx="24" ry="4"/><path d="M21 28h32v7a16 16 0 0 1-32 0z"/><path d="M53 31c8 0 8 10 0 10"/>' +
      '<path d="M33 22c-3-4 3-6 0-11M41 22c-3-4 3-6 0-11"/>' + petals(37, 38),
    glass: '<path d="M28 15h24l-3.5 41h-17z"/><path d="M29 26h22"/><path d="M44 15l6-11h5"/>' +
      '<circle cx="53" cy="17" r="6.5"/><path d="M53 10.5v13M46.5 17h13M48.4 12.4l9.2 9.2M57.6 12.4l-9.2 9.2"/><path d="M33 36l3 3M42 42l3-3M36 48l3 2"/>',
    sprig: '<path d="M40 58V24M40 50c-4-8-9-12-12-16M40 46c4-7 8-10 12-13"/>' +
      '<path d="M40 54c-7 0-10-4-11-7 4 0 9 2 11 7zM40 54c7 0 10-4 11-7-4 0-9 2-11 7z"/>' +
      petals(40, 19) + petals(27, 32) + petals(53, 31)
  };
  const categoryArt = {
    breakfast: "sprig", brunch: "sprig", eggs: "sprig", savoryWaffleToast: "sprig", croissandwiches: "sprig",
    patisserie: "stand", tarts: "stand", macarons: "stand", wonderland: "stand", cafeGourmand: "stand",
    teaTime: "stand", chocoTime: "teacup", tableAlysse: "stand", sweetBreak: "stand", saintSebastian: "stand",
    classicHotDrinks: "teacup", specialHotDrinks: "teacup", tchaba: "teacup",
    water: "glass", iceTea: "glass", iceCream: "glass", iceCoffee: "glass", cocktails: "glass", juices: "glass",
    frappuccino: "glass", smoothies: "glass", detox: "glass", milkshakes: "glass",
    painPerdu: "sprig", waffles: "sprig", pancakes: "sprig", crepes: "sprig"
  };
  // The tiered stand is a hand-drawn illustration; the others are drawn as SVG.
  const artMarkup = (name) => name === "stand"
    ? '<img src="assets/illustrations/tiered-stand.png" alt="" width="402" height="480" loading="lazy">'
    : `<svg viewBox="0 0 80 64" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">${art[name] || art.sprig}</svg>`;

  // Helpers shared by the menu rows and the dish card.
  const lang = () => document.documentElement.lang || "fr";
  const ui = (key) => {
    const all = typeof translations !== "undefined" ? translations : {};
    return all[lang()]?.[key] ?? all.fr?.[key] ?? key;
  };
  const localize = (element) => {
    if (typeof translateTextNodes === "function") translateTextNodes(element, lang());
    return element;
  };
  const make = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text != null) element.textContent = text;
    return element;
  };
  // Multi-line descriptions (La table d'Alysse) keep one text node per line,
  // so each line matches its own keyed translation (…description.001.1, .2, …).
  const description = (tag, className, text, key) => {
    const element = make(tag, className);
    if (key) element.dataset.catalogKey = key;
    text.split(/\r?\n/).map((line) => line.trim().replace(/\s*•$/, "")).filter(Boolean).forEach((line, index) => {
      if (index) element.append(document.createElement("br"));
      element.append(line);
    });
    return element;
  };
  const translatable = (tag, className, text, key) => {
    const element = make(tag, className, text);
    if (key) element.dataset.catalogKey = key;
    return element;
  };
  const priceText = (tag, className, value, prefixKey) => {
    const element = make(tag, className);
    if (prefixKey) {
      const prefix = make("span", "price-prefix", ui(prefixKey));
      prefix.dataset.translate = prefixKey;
      element.append(prefix, " ");
    }
    const currency = make("span", "currency", ui("currency"));
    currency.dataset.translate = "currency";
    element.append(document.createTextNode(value + " "), currency);
    return element;
  };

  // Options model, reused by the cart in phase 3.
  // A choice with `price` sets the item's price (formulas: 3/6/9 pièces, SOLO/DUO/TRIO).
  const lowestPrice = (item) => {
    if (item.price != null) return item.price;
    const prices = (item.options || []).flatMap((group) => group.choices.map((choice) => choice.price)).filter((p) => p != null);
    return prices.length ? Math.min(...prices) : null;
  };
  const priceFor = (item, selection) => {
    let price = item.price ?? null;
    (item.options || []).forEach((group) => {
      const choice = group.choices[selection[group.id]];
      if (choice?.price != null) price = choice.price;
    });
    const priced = (item.options || []).filter((group) => group.choices.some((c) => c.price != null));
    return priced.every((group) => selection[group.id] != null) ? price : null;
  };

  let pickerCount = 0;
  function buildOptionPicker(item, onChange) {
    const selection = {};
    const wrapper = make("div", "opt-picker");
    (item.options || []).forEach((group) => {
      const name = `opt-${++pickerCount}-${group.id}`;
      const fieldset = make("fieldset", "opt-group");
      const legend = make("legend", "opt-legend", ui(group.labelKey));
      legend.dataset.translate = group.labelKey;
      const choices = make("div", "opt-choices");
      choices.classList.toggle("has-prices", group.choices.some((c) => c.price != null));
      group.choices.forEach((choice, index) => {
        const label = make("label", "opt-choice");
        const input = make("input");
        input.type = "radio";
        input.name = name;
        input.value = index;
        input.addEventListener("change", () => {
          selection[group.id] = index;
          onChange?.({ ...selection });
        });
        label.append(input, localize(translatable("span", "opt-name", choice.name, choice.nameKey)));
        if (choice.price != null) label.append(priceText("span", "opt-price", choice.price));
        if (choice.description) label.append(localize(translatable("span", "opt-desc", choice.description, choice.descKey)));
        choices.append(label);
      });
      fieldset.append(legend, choices);
      wrapper.append(fieldset);
    });
    return { element: wrapper, selection };
  }

  // Compact summary of the options shown on the menu row, like the printed menu.
  function buildOptionStrip(item) {
    const strip = make("div", "opt-strip");
    item.options.forEach((group) => {
      const line = make("ul", "opt-strip-line");
      group.choices.forEach((choice) => {
        const entry = make("li");
        entry.append(translatable("span", "opt-name", choice.name, choice.nameKey));
        if (choice.price != null) entry.append(" ", priceText("span", "opt-price", choice.price));
        line.append(entry);
      });
      strip.append(line);
    });
    return strip;
  }

  const badgesFor = (item) => {
    const badges = [];
    if (item.featured) badges.push(["featuredLabel", "is-featured"]);
    if (item.available === false) badges.push(["unavailableToday", "is-unavailable"]);
    return badges.map(([key, className]) => {
      const badge = make("span", `item-badge ${className}`, ui(key));
      badge.dataset.translate = key;
      return badge;
    });
  };

  // ---- Menu sections ----
  data.forEach((category) => {
    const section = document.createElement("section");
    section.className = "menu-category";
    section.dataset.categoryId = category.categoryId;
    const heading = make("div", "section-heading");
    const drawing = make("div", "section-art");
    drawing.setAttribute("aria-hidden", "true");
    drawing.innerHTML = artMarkup(categoryArt[category.categoryId]);
    const title = make("h2", "category-title", category.category);
    if (titleKeys[category.categoryId]) title.dataset.translate = titleKeys[category.categoryId];
    heading.append(drawing, title);
    section.append(heading);
    const noteText = category.note || fallbackNotes[category.categoryId];
    if (noteText) {
      const note = make("p", "section-subtitle", noteText);
      if (noteKeys[category.categoryId]) note.dataset.translate = noteKeys[category.categoryId];
      section.append(note);
    }
    const list = make("div", "item-list");
    category.items.forEach((item) => {
      const menuItem = make("div", "menu-item");
      if (item.available === false) menuItem.classList.add("is-unavailable");

      // French source text, so a French search works in every language.
      const choiceNames = (item.options || []).flatMap((group) => group.choices.map((c) => `${c.name} ${c.description || ""}`));
      menuItem.dataset.search = [item.name, item.description, category.category, ...choiceNames].join(" ").toLocaleLowerCase("fr");

      const icon = make("div", "item-icon");
      icon.setAttribute("aria-hidden", "true");
      icon.innerHTML = iconMarkup(category.categoryId);
      menuItem.append(icon);

      const itemInfo = make("div", "item-info");
      const itemHeader = make("div", "item-header");
      itemHeader.append(translatable("h3", "item-name", item.name, item.nameKey));
      if (item.price != null) {
        itemHeader.append(priceText("span", "item-price", item.price));
      } else if (item.options) {
        itemHeader.append(priceText("span", "item-price", lowestPrice(item), "fromPrice"));
      }
      itemInfo.append(itemHeader);
      if (item.description) itemInfo.append(description("p", "item-desc", item.description, item.descKey));
      if (item.options) itemInfo.append(buildOptionStrip(item));
      const badges = badgesFor(item);
      if (badges.length) {
        const holder = make("div", "item-badges");
        holder.append(...badges);
        itemInfo.append(holder);
      }

      menuItem.append(itemInfo);
      if (item.name) {
        menuItem.tabIndex = 0;
        menuItem.setAttribute("role", "button");
        menuItem.setAttribute("aria-haspopup", "dialog");
        menuItem.addEventListener("click", () => openSheet(item, category, menuItem));
        menuItem.addEventListener("keydown", (event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openSheet(item, category, menuItem);
          }
        });
      }
      list.append(menuItem);
    });
    section.append(list);
    container.append(section);
  });

  empty.querySelector(".empty-art").innerHTML = artMarkup("teacup");

  // ---- Dish card (bottom sheet on phones, centred card on larger screens) ----
  let current = null;

  function splitParts(text) {
    return text.split(/\s*[•\n]\s*|,(?![^()]*\))\s*/).map((part) => part.trim()).filter(Boolean);
  }

  function openSheet(item, category, row) {
    current = { item, category, row };
    sheet.style.setProperty("--section-accent", row.closest(".menu-category")?.style.getPropertyValue("--section-accent") || "");
    sheet.classList.toggle("is-unavailable", item.available === false);

    const close = make("button", "sheet-close", "×");
    close.type = "button";
    close.setAttribute("aria-label", ui("closeLabel"));
    close.addEventListener("click", () => sheet.close());

    // A verified photo when the dish has one; otherwise the line drawing.
    let drawing;
    if (item.photo) {
      drawing = make("figure", "sheet-photo");
      const img = make("img");
      img.src = item.photo.src;
      img.width = item.photo.width;
      img.height = item.photo.height;
      img.decoding = "async";
      img.alt = "";
      drawing.append(img);
    } else {
      drawing = make("div", "sheet-art");
      drawing.setAttribute("aria-hidden", "true");
      drawing.innerHTML = artMarkup(categoryArt[category.categoryId]);
    }

    const categoryName = make("p", "sheet-category", row.closest(".menu-category")?.querySelector(".category-title")?.textContent.trim() || category.category);
    const name = localize(translatable("h2", "sheet-name", item.name, item.nameKey));
    name.id = "sheet-title";

    const parts = [make("div", "sheet-grip"), close, drawing, categoryName, name];
    const badges = badgesFor(item);
    if (badges.length) {
      const holder = make("div", "item-badges");
      holder.append(...badges);
      parts.push(holder);
    }

    if (item.description) {
      const source = localize(description("p", "", item.description, item.descKey));
      const list = make("ul", "sheet-parts");
      splitParts(source.textContent).forEach((part) => list.append(make("li", "", part)));
      parts.push(make("h3", "sheet-label", ui("compositionLabel")), list);
    }

    const total = make("div", "sheet-total");
    const renderTotal = (selection) => {
      const price = priceFor(item, selection);
      const label = item.options ? (price != null ? "totalLabel" : "fromPrice") : null;
      total.replaceChildren(make("span", "sheet-total-label", label ? ui(label) : ""));
      total.append(priceText("span", "sheet-price", price ?? lowestPrice(item)));
    };

    if (item.options) {
      const picker = buildOptionPicker(item, renderTotal);
      parts.push(picker.element);
    }
    renderTotal({});
    if (lowestPrice(item) != null) parts.push(total);

    sheetBody.replaceChildren(...parts);
    if (!sheet.open) sheet.showModal();
    close.focus();
  }

  sheet.addEventListener("click", (event) => {
    if (event.target === sheet) sheet.close();
  });
  sheet.addEventListener("close", () => {
    current?.row.focus({ preventScroll: true });
  });
  document.addEventListener("alysse:language", () => {
    if (sheet.open && current) openSheet(current.item, current.category, current.row);
  });

  // ---- Search ----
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
