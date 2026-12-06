"use strict";

// BUILD-001 #11. Both variants share one fake-cart and localStorage history.
// No payments, customer information, accounts or real orders.
// prettier-ignore
(() => {
  const root = document.querySelector("#build-root");
  if (!root) return;
  const mode = document.body.dataset.build === "b" ? "b" : "a";
  const PRICE = 28;
  const CART_KEY = "nsn-build-cart-2026";
  const ORDER_KEY = "nsn-build-orders-2026";
  const names = {
    fight: ["FIGHT", "闘", "To the opponents you will face.", "Face the challenge."],
    dream: ["DREAM", "夢", "To the dreams you have dreamed.", "Hold your vision."],
    fly: ["FLY", "飛", "To the heights you haven't reached.", "Rise beyond."],
  };
  const inks = ["white", "crimson", "gold", "skyblue"];
  const sizes = ["S", "M", "L", "XL"];
  const money = (v) => "$" + v.toFixed(2);
  const validQty = (n) => Number.isSafeInteger(n) && n >= 1 && n <= 99;
  const validLine = (line) =>
    line &&
    Object.hasOwn(names, line.design) &&
    inks.includes(line.ink) &&
    sizes.includes(line.size) &&
    (line.finish === "matte" || (line.ink !== "white" && line.finish === "shine")) &&
    validQty(line.qty);
  const read = (key) => {
    try {
      const value = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(value) ? value : [];
    } catch {
      return [];
    }
  };
  const save = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  };
  const cart = read(CART_KEY).filter(validLine);
  const orders = read(ORDER_KEY).filter(
    (order) =>
      order &&
      typeof order.ref === "string" &&
      /^NSN-[A-Z0-9-]{8,40}$/.test(order.ref) &&
      Array.isArray(order.lines) &&
      order.lines.length > 0 &&
      order.lines.every(validLine),
  );
  const total = (lines) => lines.reduce((sum, line) => sum + PRICE * line.qty, 0);
  const heroText = [
    '<div class="bd-hero-copy"><p class="bd-kicker">A statement of resolve</p>',
    "<h1>The foundation of strength is <span class='bd-accent'>perseverance.</span></h1>",
    '<p class="bd-hero-lead">As long as you live, you have a chance.</p>',
    '<p class="bd-support">Fight. Dream. Fly. Wear what drives you forward.</p>',
    '<a class="bd-cta" href="#product">WEAR YOUR RESOLVE</a></div>',
  ].join("");
  // Student-approved relaxed-boxy, midweight white tee: natural controlled folds.
  // Both authentic-looking sides are separate AI-generated product concept photographs.
  // The original approved front remains untouched; back is a matching new illustration.
  const shirtImages = {
    front: "assets/ink-resolve-flatlay.webp",
    back: "assets/ink-resolve-back-flatlay.webp",
  };
  const flatlay = (imageId, decorative = false, view = "front", thumb = false) =>
    '<div class="bd-flatlay' + (thumb ? ' bd-flatlay-thumb' : '') +
    '" data-view="' + view + '">' +
    '<img ' + (imageId ? 'id="' + imageId + '" ' : '') +
    'src="' + shirtImages[view] + '" width="560" height="373" ' +
    (decorative ? 'alt="" aria-hidden="true"' :
      'alt="Front view of white FIGHT shirt with a small left-chest kanji symbol"') + ' />' +
    '<div class="bd-imprint" data-design="fight" data-ink="white" data-finish="matte" aria-hidden="true">' +
    '<span class="bd-imprint-word">FIGHT</span>' +
    '<span class="bd-imprint-ring"><span class="bd-imprint-kanji" lang="ja">闘</span></span>' +
    '</div></div>';
  const heroArt =
    '<div class="bd-hero-art bd-hero-photo">' + flatlay("hero-shirt", true) +
    '<span class="bd-art-tag">FIGHT · FRONT — photo-based concept mockup</span></div>';
  const pillars = Object.entries(names)
    .map(([key, item]) =>
      '<button type="button" class="bd-pillar" data-pillar="' + key + '" aria-label="Select ' +
      item[0] + ' and go to product"><span lang="ja" class="bd-pillar-kanji">' + item[1] +
      '</span><strong>' + item[0] + '</strong><span class="bd-pillar-description">' +
      item[3] + "</span></button>",
    ).join("");
  root.innerHTML = [
    '<a href="#main" class="bd-skip">Skip to main content</a>',
    '<div class="bd-note">IS117 BUILD A/B · CLASSROOM DEMONSTRATION · NO REAL PURCHASES</div>',
    '<header class="bd-header bd-wrap"><a class="bd-logo" href="build-ab.html"><img class="bd-logo-mark" src="favicon.svg?v=nsn-serif-image1-20261205" alt="" aria-hidden="true" width="42" height="42" />NEVER SAY NEVER</a>',
    '<nav class="bd-nav" aria-label="Build versions">',
    '<a href="build-a.html"' + (mode === "a" ? ' aria-current="page"' : "") + '>Build A</a>',
    '<a href="build-b.html"' + (mode === "b" ? ' aria-current="page"' : "") + '>Build B</a>',
    '<a href="build-ab.html">Build A/B record</a>',
    '<a href="#order-history">Order history</a></nav>',
    '<a href="#cart" class="bd-nav">Bag <span id="nav-count">0</span></a></header>',
    '<main id="main"><section class="bd-hero bd-wrap bd-hero--' +
      (mode === "a" ? "product" : "story") + '">',
    mode === "a" ? heroArt + heroText : heroText + heroArt,
    '</section><section class="bd-pillars bd-wrap" aria-labelledby="pillars-title">',
    '<p class="bd-kicker">Three pillars</p>',
    '<h2 id="pillars-title">Three symbols. One resolve.</h2>',
    '<div class="bd-pillar-grid">' + pillars + '</div>',
    '<p class="bd-pillar-line">Your path is not defined by a single moment. It is defined by how you continue.</p>',
    '</section><section id="product" class="bd-product bd-wrap" aria-labelledby="product-title">',
    '<div class="bd-image-panel"><p class="bd-kicker">Product gallery / Digital mockup</p>',
    flatlay("product-image"),
    '<div class="bd-view-switcher" role="group" aria-label="Choose T-shirt view">',
    '<button type="button" class="bd-view-thumb" data-view-choice="front" aria-pressed="true" aria-label="Show front view of FIGHT shirt">',
    flatlay(null, true, "front", true), '<span>Front</span></button>',
    '<button type="button" class="bd-view-thumb" data-view-choice="back" aria-pressed="false" aria-label="Show back view of FIGHT shirt">',
    flatlay(null, true, "back", true), '<span>Back</span></button></div>',
    '<p class="bd-hint">Front: small heart-side emblem. Back: bold centered word over the same kanji. ' +
    'Digital apparel concept only; no physical shirt or real product photography is represented.</p></div>',
    '<div class="bd-product-info"><p class="bd-kicker">Wear your resolve / One white T-shirt</p>',
    '<h2 id="product-title">Choose what drives you.</h2>',
    '<p class="bd-price">$28.00 <small>USD · fictional demo price</small></p>',
    '<form id="build-form" class="bd-controls" novalidate>',
    '<fieldset><legend>Design</legend><div class="bd-design-choices">',
    '<button type="button" class="bd-design-button" data-design="fight" aria-pressed="true">FIGHT / 闘</button>',
    '<button type="button" class="bd-design-button" data-design="dream" aria-pressed="false">DREAM / 夢</button>',
    '<button type="button" class="bd-design-button" data-design="fly" aria-pressed="false">FLY / 飛</button>',
    '</div><p id="design-description" class="bd-description" aria-live="polite">To the opponents you will face.</p></fieldset>',
    '<div class="bd-grid-two"><div class="bd-field"><label for="ink">Kanji color</label>',
    '<select id="ink"><option value="white">White</option><option value="crimson">Crimson</option>',
    '<option value="gold">Gold</option><option value="skyblue">Sky blue</option></select></div>',
    '<div class="bd-field"><label for="finish">Finish</label><select id="finish">',
    '<option value="matte">Matte</option><option value="shine">Shine</option></select></div></div>',
    '<div class="bd-grid-two"><div class="bd-field"><label for="shirt-size">Size (required)</label>',
    '<select id="shirt-size"><option value="">Choose a size</option>',
    '<option value="S">S</option><option value="M">M</option>',
    '<option value="L">L</option><option value="XL">XL</option></select></div>',
    '<div class="bd-field"><label for="quantity">Quantity</label>',
    '<input id="quantity" type="number" min="1" max="99" step="1" value="1" required /></div></div>',
    '<p id="form-error" class="bd-error" role="alert" hidden></p>',
    '<button type="submit" class="bd-button bd-button-light bd-button-wide">Add to bag</button>',
    '<p class="bd-hint">Fictional options only. No payment, accounts, shipping, or customer information.</p>',
    '</form></div></section>',
    '<section class="bd-checkout bd-wrap" aria-label="Fake cart and order history">',
    '<div id="cart"><p class="bd-kicker">Review</p><h2 class="bd-section-title">Your bag <span id="bag-count">0</span></h2>',
    '<div class="bd-card"><p id="empty-bag" class="bd-hint">Your bag is empty.</p>',
    '<ul id="bag-items" class="bd-cart-list"></ul><div class="bd-total">Total <strong id="bag-total">$0.00</strong></div>',
    '<button type="button" id="place-order" class="bd-button bd-button-light bd-button-wide" disabled>Place fake order</button>',
    '<p id="order-error" class="bd-error" role="alert" hidden></p><p id="confirmation" class="bd-confirmation" role="status" hidden></p>',
    '<p class="bd-hint">Fake order only, stored in this browser. No real purchase.</p></div></div>',
    '<div id="order-history" tabindex="-1"><p class="bd-kicker">Same browser after reload</p>',
    '<h2 class="bd-section-title">Order history.</h2><div class="bd-card">',
    '<p id="history-empty" class="bd-hint">No demo orders yet.</p><ul id="history-list" class="bd-history-list"></ul>',
    '<button id="clear-history" type="button" class="bd-button">Clear demo history</button>',
    '<p id="history-status" role="status" class="bd-hint"></p>',
    '<p class="bd-hint">Records remain after a reload on this browser and device, but disappear if you clear site data. Neither version sends orders to a server.</p>',
    '</div></div></section>',
    '<section class="bd-detail-section bd-wrap" aria-labelledby="details-title">',
    '<p class="bd-kicker">Honest product details</p><h2 class="bd-section-title" id="details-title">Know your choice.</h2>',
    '<details><summary>Demo sizing</summary><p>Sizes S, M, L, and XL are selectable. Actual measurements and fit are not verified.</p></details>',
    '<details><summary>Design and finish</summary><p>Draft kanji artwork FIGHT / 闘, DREAM / 夢, and FLY / 飛. English messages are creative copy, not literal translations. White ink is matte only.</p></details>',
    '<details><summary>Delivery and returns</summary><p>Fictional demonstration only. No inventory, delivery or returns are offered.</p></details>',
    '<details><summary>Demo privacy</summary><p>Only selected designs, quantity, total and a fake reference are stored in this browser. Clear demo history here or clear browser site data.</p></details>',
    '</section></main><footer class="bd-footer bd-wrap"><span>NEVER SAY NEVER / INK & RESOLVE</span>',
    '<span>Shared shopping flow · <a href="build-ab.html">Build A/B record</a> · ',
    '<a href="index.html">Original store</a></span></footer>',
  ].join("");

  const ink = document.querySelector("#ink");
  const finish = document.querySelector("#finish");
  const size = document.querySelector("#shirt-size");
  const quantity = document.querySelector("#quantity");
  const err = document.querySelector("#form-error");
  const orderErr = document.querySelector("#order-error");
  let chosen = "fight";
  let selectedSide = "front";
  const printColors = {
    white: "#f4f0e8",
    crimson: "#db6574",
    gold: "#d8b66a",
    skyblue: "#9bd5ff",
  };

  const setMessage = (node, text) => {
    node.hidden = !text;
    node.textContent = text;
  };
  const updateState = () => {
    const [label, kanji, meaning] = names[chosen];
    document.querySelector("#design-description").textContent = meaning;
    document.querySelectorAll("[data-design]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.design === chosen));
    });
    document.querySelectorAll(".bd-imprint").forEach((print) => {
      print.querySelector(".bd-imprint-word").textContent = label;
      print.querySelector(".bd-imprint-kanji").textContent = kanji;
      print.dataset.design = chosen;
      print.dataset.ink = ink.value;
      print.dataset.finish = finish.value;
      print.style.setProperty("--print-color", printColors[ink.value] || printColors.white);
      print.classList.toggle("bd-imprint-shine", ink.value !== "white" && finish.value === "shine");
    });
    document.querySelectorAll("[data-view-choice]").forEach((button) => {
      const isActive = button.dataset.viewChoice === selectedSide;
      button.setAttribute("aria-pressed", String(isActive));
      button.setAttribute("aria-label", "Show " + button.dataset.viewChoice +
        " view of " + label + " shirt");
    });
    for (const imageId of ["hero-shirt", "product-image"]) {
      const image = document.getElementById(imageId);
      const parent = image.closest(".bd-flatlay");
      parent.dataset.view = selectedSide;
      if (image.getAttribute("src") !== shirtImages[selectedSide]) {
        image.src = shirtImages[selectedSide];
      }
      if (imageId === "product-image") {
        image.alt = (selectedSide === "front"
          ? "Front view of white " + label + " T-shirt with a small heart-side "
          : "Back view of white " + label + " T-shirt with large centered " + label +
            " wording above a ") + kanji + " emblem in " + ink.value + " " +
          finish.value + " ink";
      }
    }
    document.querySelector(".bd-art-tag").textContent =
      label + " · " + selectedSide.toUpperCase() + " — photo-based concept mockup";
  };
  const setDesign = (value, scroll = false) => {
    if (!names[value]) return;
    chosen = value;
    updateState();
    if (scroll) {
      document.querySelector("#product").scrollIntoView();
      document.querySelector('[data-design="' + value + '"]').focus({ preventScroll: true });
    }
  };
  const changeFinish = () => {
    const shine = finish.querySelector('option[value="shine"]');
    shine.disabled = ink.value === "white";
    if (ink.value === "white") finish.value = "matte";
    updateState();
  };
  const renderCart = () => {
    const list = document.querySelector("#bag-items");
    list.replaceChildren();
    const count = cart.reduce((sum, line) => sum + line.qty, 0);
    document.querySelector("#bag-count").textContent = String(count);
    document.querySelector("#nav-count").textContent = String(count);
    document.querySelector("#bag-total").textContent = money(total(cart));
    document.querySelector("#empty-bag").hidden = count > 0;
    document.querySelector("#place-order").disabled = count === 0;
    cart.forEach((line, i) => {
      const li = document.createElement("li");
      li.className = "bd-cart-line";
      const title = document.createElement("strong");
      title.textContent = names[line.design][0] + " · " + names[line.design][1];
      const detail = document.createElement("p");
      detail.textContent = line.ink + " / " + line.finish + " · Size " + line.size +
        " · " + money(PRICE) + " per shirt";
      const actions = document.createElement("div");
      actions.className = "bd-cart-actions";
      const minus = document.createElement("button");
      minus.textContent = "−";
      minus.type = "button";
      minus.disabled = line.qty <= 1;
      minus.setAttribute("aria-label", "Decrease " + names[line.design][0] + " quantity");
      minus.addEventListener("click", () => modify(i, -1));
      const counter = document.createElement("span");
      counter.textContent = "Qty " + line.qty;
      const plus = document.createElement("button");
      plus.textContent = "+";
      plus.type = "button";
      plus.disabled = line.qty >= 99;
      plus.setAttribute("aria-label", "Increase " + names[line.design][0] + " quantity");
      plus.addEventListener("click", () => modify(i, 1));
      const remove = document.createElement("button");
      remove.textContent = "Remove";
      remove.type = "button";
      remove.className = "bd-remove";
      remove.addEventListener("click", () => {
        cart.splice(i, 1);
        save(CART_KEY, cart);
        renderCart();
      });
      actions.append(minus, counter, plus, remove);
      li.append(title, detail, actions);
      list.append(li);
    });
  };
  const modify = (i, delta) => {
    if (!cart[i] || !validQty(cart[i].qty + delta)) return;
    cart[i].qty += delta;
    save(CART_KEY, cart);
    renderCart();
  };
  const renderHistory = () => {
    const list = document.querySelector("#history-list");
    list.replaceChildren();
    document.querySelector("#history-empty").hidden = orders.length > 0;
    document.querySelector("#clear-history").disabled = orders.length === 0;
    orders.forEach((order) => {
      const li = document.createElement("li");
      const title = document.createElement("strong");
      title.textContent = order.ref + " — " + money(total(order.lines));
      const detail = document.createElement("p");
      detail.textContent = order.lines.map(
        (line) => line.qty + " × " + names[line.design][0] + " · " +
          line.ink + " / " + line.finish + " · " + line.size,
      ).join("; ");
      li.append(title, detail);
      list.append(li);
    });
  };

  document.querySelectorAll("[data-pillar]").forEach((button) => {
    button.addEventListener("click", () => setDesign(button.dataset.pillar, true));
  });
  document.querySelectorAll("[data-design]").forEach((button) => {
    button.addEventListener("click", () => setDesign(button.dataset.design));
  });
  document.querySelectorAll("[data-view-choice]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedSide = button.dataset.viewChoice;
      updateState();
    });
  });
  ink.addEventListener("change", changeFinish);
  finish.addEventListener("change", updateState);
  document.querySelector("#build-form").addEventListener("submit", (event) => {
    event.preventDefault();
    setMessage(err, "");
    if (!sizes.includes(size.value)) {
      setMessage(err, "Choose a valid size before adding a shirt.");
      size.focus();
      return;
    }
    const qty = Number(quantity.value);
    if (!quantity.value.trim() || !validQty(qty) || !quantity.validity.valid) {
      setMessage(err, "Quantity must be a whole number from 1 to 99.");
      quantity.focus();
      return;
    }
    const line = { design: chosen, ink: ink.value, finish: finish.value, size: size.value, qty };
    if (!validLine(line)) {
      setMessage(err, "Review the selected design, ink and finish.");
      return;
    }
    const old = cart.map((entry) => ({ ...entry }));
    const existing = cart.find((entry) =>
      ["design", "ink", "finish", "size"].every((field) => entry[field] === line[field]),
    );
    if (existing && existing.qty + qty > 99) {
      setMessage(err, "A single shirt configuration cannot exceed 99.");
      return;
    }
    if (existing) existing.qty += qty;
    else cart.push(line);
    if (!save(CART_KEY, cart)) {
      cart.splice(0, cart.length, ...old);
      setMessage(err, "Browser storage blocked this action. Enable site storage.");
      return;
    }
    renderCart();
    document.querySelector("#cart").scrollIntoView();
  });
  document.querySelector("#place-order").addEventListener("click", () => {
    setMessage(orderErr, "");
    if (!cart.length || !cart.every(validLine)) {
      setMessage(orderErr, "A valid, nonempty bag is required.");
      return;
    }
    const reference = "NSN-" + Date.now().toString(36).toUpperCase() +
      "-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    const order = { ref: reference, lines: cart.map((line) => ({ ...line })), created: new Date().toISOString() };
    if (!save(ORDER_KEY, [order, ...orders])) {
      setMessage(orderErr, "Could not save a demo order in this browser.");
      return;
    }
    orders.unshift(order);
    cart.length = 0;
    save(CART_KEY, cart);
    renderCart();
    renderHistory();
    setMessage(
      document.querySelector("#confirmation"),
      "Fake order saved: " + reference + " · " + money(total(order.lines)) +
      ". Reload this page to find the same reference and total in Order history.",
    );
    const historyLink = document.createElement("a");
    historyLink.href = "#order-history";
    historyLink.className = "bd-confirmation-link";
    historyLink.textContent = "View saved order";
    document.querySelector("#confirmation").append(historyLink);
  });
  document.querySelector("#clear-history").addEventListener("click", () => {
    try {
      localStorage.removeItem(ORDER_KEY);
      orders.length = 0;
      renderHistory();
      document.querySelector("#history-status").textContent = "Demo history cleared.";
      setMessage(document.querySelector("#confirmation"), "");
    } catch {
      document.querySelector("#history-status").textContent = "Unable to clear browser storage.";
    }
  });
  changeFinish();
  renderCart();
  renderHistory();
})();
