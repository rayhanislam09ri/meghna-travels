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
/* default packages live in js/data.js (shared with admin panel) */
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
        '<span class="pkg-days">' + p.days + " Days / " + p.nights + " Nights</span>" +
        '<button class="fav-btn" type="button" data-fav="' + MT.esc(p.id) + '" aria-label="Save ' + MT.esc(p.name) + ' to favourites" aria-pressed="' + (MT.favourites().indexOf(p.id) !== -1) + '">' + (MT.favourites().indexOf(p.id) !== -1 ? "\u2764" : "\u2661") + "</button></div>" +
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

/* ---------- footer year ---------- */
document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("yearNow").textContent = new Date().getFullYear();
});

/* ---------- chatbot shell (open/close) ---------- */
document.addEventListener("DOMContentLoaded", function () {
  var panel = document.getElementById("chatPanel");
  var fab = document.getElementById("chatFab");
  function toggle(open) {
    panel.hidden = !open;
    fab.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) {
      if (MT.chatInit) MT.chatInit();
      document.getElementById("chatInput").focus();
    }
  }
  fab.addEventListener("click", function () { toggle(panel.hidden); });
  document.getElementById("chatClose").addEventListener("click", function () { toggle(false); });
});

/* ---------- AI Assistant answers (Bangla + English, site data) ---------- */
MT.chatAnswer = function (raw) {
  var q = " " + String(raw || "").toLowerCase().trim() + " ";
  var pkgs = MT.packages();
  var settings = MT.store.get("meghna_settings", {});
  var hotline = settings.hotline || "+880 1700-000000";
  function has() {
    for (var i = 0; i < arguments.length; i++) if (q.indexOf(arguments[i]) !== -1) return true;
    return false;
  }
  /* specific destination */
  for (var i = 0; i < pkgs.length; i++) {
    var p = pkgs[i];
    var keys = [p.place.toLowerCase(), p.id.replace(/-/g, " ")];
    if (p.id === "coxs-bazar") keys.push("cox", "কক্সবাজার", "কক্স");
    if (p.id === "sajek") keys.push("সাজেক");
    if (p.id === "saint-martin") keys.push("saint", "martin", "সেন্টমার্টিন", "সেন্ট মার্টিন");
    if (p.id === "sundarbans") keys.push("সুন্দরবন");
    if (p.id === "sylhet") keys.push("সিলেট", "jaflong", "জাফলং", "ratargul");
    if (p.id === "bandarban") keys.push("বান্দরবান", "nilgiri", "নীলগিরি");
    if (p.id === "rangamati") keys.push("রাঙ্গামাটি", "kaptai", "কাপ্তাই");
    if (p.id === "kuakata") keys.push("কুয়াকাটা");
    if (p.id === "sreemangal") keys.push("শ্রীমঙ্গল", "sreemangal", "tea", "চা বাগান");
    for (var k = 0; k < keys.length; k++) {
      if (q.indexOf(keys[k]) !== -1) {
        return p.name + " — " + p.days + " days / " + p.nights + " nights, " + MT.money(p.price) +
          " per person (★ " + Number(p.rating).toFixed(1) + ").\n" + p.desc +
          "\nIncluded: " + (p.includes || []).join(", ") +
          ".\nBook from the Booking section below, or tap 'View Details' on the package card.";
      }
    }
  }
  if (has("hello", "hi ", "hey", "আসসালামু", "হ্যালো", "salam")) {
    return "আসসালামু আলাইকুম! আমি Meghna Travels-এর AI Assistant. Package, দাম, booking বা যেকোনো tour সম্পর্কে জিজ্ঞেস করুন — Bangla বা English, যেটা সুবিধা।";
  }
  if (has("price", "cost", "দাম", "কত টাকা", "koto", "budget", "cheap", "সস্তা", "কম দাম")) {
    var sorted = pkgs.slice().sort(function (a, b) { return a.price - b.price; });
    return "আমাদের package গুলো জনপ্রতি " + MT.money(sorted[0].price) + " থেকে " +
      MT.money(sorted[sorted.length - 1].price) + " পর্যন্ত:\n" +
      sorted.map(function (x) { return "• " + x.name + " — " + MT.money(x.price); }).join("\n") +
      "\nসব দামে transport, hotel, guide আর listed খাবার included.";
  }
  if (has("package", "tour", "প্যাকেজ", "ট্যুর", "destination", "কোথায়", "list", "সব")) {
    return "আমাদের " + pkgs.length + "টি package:\n" +
      pkgs.map(function (x) { return "• " + x.name + " (" + x.days + " days) — " + MT.money(x.price); }).join("\n") +
      "\nকোনো একটির নাম লিখলেই বিস্তারিত বলছি।";
  }
  if (has("book", "booking", "বুকিং", "reserve", "কীভাবে", "kivabe", "process", "advance", "payment", "pay", "টাকা দিব", "বিকাশ", "bkash")) {
    return "Booking খুব সহজ:\n1) নিচের Booking section-এ package, date আর persons বেছে form পূরণ করুন\n2) সঙ্গে সঙ্গে booking ID পাবেন\n3) আমরা 2 working hour-এর মধ্যে call করে confirm করব\n4) মাত্র 30% advance দিলেই seat confirm, বাকি টাকা tour-এর দিনে।";
  }
  if (has("cancel", "refund", "বাতিল", "ফেরত")) {
    return "Tour-এর 7+ দিন আগে cancel করলে advance পুরোটা refund. 7 দিনের মধ্যে হলে advance অন্য যেকোনো tour date-এ transfer করা যায় — টাকা নষ্ট হয় না।";
  }
  if (has("child", "baby", "বাচ্চা", "শিশু", "family", "পরিবার")) {
    return "Family tour আমাদের speciality! 5 বছরের নিচে বাচ্চা সম্পূর্ণ free (কোলে), 5–10 বছর বয়সে 40% discount. Child seat লাগলে booking-এর note-এ লিখে দিন।";
  }
  if (has("address", "office", "ঠিকানা", "কোথায় অফিস", "location", "savar", "সাভার", "phone", "number", "hotline", "নম্বর", "call", "যোগাযোগ", "contact", "time", "খোলা", "কখন")) {
    return "আমাদের office: Bank Colony, Savar, Dhaka 1340.\nHotline: " + hotline + " (প্রতিদিন সকাল 8টা – রাত 10টা)\nEmail: hello@meghnatravels.example";
  }
  if (has("start", "departure", "রওনা", "কোথা থেকে", "pickup", "ঢাকা থেকে")) {
    return "বেশিরভাগ tour ঢাকা (সায়েদাবাদ / আরামবাগ) থেকে রওনা হয়। সাভার Bank Colony থেকে pickup চাইলে booking note-এ লিখুন — আমরা ব্যবস্থা করব। Reporting time confirmation-এর পর জানানো হয়।";
  }
  if (has("custom", "corporate", "office tour", "group", "honeymoon", "গ্রুপ", "অফিস")) {
    return "Custom, corporate, study tour আর honeymoon package আমরা বানিয়ে দিই। Contact form-এ date আর group size লিখে পাঠান — এক working day-এর মধ্যে custom plan পাঠিয়ে দেব।";
  }
  if (has("thank", "ধন্যবাদ", "thanks", "ok", "আচ্ছা", "ভালো")) {
    return "ধন্যবাদ! আর কিছু জানতে চাইলে জিজ্ঞেস করুন, অথবা Booking section থেকে সরাসরি seat reserve করুন। শুভ যাত্রা!";
  }
  return "দুঃখিত, ঠিক বুঝতে পারিনি। Package-এর নাম (যেমন Sajek, Cox's Bazar), দাম, booking process বা office-এর ঠিকানা সম্পর্কে জিজ্ঞেস করে দেখুন। সরাসরি কথা বলতে hotline: " + hotline;
};
MT.chatInit = function () {
  if (MT._chatReady) return;
  MT._chatReady = true;
  var box = document.getElementById("chatMessages");
  var quick = document.getElementById("chatQuick");
  function addMsg(text, who) {
    var div = document.createElement("div");
    div.className = "chat-msg " + who;
    div.textContent = text;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
    return div;
  }
  function ask(text) {
    addMsg(text, "user");
    var typing = addMsg("লিখছি...", "bot typing");
    setTimeout(function () {
      typing.remove();
      addMsg(MT.chatAnswer(text), "bot");
    }, 550);
  }
  addMsg("আসসালামু আলাইকুম! আমি Meghna Travels-এর AI Assistant. কোন tour সম্পর্কে জানতে চান?", "bot");
  ["সব package দেখাও", "Sajek-এর দাম কত?", "কীভাবে booking করব?", "Office কোথায়?"].forEach(function (label) {
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    b.addEventListener("click", function () { ask(label); });
    quick.appendChild(b);
  });
  document.getElementById("chatForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var input = document.getElementById("chatInput");
    var text = input.value.trim();
    if (!text) return;
    input.value = "";
    ask(text);
  });
};

/* ---------- apply admin settings (announcement + hotline) ---------- */
document.addEventListener("DOMContentLoaded", function () {
  var s = MT.store.get("meghna_settings", {});
  if (s.announcement) document.getElementById("announcement").textContent = s.announcement;
  if (s.hotline) {
    document.getElementById("hotlineText").textContent = s.hotline;
    document.getElementById("contactHotline").textContent = s.hotline + " (8am–10pm)";
    document.getElementById("footerHotline").textContent = s.hotline;
  }
});

/* ---------- accessibility: close mobile menu with Escape ---------- */
document.addEventListener("keydown", function (e) {
  if (e.key !== "Escape") return;
  var nav = document.getElementById("mainNav");
  if (nav && nav.classList.contains("open")) {
    nav.classList.remove("open");
    document.getElementById("menuBtn").setAttribute("aria-expanded", "false");
    document.getElementById("menuBtn").focus();
  }
  var panel = document.getElementById("chatPanel");
  if (panel && !panel.hidden) {
    panel.hidden = true;
    document.getElementById("chatFab").setAttribute("aria-expanded", "false");
  }
});

/* ---------- scroll reveal animation ---------- */
document.addEventListener("DOMContentLoaded", function () {
  var items = document.querySelectorAll(".reveal:not(.in)");
  if (!("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("in"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  items.forEach(function (el) { io.observe(el); });
});

/* ---------- back to top ---------- */
document.addEventListener("DOMContentLoaded", function () {
  var btn = document.getElementById("toTop");
  if (!btn) return;
  window.addEventListener("scroll", function () { btn.hidden = window.scrollY < 600; }, { passive: true });
  btn.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
});

/* ---------- favourite packages ---------- */
MT.favourites = function () { return MT.store.get("meghna_favourites", []); };
document.addEventListener("click", function (e) {
  var btn = e.target.closest ? e.target.closest("[data-fav]") : null;
  if (!btn) return;
  var id = btn.getAttribute("data-fav");
  var favs = MT.favourites();
  var i = favs.indexOf(id);
  if (i === -1) favs.push(id); else favs.splice(i, 1);
  MT.store.set("meghna_favourites", favs);
  btn.textContent = i === -1 ? "\u2764" : "\u2661";
  btn.setAttribute("aria-pressed", i === -1 ? "true" : "false");
});

/* ---------- newsletter signup ---------- */
document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("newsletterForm");
  if (!form) return;
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var email = document.getElementById("nlEmail").value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { document.getElementById("nlEmail").focus(); return; }
    var list = MT.store.get("meghna_newsletter", []);
    if (list.indexOf(email) === -1) list.push(email);
    MT.store.set("meghna_newsletter", list);
    document.getElementById("newsletterOk").hidden = false;
    form.reset();
  });
});
