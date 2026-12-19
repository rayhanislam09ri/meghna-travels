/* Meghna Travels — website logic */
(function () {
  "use strict";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* sticky header shadow */
  var header = $("#siteHeader");
  function onScroll() { header.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* mobile menu */
  var menuBtn = $("#menuBtn"), nav = $("#mainNav");
  menuBtn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  $$("a", nav).forEach(function (a) {
    a.addEventListener("click", function () {
      nav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
})();

/* ---------- package data + catalogue ---------- */
window.MT = window.MT || {};
MT.DEFAULT_PACKAGES = [
  { id:"coxs-bazar", name:"Cox's Bazar Sea Escape", place:"Cox's Bazar", type:"beach", days:3, nights:2, price:8499, oldPrice:10500, rating:4.9, reviews:412, group:"2–40 people", badge:"Best Seller",
    desc:"Sunrise at Laboni beach, Himchari hills, Inani coral beach and a sunset cruise — with a sea-view hotel on Kolatoli road.",
    includes:["AC bus Dhaka–Cox's Bazar","2 nights sea-view hotel","6 meals","Himchari + Inani tour","Local guide"],
    highlights:["Day 1: Arrive, beach evening, seafood dinner","Day 2: Himchari, Inani, Burmese market","Day 3: Sunrise, free time, return bus"],
    sky:["#f9d976","#f39f5a"], land:"#0e5a5a" },
  { id:"sajek", name:"Sajek Cloud Valley", place:"Sajek", type:"hill", days:2, nights:1, price:6499, oldPrice:7800, rating:4.8, reviews:356, group:"2–30 people", badge:"Winter Offer",
    desc:"Wake up above the clouds in a hilltop cottage, ride the famous chander gari and watch the sun set over the Lushai hills.",
    includes:["Bus + chander gari","1 night hill cottage","4 meals","Konglak hill trek","Guide + entry fees"],
    highlights:["Day 1: Khagrachari, chander gari to Sajek, sunset point","Day 2: Cloud sunrise, Konglak, return"],
    sky:["#cfe8d8","#7fb069"], land:"#386641" },
  { id:"saint-martin", name:"Saint Martin Coral Island", place:"Saint Martin", type:"island", days:3, nights:2, price:9999, oldPrice:12000, rating:4.9, reviews:289, group:"2–36 people", badge:"",
    desc:"Bangladesh's only coral island — crystal water, Chera Dwip boat trip, beach BBQ and starry nights away from the city.",
    includes:["Bus + ship ticket","2 nights beach resort","7 meals + BBQ night","Chera Dwip boat","Guide"],
    highlights:["Day 1: Teknaf ship, island check-in, west beach","Day 2: Chera Dwip, snorkelling point, BBQ","Day 3: Sunrise, return ship + bus"],
    sky:["#a8dadc","#48cae4"], land:"#0077b6" },
  { id:"sundarbans", name:"Sundarbans Mangrove Safari", place:"Sundarbans", type:"forest", days:3, nights:2, price:12499, oldPrice:14500, rating:4.8, reviews:198, group:"10–45 people", badge:"Adventure",
    desc:"Cruise the world's largest mangrove forest — Kotka watch tower, Jamtola beach, deer and crocodile spotting with forest guards.",
    includes:["Launch cabin (shared)","All meals on board","Forest permission + guards","Kotka + Kochikhali tour","Guide"],
    highlights:["Day 1: Khulna boarding, cruise to Kochikhali","Day 2: Kotka, Jamtola beach, canal safari","Day 3: Harbaria, return to Khulna"],
    sky:["#d8f3dc","#40916c"], land:"#1b4332" },
  { id:"sylhet", name:"Sylhet Jaflong & Ratargul", place:"Sylhet", type:"forest", days:2, nights:1, price:5999, oldPrice:7200, rating:4.7, reviews:264, group:"2–40 people", badge:"",
    desc:"Stone-clear rivers of Jaflong, the swamp forest of Ratargul by boat, Lalakhal blue water and seven-colour tea.",
    includes:["AC bus / train option","1 night hotel","4 meals","Boat rides","Guide + entries"],
    highlights:["Day 1: Ratargul boat, Lalakhal, tea garden","Day 2: Jaflong, Tamabil, return"],
    sky:["#fef9c3","#a3b18a"], land:"#588157" },
  { id:"rangamati", name:"Rangamati Kaptai Lake", place:"Rangamati", type:"hill", days:2, nights:1, price:5499, oldPrice:6600, rating:4.7, reviews:176, group:"2–32 people", badge:"",
    desc:"Boat across emerald Kaptai Lake to Shuvolong waterfall, hanging bridge and tribal weaving villages.",
    includes:["AC bus","1 night lake-view hotel","4 meals","Lake boat tour","Guide"],
    highlights:["Day 1: Hanging bridge, lake cruise, Shuvolong","Day 2: Rajban Bihar, weaving village, return"],
    sky:["#bae6fd","#38bdf8"], land:"#0369a1" },
  { id:"bandarban", name:"Bandarban Nilgiri Heights", place:"Bandarban", type:"hill", days:3, nights:2, price:10499, oldPrice:12800, rating:4.9, reviews:231, group:"2–28 people", badge:"Premium",
    desc:"Nilgiri's sea of clouds, Nilachal, Meghla and the golden temple — the best of Bandarban at a relaxed family pace.",
    includes:["AC bus + jeep","2 nights hotel","7 meals","All entry fees","Guide"],
    highlights:["Day 1: Nilachal, Meghla, golden temple","Day 2: Nilgiri sunrise, Chimbuk","Day 3: Sangu river, return"],
    sky:["#e0c3fc","#8e7cc3"], land:"#3d348b" },
  { id:"kuakata", name:"Kuakata Sunrise–Sunset", place:"Kuakata", type:"beach", days:2, nights:1, price:4999, oldPrice:6000, rating:4.6, reviews:143, group:"2–40 people", badge:"Budget Pick",
    desc:"The daughter of the sea — watch sunrise and sunset from the same beach, visit Fatrar Char and the Rakhine village.",
    includes:["AC bus","1 night hotel","4 meals","Fatrar Char boat","Guide"],
    highlights:["Day 1: Beach sunset, Rakhine village","Day 2: Sunrise, Fatrar Char, return"],
    sky:["#fde68a","#f59e0b"], land:"#0f766e" },
  { id:"sreemangal", name:"Sreemangal Tea Country", place:"Sylhet", type:"forest", days:2, nights:1, price:5799, oldPrice:6900, rating:4.8, reviews:205, group:"2–36 people", badge:"",
    desc:"Endless tea gardens, Lawachara rainforest, Madhabpur Lake and the famous seven-layer tea — slow, green and peaceful.",
    includes:["Train / AC bus","1 night eco resort","4 meals","Lawachara guide","Entries"],
    highlights:["Day 1: Tea gardens, Madhabpur Lake","Day 2: Lawachara forest, seven-layer tea, return"],
    sky:["#dcfce7","#86efac"], land:"#166534" }
];
MT.store = {
  get: function (key, fallback) {
    try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch (e) { return fallback; }
  },
  set: function (key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }
};
MT.packages = function () {
  var saved = MT.store.get("meghna_packages", null);
  return (saved && saved.length) ? saved : MT.DEFAULT_PACKAGES.slice();
};
MT.money = function (n) { return "৳" + Number(n || 0).toLocaleString("en-IN"); };
MT.esc = function (s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
};
MT.artwork = function (pkg) {
  var sky = pkg.sky || ["#f9d976", "#f39f5a"], land = pkg.land || "#0e5a5a";
  var id = "g" + pkg.id.replace(/[^a-z0-9]/gi, "");
  return '<svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
    '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">' +
    '<stop offset="0" stop-color="' + sky[0] + '"/><stop offset="1" stop-color="' + sky[1] + '"/></linearGradient></defs>' +
    '<rect width="400" height="200" fill="url(#' + id + ')"/>' +
    '<circle cx="322" cy="46" r="24" fill="#fff7e0" opacity=".95"/>' +
    '<circle cx="322" cy="46" r="40" fill="#fff7e0" opacity=".25"/>' +
    '<path d="M0 138 L90 84 L170 128 L250 70 L340 130 L400 96 L400 200 L0 200Z" fill="' + land + '" opacity=".55"/>' +
    '<path d="M0 162 L110 116 L210 156 L310 108 L400 150 L400 200 L0 200Z" fill="' + land + '"/>' +
    '<path d="M0 182 Q50 170 100 182 T200 182 T300 182 T400 182" fill="none" stroke="#ffffff" stroke-width="2.5" opacity=".5"/></svg>';
};
MT.renderPackages = function (list) {
  var grid = document.getElementById("pkgGrid");
  var empty = document.getElementById("pkgEmpty");
  if (!grid) return;
  empty.hidden = list.length > 0;
  grid.innerHTML = list.map(function (p) {
    return '<article class="pkg-card reveal in">' +
      '<div class="pkg-art">' + MT.artwork(p) +
        (p.badge ? '<span class="pkg-badge">' + MT.esc(p.badge) + "</span>" : "") +
        '<span class="pkg-days">' + p.days + " Days / " + p.nights + " Nights</span></div>" +
      '<div class="pkg-body">' +
        '<span class="pkg-place">' + MT.esc(p.place) + "</span>" +
        '<h3 class="pkg-name">' + MT.esc(p.name) + "</h3>" +
        '<p class="pkg-desc">' + MT.esc(p.desc) + "</p>" +
        '<div class="pkg-meta"><span class="pkg-rating">★ ' + Number(p.rating).toFixed(1) + "</span><span>" + p.reviews + ' reviews</span><span>' + MT.esc(p.group) + "</span></div>" +
        '<div class="pkg-foot"><div class="pkg-price"><small>Per person</small><strong>' + MT.money(p.price) + "</strong>" +
          (p.oldPrice ? "<s>" + MT.money(p.oldPrice) + "</s>" : "") + "</div>" +
          '<button class="btn btn-teal btn-sm" type="button" data-details="' + MT.esc(p.id) + '">View Details</button></div>' +
      "</div></article>";
  }).join("");
};
document.addEventListener("DOMContentLoaded", function () { MT.renderPackages(MT.packages()); });

/* ---------- search / filter / sort ---------- */
MT.applyFilters = function () {
  var q = (document.getElementById("fSearch").value || "").trim().toLowerCase();
  var type = document.getElementById("fType").value;
  var budget = Number(document.getElementById("fBudget").value || 0);
  var sort = document.getElementById("fSort").value;
  var list = MT.packages().filter(function (p) {
    var hay = (p.name + " " + p.place + " " + p.desc + " " + p.type).toLowerCase();
    return (!q || hay.indexOf(q) !== -1) &&
           (!type || p.type === type) &&
           (!budget || p.price <= budget);
  });
  if (sort === "low") list.sort(function (a, b) { return a.price - b.price; });
  else if (sort === "high") list.sort(function (a, b) { return b.price - a.price; });
  else if (sort === "days") list.sort(function (a, b) { return b.days - a.days; });
  else list.sort(function (a, b) { return b.reviews - a.reviews; });
  MT.renderPackages(list);
  document.getElementById("resultCount").textContent =
    list.length + (list.length === 1 ? " package" : " packages") + " found";
};
document.addEventListener("DOMContentLoaded", function () {
  ["fSearch", "fType", "fBudget", "fSort"].forEach(function (id) {
    var el = document.getElementById(id);
    el.addEventListener("input", MT.applyFilters);
    el.addEventListener("change", MT.applyFilters);
  });
  document.getElementById("fClear").addEventListener("click", function () {
    document.getElementById("fSearch").value = "";
    document.getElementById("fType").value = "";
    document.getElementById("fBudget").value = "";
    document.getElementById("fSort").value = "popular";
    MT.applyFilters();
  });
  document.getElementById("filterBar").addEventListener("submit", function (e) { e.preventDefault(); });
  /* destination cards jump into a filtered catalogue */
  Array.prototype.forEach.call(document.querySelectorAll("[data-dest]"), function (card) {
    card.addEventListener("click", function () {
      document.getElementById("fSearch").value = card.getAttribute("data-dest");
      MT.applyFilters();
    });
  });
  MT.applyFilters();
});

/* ---------- package detail modal ---------- */
MT.currentPackage = null;
MT.openPackage = function (id) {
  var p = MT.packages().filter(function (x) { return x.id === id; })[0];
  if (!p) return;
  MT.currentPackage = p;
  document.getElementById("modalArt").innerHTML = MT.artwork(p);
  document.getElementById("modalPlace").textContent = p.place + " · " + p.days + " Days / " + p.nights + " Nights";
  document.getElementById("modalTitle").textContent = p.name;
  document.getElementById("modalMeta").textContent = "★ " + Number(p.rating).toFixed(1) + " (" + p.reviews + " reviews) · " + p.group;
  document.getElementById("modalDesc").textContent = p.desc;
  document.getElementById("modalDays").innerHTML = (p.highlights || []).map(function (h) {
    return "<li>" + MT.esc(h) + "</li>";
  }).join("");
  document.getElementById("modalIncludes").innerHTML = (p.includes || []).map(function (i) {
    return "<li>" + MT.esc(i) + "</li>";
  }).join("");
  document.getElementById("modalPrice").textContent = MT.money(p.price);
  document.getElementById("pkgModal").hidden = false;
  document.body.classList.add("modal-open");
  document.getElementById("modalClose").focus();
};
MT.closePackage = function () {
  document.getElementById("pkgModal").hidden = true;
  document.body.classList.remove("modal-open");
};
document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("pkgGrid").addEventListener("click", function (e) {
    var btn = e.target.closest("[data-details]");
    if (btn) MT.openPackage(btn.getAttribute("data-details"));
  });
  document.getElementById("modalClose").addEventListener("click", MT.closePackage);
  document.getElementById("pkgModal").addEventListener("click", function (e) {
    if (e.target === this) MT.closePackage();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !document.getElementById("pkgModal").hidden) MT.closePackage();
  });
});

/* ---------- online booking ---------- */
MT.fillBookingPackages = function (selectedId) {
  var sel = document.getElementById("bPackage");
  sel.innerHTML = MT.packages().map(function (p) {
    return '<option value="' + MT.esc(p.id) + '">' + MT.esc(p.name) + " — " + MT.money(p.price) + "/person</option>";
  }).join("");
  if (selectedId) sel.value = selectedId;
  MT.updateBookingTotal();
};
MT.selectedPackage = function () {
  var id = document.getElementById("bPackage").value;
  return MT.packages().filter(function (p) { return p.id === id; })[0];
};
MT.updateBookingTotal = function () {
  var p = MT.selectedPackage();
  var persons = Math.max(1, Number(document.getElementById("bPersons").value || 1));
  if (!p) return;
  document.getElementById("bookingTotal").innerHTML =
    "Total for " + persons + (persons === 1 ? " person" : " persons") + ": <strong>" +
    MT.money(p.price * persons) + "</strong> · Advance (30%): " + MT.money(Math.round(p.price * persons * 0.3));
};
document.addEventListener("DOMContentLoaded", function () {
  var dateEl = document.getElementById("bDate");
  dateEl.min = new Date().toISOString().slice(0, 10);
  MT.fillBookingPackages();
  ["bPackage", "bPersons"].forEach(function (id) {
    document.getElementById(id).addEventListener("input", MT.updateBookingTotal);
    document.getElementById(id).addEventListener("change", MT.updateBookingTotal);
  });
  document.getElementById("modalBook").addEventListener("click", function () {
    if (MT.currentPackage) MT.fillBookingPackages(MT.currentPackage.id);
    MT.closePackage();
    document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
  });
  document.getElementById("bookingForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var p = MT.selectedPackage();
    var name = document.getElementById("bName").value.trim();
    var phone = document.getElementById("bPhone").value.trim();
    var date = dateEl.value;
    var persons = Number(document.getElementById("bPersons").value);
    var err = document.getElementById("bookingError");
    var success = document.getElementById("bookingSuccess");
    function fail(msg) { err.textContent = msg; err.hidden = false; success.hidden = true; }
    if (!p) return fail("Please choose a tour package.");
    if (!date) return fail("Please choose your travel date.");
    if (date < dateEl.min) return fail("Travel date cannot be in the past.");
    if (!persons || persons < 1 || persons > 50) return fail("Persons must be between 1 and 50.");
    if (name.length < 3) return fail("Please write your full name.");
    if (!/^01[3-9]\d{8}$/.test(phone.replace(/[\s-]/g, ""))) return fail("Please write a valid Bangladeshi mobile number (01XXXXXXXXX).");
    err.hidden = true;
    var booking = {
      id: "MT-" + Date.now().toString(36).toUpperCase().slice(-6),
      packageId: p.id, packageName: p.name, date: date, persons: persons,
      name: name, phone: phone,
      note: document.getElementById("bNote").value.trim(),
      total: p.price * persons, status: "Pending",
      createdAt: new Date().toISOString()
    };
    var all = MT.store.get("meghna_bookings", []);
    all.unshift(booking);
    MT.store.set("meghna_bookings", all);
    success.innerHTML = "<strong>Booking request received!</strong><br>Your booking ID: <strong>" +
      booking.id + "</strong><br>" + MT.esc(p.name) + " · " + date + " · " + persons +
      " persons · Total " + MT.money(booking.total) +
      "<br>We will call " + MT.esc(phone) + " within 2 working hours to confirm.";
    success.hidden = false;
    success.scrollIntoView({ behavior: "smooth", block: "center" });
  });
});

/* ---------- contact form ---------- */
document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("cName").value.trim();
    var contact = document.getElementById("cContact").value.trim();
    var message = document.getElementById("cMessage").value.trim();
    var err = document.getElementById("contactError");
    if (name.length < 3) { err.textContent = "Please write your name."; err.hidden = false; return; }
    if (contact.length < 6) { err.textContent = "Please write a mobile number or email we can reply to."; err.hidden = false; return; }
    if (message.length < 8) { err.textContent = "Please write a little more in your message."; err.hidden = false; return; }
    err.hidden = true;
    var all = MT.store.get("meghna_messages", []);
    all.unshift({ id: "MSG-" + Date.now().toString(36).toUpperCase().slice(-6),
      name: name, contact: contact, message: message, read: false,
      createdAt: new Date().toISOString() });
    MT.store.set("meghna_messages", all);
    document.getElementById("contactOk").hidden = false;
    this.reset();
  });
});
