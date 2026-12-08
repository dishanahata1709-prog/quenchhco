// Quenchh Co. — site scripts
(function () {
  "use strict";

  var WHATSAPP = "916362192772";
  var PRICE = 50;

  // ---------- Mobile navigation ----------
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "Close" : "Menu";
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "Menu";
        toggle.focus();
      }
    });
  }

  // ---------- Order form ----------
  var orderForm = document.getElementById("order-form");
  if (orderForm) {
    var inputs = orderForm.querySelectorAll("input[data-flavour]");
    var countEl = document.getElementById("total-count");
    var priceEl = document.getElementById("total-price");
    var errorEl = document.getElementById("order-error");

    var clamp = function (n) {
      n = parseInt(n, 10);
      if (isNaN(n) || n < 0) return 0;
      return Math.min(n, 200);
    };

    var updateTotal = function () {
      var count = 0;
      inputs.forEach(function (input) {
        input.value = clamp(input.value);
        count += Number(input.value);
      });
      countEl.textContent = count;
      priceEl.textContent = "₹" + (count * PRICE).toLocaleString("en-IN");
      if (count > 0 && errorEl.textContent.indexOf("flavour") > -1) {
        errorEl.textContent = "";
      }
      return count;
    };

    orderForm.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-step]");
      if (!btn) return;
      var input = document.getElementById(btn.dataset.target);
      input.value = clamp(Number(input.value) + Number(btn.dataset.step));
      updateTotal();
    });

    inputs.forEach(function (input) {
      input.addEventListener("input", updateTotal);
    });

    // Preselect a flavour when arriving from the flavours page (order.html?flavour=mango)
    var params = new URLSearchParams(window.location.search);
    var pre = params.get("flavour");
    if (pre) {
      var preInput = document.getElementById("q-" + pre);
      if (preInput) preInput.value = 1;
    }
    updateTotal();

    orderForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var count = updateTotal();
      var name = orderForm.elements.name.value.trim();
      var where = orderForm.elements.where.value.trim();
      var when = orderForm.elements.when.value;
      var notes = orderForm.elements.notes.value.trim();

      if (count === 0) {
        errorEl.textContent = "Add at least one flavour to your order.";
        return;
      }
      if (!name) {
        errorEl.textContent = "Enter your name so we know who the order is for.";
        orderForm.elements.name.focus();
        return;
      }
      if (!where) {
        errorEl.textContent = "Tell us where to bring the pops, or say you'll pick up from the stall.";
        orderForm.elements.where.focus();
        return;
      }
      errorEl.textContent = "";

      var lines = ["Hi Quenchh Co! I'd like to order:"];
      inputs.forEach(function (input) {
        if (Number(input.value) > 0) {
          lines.push("- " + input.name + " x " + input.value);
        }
      });
      lines.push("Total: " + count + " pops, ₹" + count * PRICE);
      lines.push("Name: " + name);
      lines.push("Place: " + where);
      if (when) lines.push("Date: " + when);
      if (notes) lines.push("Notes: " + notes);

      var url = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(lines.join("\n"));
      window.open(url, "_blank", "noopener");
    });
  }

  // ---------- Bulk enquiry form: send people back to our thank-you page ----------
  var next = document.getElementById("bulk-next");
  if (next) {
    next.value = new URL("thanks.html", window.location.href).href;
  }
})();
