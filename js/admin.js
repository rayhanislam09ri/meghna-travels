/* Meghna Travels — separate admin panel logic */
(function () {
  "use strict";
  var ADMIN_PASSWORD = "admin123";
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  window.AD = { $, $$ };
  AD.store = {
    get: function (key, fallback) {
      try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
      catch (e) { return fallback; }
    },
    set: function (key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {} }
  };
  AD.esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  AD.money = function (n) { return "৳" + Number(n || 0).toLocaleString("en-IN"); };

  function showAdmin() {
    $("#loginView").hidden = true;
    $("#adminView").hidden = false;
    $("#adminDate").textContent = new Date().toLocaleDateString("en-GB",
      { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    if (AD.refreshAll) AD.refreshAll();
  }
  $("#loginForm").addEventListener("submit", function (e) {
    e.preventDefault();
    if ($("#loginPassword").value === ADMIN_PASSWORD) {
      try { sessionStorage.setItem("meghna_admin", "1"); } catch (err) {}
      $("#loginError").hidden = true;
      showAdmin();
    } else {
      $("#loginError").hidden = false;
    }
  });
  $("#logoutBtn").addEventListener("click", function () {
    try { sessionStorage.removeItem("meghna_admin"); } catch (err) {}
    location.reload();
  });
  /* tabs */
  var titles = { dashboard: "Dashboard", packages: "Tour Packages", bookings: "Bookings", inbox: "Inbox", settings: "Settings" };
  $$(".side-nav button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      $$(".side-nav button").forEach(function (b) { b.classList.toggle("active", b === btn); });
      var tab = btn.getAttribute("data-tab");
      $$(".panel").forEach(function (p) { p.hidden = p.id !== "panel-" + tab; });
      $("#adminTitle").textContent = titles[tab] || "Admin";
      if (AD.refreshAll) AD.refreshAll();
    });
  });
  try {
    if (sessionStorage.getItem("meghna_admin") === "1") showAdmin();
  } catch (err) {}
})();

/* ---------- dashboard + bookings ---------- */
(function () {
  var $ = AD.$;
  AD.packages = function () {
    var saved = AD.store.get("meghna_packages", null);
    return (saved && saved.length) ? saved : (window.MT.DEFAULT_PACKAGES || []).slice();
  };
  AD.bookings = function () { return AD.store.get("meghna_bookings", []); };
  AD.messages = function () { return AD.store.get("meghna_messages", []); };

  function bookingRows(list, compact) {
    if (!list.length) return '<p class="empty-note">No bookings yet. New website bookings will appear here.</p>';
    var rows = list.map(function (b) {
      var st = (b.status || "Pending").toLowerCase();
      return "<tr><td><strong>" + AD.esc(b.id) + "</strong><br><small>" +
        AD.esc(new Date(b.createdAt).toLocaleDateString("en-GB")) + "</small></td>" +
        "<td>" + AD.esc(b.packageName) + "<br><small>" + AD.esc(b.date) + " · " + b.persons + " persons</small></td>" +
        "<td>" + AD.esc(b.name) + "<br><small>" + AD.esc(b.phone) + "</small>" +
        (b.note ? "<br><small>Note: " + AD.esc(b.note) + "</small>" : "") + "</td>" +
        "<td><strong>" + AD.money(b.total) + "</strong></td>" +
        '<td><span class="status status-' + st + '">' + AD.esc(b.status || "Pending") + "</span></td>" +
        (compact ? "" : '<td><div class="row-actions">' +
          '<button class="btn-mini" data-book-act="confirm" data-id="' + AD.esc(b.id) + '">Confirm</button>' +
          '<button class="btn-mini" data-book-act="cancel" data-id="' + AD.esc(b.id) + '">Cancel</button>' +
          '<button class="btn-mini danger" data-book-act="delete" data-id="' + AD.esc(b.id) + '">Delete</button>' +
          "</div></td>") + "</tr>";
    }).join("");
    return '<div class="table-wrap"><table><thead><tr><th>Booking</th><th>Package</th><th>Guest</th><th>Total</th><th>Status</th>' +
      (compact ? "" : "<th>Actions</th>") + "</tr></thead><tbody>" + rows + "</tbody></table></div>";
  }

  AD.renderDashboard = function () {
    var bookings = AD.bookings(), messages = AD.messages();
    var pending = bookings.filter(function (b) { return (b.status || "Pending") === "Pending"; }).length;
    var unread = messages.filter(function (m) { return !m.read; }).length;
    $("#statPackages").textContent = AD.packages().length;
    $("#statBookings").textContent = bookings.length;
    $("#statPending").textContent = pending + " pending";
    $("#statRevenue").textContent = AD.money(bookings.reduce(function (sum, b) {
      return sum + (b.status === "Cancelled" ? 0 : Number(b.total || 0));
    }, 0));
    $("#statMessages").textContent = unread;
    $("#latestBookings").innerHTML = bookingRows(bookings.slice(0, 5), true);
    var q = (($("#bookingSearch") || {}).value || "").trim().toLowerCase();
    var shown = q ? bookings.filter(function (b) {
      return (b.id + " " + b.packageName + " " + b.name + " " + b.phone + " " + (b.status || "")).toLowerCase().indexOf(q) !== -1;
    }) : bookings;
    $("#bookingList").innerHTML = bookingRows(shown, false);
    var bb = $("#bookingBadge"), ib = $("#inboxBadge");
    bb.hidden = pending === 0; bb.textContent = pending;
    ib.hidden = unread === 0; ib.textContent = unread;
  };

  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-book-act]");
    if (!btn) return;
    var id = btn.getAttribute("data-id"), act = btn.getAttribute("data-book-act");
    var bookings = AD.bookings();
    if (act === "delete") {
      if (!confirm("Delete booking " + id + "?")) return;
      bookings = bookings.filter(function (b) { return b.id !== id; });
    } else {
      bookings.forEach(function (b) {
        if (b.id === id) b.status = act === "confirm" ? "Confirmed" : "Cancelled";
      });
    }
    AD.store.set("meghna_bookings", bookings);
    AD.refreshAll();
  });

  AD.refreshAll = function () {
    AD.renderDashboard();
    if (AD.renderPackages) AD.renderPackages();
    if (AD.renderInbox) AD.renderInbox();
    if (AD.renderSettings) AD.renderSettings();
  };
  document.addEventListener("DOMContentLoaded", function () {
    if (!$("#adminView").hidden) AD.refreshAll();
  });
})();

/* ---------- package add / edit / delete ---------- */
(function () {
  var $ = AD.$;
  function savePackages(list) { AD.store.set("meghna_packages", list); }
  AD.renderPackages = function () {
    var list = AD.packages();
    if (!list.length) { $("#adminPkgList").innerHTML = '<p class="empty-note">No packages. Add one above.</p>'; return; }
    $("#adminPkgList").innerHTML = '<div class="table-wrap"><table><thead><tr><th>Package</th><th>Type</th><th>Duration</th><th>Price</th><th>Actions</th></tr></thead><tbody>' +
      list.map(function (p) {
        return "<tr><td><strong>" + AD.esc(p.name) + "</strong><br><small>" + AD.esc(p.place) + "</small></td>" +
          "<td>" + AD.esc(p.type) + "</td><td>" + p.days + "D / " + p.nights + "N</td>" +
          "<td><strong>" + AD.money(p.price) + "</strong></td>" +
          '<td><div class="row-actions"><button class="btn-mini" data-pkg-edit="' + AD.esc(p.id) + '">Edit</button>' +
          '<button class="btn-mini danger" data-pkg-del="' + AD.esc(p.id) + '">Delete</button></div></td></tr>';
      }).join("") + "</tbody></table></div>";
  };
  function resetForm() {
    $("#pkgForm").reset();
    $("#pId").value = ""; $("#pDays").value = 3; $("#pNights").value = 2;
    $("#pkgFormTitle").textContent = "Add New Package";
    $("#pkgSubmit").textContent = "Add Package";
    $("#pkgCancel").hidden = true;
  }
  document.addEventListener("DOMContentLoaded", function () {
    $("#pkgCancel").addEventListener("click", resetForm);
    $("#pkgForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var list = AD.packages();
      var id = $("#pId").value || ("pkg-" + Date.now().toString(36));
      var existing = list.filter(function (p) { return p.id === id; })[0] || {};
      var pkg = {
        id: id,
        name: $("#pName").value.trim(),
        place: $("#pPlace").value.trim(),
        type: $("#pType").value,
        badge: $("#pBadge").value.trim(),
        days: Number($("#pDays").value), nights: Number($("#pNights").value),
        price: Number($("#pPrice").value), oldPrice: Number($("#pOldPrice").value || 0),
        desc: $("#pDesc").value.trim(),
        includes: $("#pIncludes").value.split(",").map(function (x) { return x.trim(); }).filter(Boolean),
        highlights: existing.highlights || ["Day 1: Departure and sightseeing", "Final day: Free time and return"],
        rating: existing.rating || 4.8, reviews: existing.reviews || 0,
        group: existing.group || "2–40 people",
        sky: existing.sky || ["#f9d976", "#f39f5a"], land: existing.land || "#0e5a5a"
      };
      if (!pkg.name || !pkg.place || !pkg.price || !pkg.desc) return;
      var idx = list.findIndex(function (p) { return p.id === id; });
      if (idx >= 0) list[idx] = pkg; else list.unshift(pkg);
      savePackages(list);
      resetForm();
      $("#pkgSaved").hidden = false;
      setTimeout(function () { $("#pkgSaved").hidden = true; }, 3500);
      AD.refreshAll();
    });
    document.addEventListener("click", function (e) {
      var editBtn = e.target.closest("[data-pkg-edit]");
      var delBtn = e.target.closest("[data-pkg-del]");
      if (editBtn) {
        var p = AD.packages().filter(function (x) { return x.id === editBtn.getAttribute("data-pkg-edit"); })[0];
        if (!p) return;
        $("#pId").value = p.id; $("#pName").value = p.name; $("#pPlace").value = p.place;
        $("#pType").value = p.type; $("#pBadge").value = p.badge || "";
        $("#pDays").value = p.days; $("#pNights").value = p.nights;
        $("#pPrice").value = p.price; $("#pOldPrice").value = p.oldPrice || "";
        $("#pDesc").value = p.desc; $("#pIncludes").value = (p.includes || []).join(", ");
        $("#pkgFormTitle").textContent = "Edit Package";
        $("#pkgSubmit").textContent = "Save Changes";
        $("#pkgCancel").hidden = false;
        $("#pkgForm").scrollIntoView({ behavior: "smooth" });
      }
      if (delBtn) {
        var id = delBtn.getAttribute("data-pkg-del");
        if (!confirm("Delete this package from the website?")) return;
        savePackages(AD.packages().filter(function (p) { return p.id !== id; }));
        AD.refreshAll();
      }
    });
  });
})();

/* ---------- inbox + settings + reset ---------- */
(function () {
  var $ = AD.$;
  AD.renderInbox = function () {
    var list = AD.messages();
    if (!list.length) { $("#inboxList").innerHTML = '<p class="empty-note">No messages yet. Contact-form messages will appear here.</p>'; return; }
    $("#inboxList").innerHTML = list.map(function (m) {
      return '<article class="msg-card' + (m.read ? "" : " unread") + '">' +
        '<div class="msg-head"><strong>' + AD.esc(m.name) + " · " + AD.esc(m.contact) + "</strong>" +
        "<small>" + AD.esc(new Date(m.createdAt).toLocaleString("en-GB")) + "</small></div>" +
        "<p>" + AD.esc(m.message) + "</p>" +
        '<div class="row-actions">' +
        (m.read ? "" : '<button class="btn-mini" data-msg-read="' + AD.esc(m.id) + '">Mark as read</button>') +
        '<button class="btn-mini danger" data-msg-del="' + AD.esc(m.id) + '">Delete</button></div></article>';
    }).join("");
  };
  AD.renderSettings = function () {
    var s = AD.store.get("meghna_settings", {});
    if (document.activeElement !== $("#sAnnouncement")) $("#sAnnouncement").value = s.announcement || "";
    if (document.activeElement !== $("#sHotline")) $("#sHotline").value = s.hotline || "";
  };
  document.addEventListener("DOMContentLoaded", function () {
    document.addEventListener("click", function (e) {
      var readBtn = e.target.closest("[data-msg-read]");
      var delBtn = e.target.closest("[data-msg-del]");
      if (readBtn) {
        var list = AD.messages();
        list.forEach(function (m) { if (m.id === readBtn.getAttribute("data-msg-read")) m.read = true; });
        AD.store.set("meghna_messages", list);
        AD.refreshAll();
      }
      if (delBtn) {
        if (!confirm("Delete this message?")) return;
        AD.store.set("meghna_messages",
          AD.messages().filter(function (m) { return m.id !== delBtn.getAttribute("data-msg-del"); }));
        AD.refreshAll();
      }
    });
    $("#settingsForm").addEventListener("submit", function (e) {
      e.preventDefault();
      AD.store.set("meghna_settings", {
        announcement: $("#sAnnouncement").value.trim(),
        hotline: $("#sHotline").value.trim()
      });
      $("#settingsSaved").hidden = false;
      setTimeout(function () { $("#settingsSaved").hidden = true; }, 3500);
    });
    $("#resetDemo").addEventListener("click", function () {
      if (!confirm("Reset all demo data? Packages, bookings, messages and settings will return to the original state.")) return;
      ["meghna_packages", "meghna_bookings", "meghna_messages", "meghna_settings"].forEach(function (k) {
        try { localStorage.removeItem(k); } catch (err) {}
      });
      AD.refreshAll();
      alert("Demo data has been reset.");
    });
  });
})();

/* ---------- booking search ---------- */
document.addEventListener("DOMContentLoaded", function () {
  var s = document.getElementById("bookingSearch");
  if (s) s.addEventListener("input", function () { if (window.AD && AD.renderDashboard) AD.renderDashboard(); });
});

/* ---------- export bookings as CSV ---------- */
document.addEventListener("click", function (e) {
  if (!e.target || e.target.id !== "exportCsv") return;
  var rows = [["Booking ID","Date","Package","Travel Date","Persons","Guest","Phone","Total BDT","Status"]];
  (window.AD ? AD.bookings() : []).forEach(function (b) {
    rows.push([b.id, new Date(b.createdAt).toISOString().slice(0,10), b.packageName, b.date, b.persons, b.name, b.phone, b.total, b.status || "Pending"]);
  });
  var csv = rows.map(function (r) {
    return r.map(function (c) { return '"' + String(c == null ? "" : c).replace(/"/g, '""') + '"'; }).join(",");
  }).join("\n");
  var a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }));
  a.download = "meghna-travels-bookings.csv";
  a.click();
  URL.revokeObjectURL(a.href);
});
