/* =====================================================
   STYLE LAB - one JavaScript file shared by all six pages
   =====================================================
   How this file is organised:
   1. DATA      - the lists of colours, clothes and looks
   2. HELPERS   - small functions used by several pages
   3. MENU      - the Menu button for phones (all pages)
   4. PAGE 3    - Style Profile
   5. PAGE 4    - Clock the Fit
   6. PAGE 5    - Exclusive Styles
   7. PAGE 6    - Contact form
   8. START     - decides which page code must run

   Every page loads this same file. At the bottom (section 8) we check
   which page is open, and we only run the code of that page.
*/


/* =====================================================
   1. DATA
   ===================================================== */

/* The 14 colours of the Style Profile page.
   name = shown on the page, code = the real colour code,
   dark = true for dark colours (the preview then draws white lines instead of black) */
const COLOURS = [
  { name: "White",  code: "#FFFFFF", dark: false },
  { name: "Black",  code: "#1E1C1F", dark: true },
  { name: "Grey",   code: "#8D8B90", dark: false },
  { name: "Beige",  code: "#D8C3A5", dark: false },
  { name: "Brown",  code: "#7A4A2E", dark: true },
  { name: "Red",    code: "#B8312F", dark: false },
  { name: "Pink",   code: "#E3A1B5", dark: false },
  { name: "Yellow", code: "#E6B94A", dark: false },
  { name: "Orange", code: "#E08A3C", dark: false },
  { name: "Green",  code: "#4C7A5A", dark: false },
  { name: "Blue",   code: "#4A78B5", dark: false },
  { name: "Navy",   code: "#1F2D52", dark: true },
  { name: "Purple", code: "#7A4E9A", dark: true },
  { name: "Maroon", code: "#6B1F3A", dark: true }
];

/* The four groups of clothes (id is used inside the code, label is shown on the page) */
const CATEGORIES = [
  { id: "top",    label: "Tops" },
  { id: "bottom", label: "Bottoms" },
  { id: "shoes",  label: "Shoes" },
  { id: "acc",    label: "Accessories" }
];

/* All clothing items, grouped by category.
   file = the drawing in images/style-profile/
   who  = which collections can wear it */
const ITEMS = {
  top: [
    { id: "tshirt", name: "T-shirt", file: "item-tshirt.png", who: ["Women", "Men", "Kids"] },
    { id: "hoodie", name: "Hoodie",  file: "item-hoodie.png", who: ["Women", "Men", "Kids"] }
  ],
  bottom: [
    { id: "trousers", name: "Trousers", file: "item-trousers.png", who: ["Women", "Men", "Kids"] },
    { id: "skirt",    name: "Skirt",    file: "item-skirt.png",    who: ["Women"] }
  ],
  shoes: [
    { id: "loafers",  name: "Loafers",  file: "item-loafers.png",  who: ["Women", "Men"] },
    { id: "heels",    name: "Heels",    file: "item-heels.png",    who: ["Women"] },
    { id: "sneakers", name: "Sneakers", file: "item-sneakers.png", who: ["Kids"] },
    { id: "clogs",    name: "Clogs",    file: "item-clogs.png",    who: ["Women", "Men", "Kids"] }
  ],
  acc: [
    { id: "bag",        name: "Bag",        file: "item-bag.png",        who: ["Women", "Men", "Kids"] },
    { id: "sunglasses", name: "Sunglasses", file: "item-sunglasses.png", who: ["Women"] }
  ]
};

/* The 15 looks of the Clock the Fit page. Each look is one object.
   The photos are in images/looks/ */
const LOOKS = [
  { name: "Layered Neutrals", cat: "Casual", img: "look-01-layered-neutrals.jpg",
    alt: "Beige overshirt over a cream shirt and brown tie with wide light-blue jeans and white sneakers",
    colours: "Beige + Cream + Light Blue", occ: "College day or coffee run",
    tip: "Stack beige over cream and let the denim bring the cool tone." },

  { name: "Ivory Double-Breasted", cat: "Formal", img: "look-06-ivory-double-breasted.jpg",
    alt: "Ivory double-breasted suit with a brown tie and white shoes",
    colours: "Ivory + Brown + White", occ: "Wedding or formal dinner",
    tip: "Dress tone on tone in ivory and keep the brown tie as your 10% accent." },

  { name: "Ivory Prince Coat", cat: "Desi", img: "look-11-ivory-prince-coat.jpg",
    alt: "Ivory prince coat with gold embroidery over a long kurta",
    colours: "Ivory + Gold", occ: "Wedding or Eid",
    tip: "Let the embroidery be the only decoration and keep everything else plain." },

  { name: "Quiet Polo", cat: "Casual", img: "look-02-quiet-polo.jpg",
    alt: "Cream polo shirt with wide taupe trousers and white sneakers",
    colours: "Cream + Taupe + White", occ: "Weekend lunch",
    tip: "Soft colours with wide trousers look relaxed and still neat." },

  { name: "Black & White Classic", cat: "Formal", img: "look-07-black-and-white-classic.jpg",
    alt: "White shirt with black pleated trousers, brown belt and black loafers beside a folded shirt and a watch",
    colours: "White + Black + Brown", occ: "Office meeting or interview",
    tip: "Match your belt with your watch strap for a polished finish." },

  { name: "Satin Modest Set", cat: "Desi", img: "look-12-satin-modest-set.jpg",
    alt: "Chocolate brown satin top with lace trim, champagne satin skirt and a soft pink scarf",
    colours: "Chocolate Brown + Champagne", occ: "Eid or a family dinner",
    tip: "Match the scarf to the skirt and let the lace on the top add detail." },

  { name: "Charcoal Overshirt", cat: "Casual", img: "look-03-charcoal-overshirt.jpg",
    alt: "Open charcoal overshirt over a white tee with beige baggy jeans and white sneakers",
    colours: "Charcoal + White + Beige", occ: "Friday hangout",
    tip: "Wear the overshirt open over a white tee and keep the trousers light." },

  { name: "Tweed Blazer Set", cat: "Formal", img: "look-08-tweed-blazer-set.jpg",
    alt: "Brown tweed blazer over a white shirt with dark brown wide trousers, black bag and heels",
    colours: "Tweed Brown + White + Dark Brown", occ: "Office or presentation",
    tip: "Gold accessories warm up brown tones." },

  { name: "Paisley Shawl Tunic", cat: "Desi", img: "look-13-paisley-shawl-tunic.jpg",
    alt: "Brown tunic with a paisley fringe shawl and wide blue jeans",
    colours: "Brown + Paisley + Denim Blue", occ: "Winter get-together",
    tip: "Let the shawl carry the pattern and keep the tunic one solid colour." },

  { name: "Olive Trench", cat: "Casual", img: "look-04-olive-trench.jpg",
    alt: "Long olive trench coat over a black top and wide jeans with a black shoulder bag",
    colours: "Olive + Black + Denim Blue", occ: "Cool-weather city walk",
    tip: "A long coat over wide jeans stretches your outline. Keep the inner layer black." },

  { name: "Taupe Office Chic", cat: "Formal", img: "look-09-taupe-office-chic.jpg",
    alt: "White open shirt over a black top with taupe pleated trousers, gold watch, black bag and heels",
    colours: "White + Black + Taupe", occ: "Business lunch",
    tip: "Use black for belt, bag and shoes and keep your metals gold." },

  { name: "Waistcoat Kurta", cat: "Desi", img: "look-14-waistcoat-kurta.jpg",
    alt: "Brown waistcoat over a black kurta on a mannequin",
    colours: "Brown + Black", occ: "Family function",
    tip: "A brown waistcoat adds warmth over a dark kurta." },

  { name: "Crisp White Shirt", cat: "Casual", img: "look-05-crisp-white-shirt.jpg",
    alt: "Oversized white shirt with wide blue jeans, black shoulder bag and white sneakers",
    colours: "White + Denim Blue + Black", occ: "Brunch or campus",
    tip: "Let the black bag be your single dark accent." },

  { name: "Black Three-Piece", cat: "Formal", img: "look-10-black-three-piece.jpg",
    alt: "Black blazer, waistcoat and wide trousers with a white shirt and black tie",
    colours: "Black + White", occ: "Formal event or interview",
    tip: "One-colour dressing in black looks sharp. Add a crisp white shirt." },

  { name: "Ivory Embroidered Sherwani", cat: "Desi", img: "look-15-ivory-embroidered-sherwani.jpg",
    alt: "Ivory embroidered sherwani jacket with matching trousers on a mannequin",
    colours: "Ivory + Cream", occ: "Mehndi or wedding",
    tip: "Tone-on-tone ivory looks rich. Finish with cream shoes." }
];

/* The 6 locked looks of the Exclusive Styles page (photos are in images/exclusive/) */
const LUXE = [
  { name: "Midnight Gala",    image: "exclusive-1.jpg" },
  { name: "Champagne Brunch", image: "exclusive-2.jpg" },
  { name: "Velvet Evening",   image: "exclusive-3.jpg" },
  { name: "Silk Garden",      image: "exclusive-4.jpg" },
  { name: "Olive Heritage",   image: "exclusive-5.jpg" },
  { name: "Gold Atelier",     image: "exclusive-6.jpg" }
];


/* =====================================================
   2. HELPERS (small functions used by more than one page)
   ===================================================== */

/* Save something in the browser (localStorage), so it is still there
   when the user comes back. The data is turned into text with JSON.stringify.
   try/catch = "try this, and if the browser blocks it, do nothing". */
function saveToBrowser(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    // storage is not available, so we simply do not save
  }
}

/* Read something back from the browser. Returns null if nothing was saved. */
function loadFromBrowser(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch (error) {
    return null;
  }
}

/* Find a colour (name, code, dark) from its name, for example "Pink" */
function findColour(colourName) {
  for (let i = 0; i < COLOURS.length; i++) {
    if (COLOURS[i].name === colourName) {
      return COLOURS[i];
    }
  }
  return COLOURS[0];
}

/* Make a normal button. When it is clicked, the function "whenClicked" runs. */
function makeButton(text, className, whenClicked) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = className;
  button.textContent = text;
  button.onclick = whenClicked;
  return button;
}

/* Make one pill button. If it is the selected one, it gets the extra class "on".
   When it is clicked, we call whenPicked with the value of this pill. */
function makePill(label, value, selectedValue, whenPicked) {
  let className = "pill";
  if (value === selectedValue) {
    className = "pill on";
  }
  return makeButton(label, className, function () {
    whenPicked(value);
  });
}


/* =====================================================
   3. MENU BUTTON (phones)
   ===================================================== */
function setupMenu() {
  const menuButton = document.getElementById("menuBtn");
  const menu = document.getElementById("mainNav");

  menuButton.onclick = function () {
    // classList.toggle adds the class "open" if it is missing, and removes it if it is there.
    // In style.css, nav.open is the version of the menu that is visible.
    menu.classList.toggle("open");
  };
}


/* =====================================================
   4. PAGE 3: STYLE PROFILE
   ===================================================== */

/* These variables remember what the user chose.
   Each category stores the chosen clothing item and the chosen colour. */
let profile = loadFromBrowser("stylelab_profile");
if (profile === null) {
  // nothing was saved before, so start with these default choices
  profile = {
    collection: "Women",
    top:    { item: "tshirt",   colour: "Pink" },
    bottom: { item: "trousers", colour: "Navy" },
    shoes:  { item: "loafers",  colour: "Brown" },
    acc:    { item: "bag",      colour: "Brown" }
  };
}
let currentCategory = "top";   // which tab is open (Tops, Bottoms, Shoes or Accessories)

/* Get the list of items of one category that the chosen collection can wear */
function getItemsFor(categoryId) {
  const allItems = ITEMS[categoryId];
  const allowed = [];
  for (let i = 0; i < allItems.length; i++) {
    if (allItems[i].who.indexOf(profile.collection) !== -1) {
      allowed.push(allItems[i]);
    }
  }
  return allowed;
}

/* Find one item by its id, for example findItem("top", "hoodie") */
function findItem(categoryId, itemId) {
  const allItems = ITEMS[categoryId];
  for (let i = 0; i < allItems.length; i++) {
    if (allItems[i].id === itemId) {
      return allItems[i];
    }
  }
  return allItems[0];
}

/* If the chosen item is not allowed for the chosen collection
   (for example Heels for Men), switch to the first item that is allowed. */
function fixChoices() {
  for (let i = 0; i < CATEGORIES.length; i++) {
    const id = CATEGORIES[i].id;
    const allowed = getItemsFor(id);
    let found = false;
    for (let j = 0; j < allowed.length; j++) {
      if (allowed[j].id === profile[id].item) {
        found = true;
      }
    }
    if (found === false) {
      profile[id].item = allowed[0].id;
    }
  }
}

/* Functions that run when the user clicks something */
function pickCollection(collectionName) {
  profile.collection = collectionName;
  drawProfilePage();
}

function pickCategory(categoryId) {
  currentCategory = categoryId;
  drawProfilePage();
}

/* Make one clothing button (drawing + name) */
function makeTile(item) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "tile";
  if (item.id === profile[currentCategory].item) {
    button.className = "tile on";
  }
  button.innerHTML = '<img src="images/style-profile/' + item.file + '" alt=""><span>' + item.name + '</span>';
  button.onclick = function () {
    profile[currentCategory].item = item.id;
    drawProfilePage();
  };
  return button;
}

/* Make one colour circle */
function makeDot(colour) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "dot";
  if (colour.name === profile[currentCategory].colour) {
    button.className = "dot on";
  }
  button.style.background = colour.code;
  button.title = colour.name;
  button.onclick = function () {
    profile[currentCategory].colour = colour.name;
    drawProfilePage();
  };
  return button;
}

/* Draw the whole page again from the current choices */
function drawProfilePage() {
  fixChoices();

  // Step 1: Women / Men / Kids buttons
  const collectionBox = document.getElementById("cols");
  collectionBox.innerHTML = "";
  const collections = ["Women", "Men", "Kids"];
  for (let i = 0; i < collections.length; i++) {
    collectionBox.appendChild(makePill(collections[i], collections[i], profile.collection, pickCollection));
  }

  // Step 2: Tops / Bottoms / Shoes / Accessories buttons
  const tabBox = document.getElementById("tabs");
  tabBox.innerHTML = "";
  for (let i = 0; i < CATEGORIES.length; i++) {
    tabBox.appendChild(makePill(CATEGORIES[i].label, CATEGORIES[i].id, currentCategory, pickCategory));
  }

  // Clothing buttons of the open tab
  const tileBox = document.getElementById("tiles");
  tileBox.innerHTML = "";
  const items = getItemsFor(currentCategory);
  for (let i = 0; i < items.length; i++) {
    tileBox.appendChild(makeTile(items[i]));
  }

  // Colour circles, and the name of the chosen colour
  document.getElementById("cname").textContent = profile[currentCategory].colour;
  const dotBox = document.getElementById("dots");
  dotBox.innerHTML = "";
  for (let i = 0; i < COLOURS.length; i++) {
    dotBox.appendChild(makeDot(COLOURS[i]));
  }

  // Preview on the right: one coloured box for each category
  const previewBox = document.getElementById("preview");
  previewBox.innerHTML = "";
  for (let i = 0; i < CATEGORIES.length; i++) {
    const category = CATEGORIES[i];
    const item = findItem(category.id, profile[category.id].item);
    const colour = findColour(profile[category.id].colour);

    const wrapper = document.createElement("div");

    // the coloured box (class "dark" turns the drawing lines white, see style.css)
    const box = document.createElement("div");
    box.className = "pbox";
    if (colour.dark === true) {
      box.className = "pbox dark";
    }
    box.style.backgroundColor = colour.code;

    const picture = document.createElement("img");
    picture.src = "images/style-profile/" + item.file;
    picture.alt = colour.name + " " + item.name.toLowerCase();
    box.appendChild(picture);

    // the text under the box, for example "Tops: Pink t-shirt"
    const caption = document.createElement("p");
    caption.className = "pcap";
    caption.textContent = category.label + ": " + colour.name + " " + item.name.toLowerCase();

    wrapper.appendChild(box);
    wrapper.appendChild(caption);
    previewBox.appendChild(wrapper);
  }

  // Remember the choices for next time
  saveToBrowser("stylelab_profile", profile);
}

function setupProfilePage() {
  drawProfilePage();
}


/* =====================================================
   5. PAGE 4: CLOCK THE FIT
   ===================================================== */

let currentFilter = "All";   // which filter button is selected

/* The category "Desi" is shown on the page as "Desi & Traditional" */
function categoryLabel(cat) {
  if (cat === "Desi") {
    return "Desi & Traditional";
  }
  return cat;
}

function pickFilter(filterName) {
  currentFilter = filterName;
  drawClockPage();
}

/* Make the card of one look */
function makeLookCard(look) {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML =
    '<img class="photo" src="images/looks/' + look.img + '" alt="' + look.alt + '" loading="lazy">' +
    '<span class="badge">' + categoryLabel(look.cat) + '</span>' +
    '<h3>' + look.name + '</h3>' +
    '<p><b>Colours:</b> ' + look.colours + '</p>' +
    '<p><b>Occasion:</b> ' + look.occ + '</p>' +
    '<p><b>Tip:</b> ' + look.tip + '</p>';

  // The Save Look button. When clicked it only changes its own text and style.
  // Nothing is saved anywhere (no array, no localStorage).
  const saveButton = makeButton("Save Look", "btn ghost", function () {
    if (saveButton.textContent === "Save Look") {
      saveButton.textContent = "Saved";
      saveButton.className = "btn";
    } else {
      saveButton.textContent = "Save Look";
      saveButton.className = "btn ghost";
    }
  });
  card.appendChild(saveButton);

  return card;
}

/* Draw the whole page again */
function drawClockPage() {
  // Filter buttons
  const filterBox = document.getElementById("filters");
  filterBox.innerHTML = "";
  filterBox.appendChild(makePill("All looks", "All", currentFilter, pickFilter));
  filterBox.appendChild(makePill("Casual", "Casual", currentFilter, pickFilter));
  filterBox.appendChild(makePill("Formal", "Formal", currentFilter, pickFilter));
  filterBox.appendChild(makePill("Desi & Traditional", "Desi", currentFilter, pickFilter));

  // The look cards (only the looks that match the filter)
  const gallery = document.getElementById("gallery");
  gallery.innerHTML = "";
  let shownCount = 0;
  for (let i = 0; i < LOOKS.length; i++) {
    if (currentFilter === "All" || LOOKS[i].cat === currentFilter) {
      gallery.appendChild(makeLookCard(LOOKS[i]));
      shownCount = shownCount + 1;
    }
  }
  document.getElementById("count").textContent = "Showing " + shownCount + " of " + LOOKS.length + " looks";
}

function setupClockPage() {
  drawClockPage();
}


/* =====================================================
   6. PAGE 5: EXCLUSIVE STYLES (a demo: it never unlocks)
   ===================================================== */

/* The small padlock drawing (SVG) shown on the locked cards */
const LOCK_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
  '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';

function setupExclusivePage() {
  // Make the six locked cards
  const box = document.getElementById("luxe");
  for (let i = 0; i < LUXE.length; i++) {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML =
      '<div class="imgwrap">' +
        '<img src="images/exclusive/' + LUXE[i].image + '" alt="">' +
        '<div class="lock">' + LOCK_ICON + 'Locked look</div>' +
      '</div>' +
      '<h3>' + LUXE[i].name + '</h3>' +
      '<p>Unlock Premium to read the styling note.</p>';
    box.appendChild(card);
  }

  // The message box
  const modal = document.getElementById("modal");

  function openModal() {
    modal.hidden = false;
  }
  function closeModal() {
    modal.hidden = true;
  }

  // Every "Unlock Premium" button opens the message box. Nothing is ever unlocked.
  const unlockButtons = document.querySelectorAll(".unlock-btn");
  for (let i = 0; i < unlockButtons.length; i++) {
    unlockButtons[i].onclick = openModal;
  }

  // Three ways to close it: Cancel button, click on the dark area, Escape key
  document.getElementById("mCancel").onclick = closeModal;

  modal.onclick = function (event) {
    if (event.target === modal) {
      closeModal();
    }
  };

  document.onkeydown = function (event) {
    if (event.key === "Escape") {
      closeModal();
    }
  };
}


/* =====================================================
   7. PAGE 6: CONTACT AND FEEDBACK FORM
   ===================================================== */

/* Returns true if the text looks like an email: one @, text before it,
   and a dot with text after the @ (for example name@example.com) */
function isValidEmail(email) {
  const atPosition = email.indexOf("@");
  const lastDot = email.lastIndexOf(".");

  if (email.indexOf(" ") !== -1) return false;                  // no spaces allowed
  if (atPosition < 1) return false;                             // needs text before the @
  if (atPosition !== email.lastIndexOf("@")) return false;      // only one @
  if (lastDot < atPosition + 2) return false;                   // needs a dot after the @ with text between
  if (lastDot === email.length - 1) return false;               // needs text after the dot
  return true;
}

function setupContactPage() {
  const form = document.getElementById("f");

  // This runs when the user presses "Submit feedback"
  form.onsubmit = function (event) {
    event.preventDefault();   // stop the browser from reloading the page

    // Read what the user typed (trim removes spaces at the start and end)
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("msg").value.trim();
    const rating = document.querySelector('input[name="rate"]:checked');   // null if nothing is chosen

    // Check each field. An empty text "" means "no error".
    let nameError = "";
    let emailError = "";
    let messageError = "";
    let ratingError = "";

    if (name.length < 2) {
      nameError = "Please enter your name (at least 2 letters).";
    }
    if (isValidEmail(email) === false) {
      emailError = "Please enter a valid email, like name@example.com.";
    }
    if (message.length < 10) {
      messageError = "Please write at least 10 characters of feedback.";
    }
    if (rating === null) {
      ratingError = "Please choose a rating from 1 to 5.";
    }

    // Show the error messages (or clear them)
    document.getElementById("e1").textContent = nameError;
    document.getElementById("e2").textContent = emailError;
    document.getElementById("e3").textContent = messageError;
    document.getElementById("e4").textContent = ratingError;

    // If there is any error, stop here
    if (nameError !== "" || emailError !== "" || messageError !== "" || ratingError !== "") {
      return;
    }

    // Everything is correct: hide the form and show the thank-you message
    form.style.display = "none";
    document.getElementById("thanks").style.display = "block";
    document.getElementById("tname").textContent = name;
  };

  // "Send another message" clears the form and shows it again
  document.getElementById("again").onclick = function () {
    form.reset();
    form.style.display = "block";
    document.getElementById("thanks").style.display = "none";
  };
}


/* =====================================================
   8. START: run the code of the page that is open
   ===================================================== */

setupMenu();   // the menu exists on every page

// Each page has one special box. If the box exists, we are on that page.
if (document.getElementById("cols") !== null) {
  setupProfilePage();
}
if (document.getElementById("gallery") !== null) {
  setupClockPage();
}
if (document.getElementById("luxe") !== null) {
  setupExclusivePage();
}
if (document.getElementById("f") !== null) {
  setupContactPage();
}
