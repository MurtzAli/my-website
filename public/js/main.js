/*
 * Aangan Realty — site behaviour.
 * Plain JavaScript, no build step, no dependencies.
 */
(function () {
  "use strict";

  /*
   * FORM ENDPOINT
   * Paste a Formspree, Basin, Getform or similar endpoint here to receive enquiries, e.g.
   * formEndpoint: "https://formspree.io/f/your-form-id"
   * While this is empty, forms validate and finish in demo mode without sending anything.
   */
  var SITE_CONFIG = {
    formEndpoint: "",
    officePhone: "+92 42 555 0148"
  };

  var DATA = window.AANGAN_DATA || { agents: [], zones: [], budgets: { sale: [], rent: [] }, properties: [] };
  var prefersReducedMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  function $(selector, context) {
    return (context || document).querySelector(selector);
  }

  function $all(selector, context) {
    return Array.prototype.slice.call((context || document).querySelectorAll(selector));
  }

  function escapeHTML(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (character) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character];
    });
  }

  function purposeLabel(purpose) {
    return purpose === "rent" ? "For rent" : "For sale";
  }

  function propertyById(id) {
    for (var i = 0; i < DATA.properties.length; i += 1) {
      if (DATA.properties[i].id === id) return DATA.properties[i];
    }
    return null;
  }

  /* ---------------------------------------------------------------------
   * Mobile navigation
   * ------------------------------------------------------------------- */
  function initNav() {
    var toggle = $("[data-nav-toggle]");
    var nav = $("#site-nav");
    if (!toggle || !nav) return;

    function setNav(open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.documentElement.classList.toggle("nav-open", open);
    }

    toggle.addEventListener("click", function () {
      setNav(!nav.classList.contains("is-open"));
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setNav(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setNav(false);
        toggle.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (!nav.classList.contains("is-open")) return;
      if (nav.contains(event.target) || toggle.contains(event.target)) return;
      setNav(false);
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 920 && nav.classList.contains("is-open")) setNav(false);
    });
  }

  /* ---------------------------------------------------------------------
   * Budget options and hero search
   * ------------------------------------------------------------------- */
  function fillBudgetOptions(select, purpose, selected) {
    if (!select) return;
    var options = DATA.budgets[purpose] || [];
    var html = '<option value="">Any budget</option>';
    options.forEach(function (option) {
      html += '<option value="' + escapeHTML(option.value) + '">' + escapeHTML(option.label) + "</option>";
    });
    select.innerHTML = html;
    var hasSelected = options.some(function (option) { return option.value === selected; });
    select.value = hasSelected ? selected : "";
  }

  function initSearchForms() {
    $all("[data-search-form]").forEach(function (form) {
      var budget = $("[data-budget-select]", form);
      var hint = $("[data-search-hint]", form);
      var radios = $all('input[name="purpose"]', form);

      function currentPurpose() {
        var checked = form.querySelector('input[name="purpose"]:checked');
        return checked && checked.value === "rent" ? "rent" : "sale";
      }

      function update(resetBudget) {
        var purpose = currentPurpose();
        fillBudgetOptions(budget, purpose, resetBudget || !budget ? "" : budget.value);
        if (hint) {
          var count = DATA.properties.filter(function (property) { return property.purpose === purpose; }).length;
          hint.textContent = count + (purpose === "rent" ? " homes to rent" : " homes for sale");
        }
      }

      radios.forEach(function (radio) {
        radio.addEventListener("change", function () { update(true); });
      });

      update(false);
    });
  }

  /* ---------------------------------------------------------------------
   * Property directory: filtering, sorting and URL sync
   * ------------------------------------------------------------------- */
  function matchesBudget(property, budget) {
    if (!budget) return true;
    if (property.purpose === "sale") {
      if (budget === "upto-1.5cr") return property.price < 15000000;
      if (budget === "1.5-3cr") return property.price >= 15000000 && property.price < 30000000;
      if (budget === "3-5cr") return property.price >= 30000000 && property.price < 50000000;
      if (budget === "5cr-plus") return property.price >= 50000000;
      return true;
    }
    if (budget === "upto-1lakh") return property.price < 100000;
    if (budget === "1lakh-plus") return property.price >= 100000;
    return true;
  }

  function listingCardHTML(property) {
    var image = property.images && property.images[0] ? property.images[0] : { src: "", alt: "" };
    var href = "property-" + encodeURIComponent(property.id) + ".html";
    return (
      '<article class="listing-card" data-listing-id="' + escapeHTML(property.id) + '">' +
        '<div class="listing-card__media">' +
          '<img src="' + escapeHTML(image.src) + '" alt="' + escapeHTML(image.alt) + '" loading="lazy" decoding="async">' +
          '<span class="badge badge--' + escapeHTML(property.purpose) + '">' + escapeHTML(purposeLabel(property.purpose)) + "</span>" +
        "</div>" +
        '<div class="listing-card__body">' +
          '<p class="listing-card__place">' + escapeHTML(property.location) + "</p>" +
          '<h3 class="listing-card__title"><a class="listing-card__link" href="' + href + '">' + escapeHTML(property.title) + "</a></h3>" +
          '<ul class="listing-card__facts" aria-label="Property facts">' +
            "<li>" + escapeHTML(property.beds) + " beds</li>" +
            "<li>" + escapeHTML(property.baths) + " baths</li>" +
            "<li>" + escapeHTML(property.plot) + "</li>" +
          "</ul>" +
          '<div class="listing-card__foot">' +
            '<p class="listing-card__price">' + escapeHTML(property.priceLabel) + "</p>" +
            '<span class="listing-card__type">' + escapeHTML(property.type) + "</span>" +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function initListingDirectory() {
    var form = $("[data-filter-form]");
    var grid = $("[data-listings-grid]");
    if (!form || !grid) return;

    var emptyState = $("[data-empty-state]");
    var summary = $("[data-results-summary]");
    var topClear = $("[data-clear-top]");
    var sortLabels = {
      featured: "Featured first",
      "price-asc": "Price: low to high",
      "price-desc": "Price: high to low",
      "size-desc": "Largest first"
    };
    var allTypes = [];
    DATA.properties.forEach(function (property) {
      if (allTypes.indexOf(property.type) === -1) allTypes.push(property.type);
    });
    var allZones = DATA.zones.map(function (zone) { return zone.slug; });
    var allBudgetValues = function (purpose) {
      return (DATA.budgets[purpose] || []).map(function (budget) { return budget.value; });
    };

    var fields = {
      purposeRadios: $all('input[name="purpose"]', form),
      area: form.querySelector('[name="area"]'),
      type: form.querySelector('[name="type"]'),
      beds: form.querySelector('[name="beds"]'),
      budget: form.querySelector('[name="budget"]'),
      q: form.querySelector('[name="q"]'),
      sort: form.querySelector('[name="sort"]')
    };

    function populateSelect(select, options, placeholder) {
      if (!select) return;
      var html = '<option value="">' + escapeHTML(placeholder) + "</option>";
      options.forEach(function (option) {
        html += '<option value="' + escapeHTML(option.value) + '">' + escapeHTML(option.label) + "</option>";
      });
      select.innerHTML = html;
    }

    populateSelect(fields.area, DATA.zones.map(function (zone) {
      return { value: zone.slug, label: zone.name };
    }), "All areas");
    populateSelect(fields.type, allTypes.map(function (type) {
      return { value: type, label: type };
    }), "Any type");
    populateSelect(fields.beds, [
      { value: "2", label: "2+ bedrooms" },
      { value: "3", label: "3+ bedrooms" },
      { value: "4", label: "4+ bedrooms" },
      { value: "5", label: "5+ bedrooms" }
    ], "Any bedrooms");

    // Show live counts on the Buy / Rent switch.
    $all("[data-purpose-count]", form).forEach(function (element) {
      var count = DATA.properties.filter(function (property) { return property.purpose === element.getAttribute("data-purpose-count"); }).length;
      element.textContent = String(count);
    });

    function checkedPurpose() {
      var checked = form.querySelector('input[name="purpose"]:checked');
      return checked && checked.value === "rent" ? "rent" : "sale";
    }

    function defaultState() {
      return { purpose: "sale", area: "", type: "", beds: "", budget: "", q: "", sort: "featured" };
    }

    function stateFromURL() {
      var params;
      try { params = new URLSearchParams(window.location.search); } catch (error) { params = new URLSearchParams(""); }
      var state = defaultState();
      var purpose = params.get("purpose") === "rent" ? "rent" : "sale";
      state.purpose = purpose;
      var area = params.get("area") || "";
      state.area = allZones.indexOf(area) !== -1 ? area : "";
      var type = params.get("type") || "";
      state.type = allTypes.indexOf(type) !== -1 ? type : "";
      var beds = params.get("beds") || "";
      state.beds = ["2", "3", "4", "5"].indexOf(beds) !== -1 ? beds : "";
      var budget = params.get("budget") || "";
      state.budget = allBudgetValues(purpose).indexOf(budget) !== -1 ? budget : "";
      state.q = (params.get("q") || "").trim().slice(0, 80);
      var sort = params.get("sort") || "featured";
      state.sort = Object.prototype.hasOwnProperty.call(sortLabels, sort) ? sort : "featured";
      return state;
    }

    function stateFromControls() {
      return {
        purpose: checkedPurpose(),
        area: fields.area ? fields.area.value : "",
        type: fields.type ? fields.type.value : "",
        beds: fields.beds ? fields.beds.value : "",
        budget: fields.budget ? fields.budget.value : "",
        q: fields.q ? fields.q.value.trim().slice(0, 80) : "",
        sort: fields.sort ? fields.sort.value : "featured"
      };
    }

    function isDefault(state) {
      var base = defaultState();
      return Object.keys(base).every(function (key) { return base[key] === state[key]; });
    }

    function applyStateToControls(state) {
      fields.purposeRadios.forEach(function (radio) { radio.checked = radio.value === state.purpose; });
      fillBudgetOptions(fields.budget, state.purpose, state.budget);
      if (fields.area) fields.area.value = state.area;
      if (fields.type) fields.type.value = state.type;
      if (fields.beds) fields.beds.value = state.beds;
      if (fields.q) fields.q.value = state.q;
      if (fields.sort) fields.sort.value = state.sort;
    }

    function filteredProperties(state) {
      var tokens = state.q.toLowerCase().split(/\s+/).filter(Boolean);
      var result = DATA.properties.filter(function (property) {
        if (property.purpose !== state.purpose) return false;
        if (state.area && property.zoneSlug !== state.area) return false;
        if (state.type && property.type !== state.type) return false;
        if (state.beds && property.beds < Number(state.beds)) return false;
        if (!matchesBudget(property, state.budget)) return false;
        if (tokens.length) {
          var haystack = [property.title, property.location, property.zone, property.type, property.tagline, property.features.join(" ")].join(" ").toLowerCase();
          if (!tokens.every(function (token) { return haystack.indexOf(token) !== -1; })) return false;
        }
        return true;
      });

      result.sort(function (a, b) {
        if (state.sort === "price-asc") return a.price - b.price || a.rank - b.rank;
        if (state.sort === "price-desc") return b.price - a.price || a.rank - b.rank;
        if (state.sort === "size-desc") return b.plotMarla - a.plotMarla || a.rank - b.rank;
        return a.rank - b.rank;
      });
      return result;
    }

    function summaryText(count, state) {
      if (!count) return "No homes match these filters.";
      var noun = count === 1 ? "home" : "homes";
      var tail = state.purpose === "rent" ? "to rent" : "for sale";
      return count + " " + noun + " " + tail + " in Lahore";
    }

    function syncURL(state) {
      if (window.location.protocol === "file:") return;
      var params = new URLSearchParams();
      if (state.purpose !== "sale") params.set("purpose", state.purpose);
      if (state.area) params.set("area", state.area);
      if (state.type) params.set("type", state.type);
      if (state.beds) params.set("beds", state.beds);
      if (state.budget) params.set("budget", state.budget);
      if (state.q) params.set("q", state.q);
      if (state.sort !== "featured") params.set("sort", state.sort);
      var query = params.toString();
      try {
        window.history.replaceState(null, "", window.location.pathname + (query ? "?" + query : ""));
      } catch (error) {
        /* Browsers can refuse history changes on local files; filtering still works. */
      }
    }

    function render(state, updateURL) {
      var results = filteredProperties(state);
      grid.innerHTML = results.map(listingCardHTML).join("");
      grid.hidden = results.length === 0;
      if (emptyState) emptyState.hidden = results.length !== 0;
      if (summary) summary.textContent = summaryText(results.length, state);
      if (topClear) topClear.hidden = isDefault(state);
      if (updateURL) syncURL(state);
    }

    form.addEventListener("change", function (event) {
      if (event.target && event.target.name === "purpose") {
        fillBudgetOptions(fields.budget, event.target.value, "");
      }
      render(stateFromControls(), true);
    });

    if (fields.q) {
      fields.q.addEventListener("input", function () {
        render(stateFromControls(), true);
      });
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      render(stateFromControls(), true);
    });

    function resetFilters() {
      var base = defaultState();
      applyStateToControls(base);
      render(base, true);
      if (summary) summary.focus({ preventScroll: true });
    }

    $all("[data-clear-filters]").forEach(function (button) {
      button.addEventListener("click", resetFilters);
    });

    window.addEventListener("popstate", function () {
      var state = stateFromURL();
      applyStateToControls(state);
      render(state, false);
    });

    var initialState = stateFromURL();
    applyStateToControls(initialState);
    render(initialState, false);
  }

  /* ---------------------------------------------------------------------
   * Property photo gallery
   * ------------------------------------------------------------------- */
  function initGallery() {
    $all("[data-gallery]").forEach(function (gallery) {
      var main = $("[data-gallery-main]", gallery);
      var count = $("[data-gallery-count]", gallery);
      var thumbs = $all("[data-gallery-thumb]", gallery);
      if (!main || !thumbs.length) return;
      var index = 0;

      function selectThumb(nextIndex, moveFocus) {
        index = (nextIndex + thumbs.length) % thumbs.length;
        var thumb = thumbs[index];
        main.src = thumb.getAttribute("data-src") || "";
        main.alt = thumb.getAttribute("data-alt") || "";
        if (count) count.textContent = (index + 1) + " / " + thumbs.length;
        thumbs.forEach(function (button, buttonIndex) {
          var active = buttonIndex === index;
          button.classList.toggle("is-active", active);
          button.setAttribute("aria-pressed", active ? "true" : "false");
        });
        if (moveFocus) thumb.focus();
      }

      thumbs.forEach(function (thumb, thumbIndex) {
        thumb.addEventListener("click", function () { selectThumb(thumbIndex, false); });
        thumb.addEventListener("keydown", function (event) {
          if (event.key === "ArrowRight" || event.key === "ArrowDown") {
            event.preventDefault();
            selectThumb(thumbIndex + 1, true);
          } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
            event.preventDefault();
            selectThumb(thumbIndex - 1, true);
          } else if (event.key === "Home") {
            event.preventDefault();
            selectThumb(0, true);
          } else if (event.key === "End") {
            event.preventDefault();
            selectThumb(thumbs.length - 1, true);
          }
        });
      });

      selectThumb(0, false);
    });
  }

  /* ---------------------------------------------------------------------
   * Lead forms: validation, prefill and submission
   * ------------------------------------------------------------------- */
  var validators = {
    name: function (value) {
      return value.trim().length >= 2 ? "" : "Please enter your full name.";
    },
    phone: function (value) {
      var digits = value.replace(/\D/g, "");
      return digits.length >= 10 && digits.length <= 15 ? "" : "Enter a valid phone number, for example 0300 1234567.";
    },
    email: function (value) {
      if (!value.trim()) return "";
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()) ? "" : "Enter a valid email address, or leave this field blank.";
    },
    message: function (value) {
      return value.trim().length >= 10 ? "" : "Please add a little more detail (at least 10 characters).";
    },
    choice: function (value) {
      return value ? "" : "Please choose an option.";
    }
  };

  function fieldErrorElement(input) {
    return input.id ? document.getElementById(input.id + "-error") : null;
  }

  function validateField(input) {
    var rule = input.getAttribute("data-rule");
    if (!rule || !validators[rule]) return true;
    var message = validators[rule](input.value || "");
    var error = fieldErrorElement(input);
    if (message) {
      input.setAttribute("aria-invalid", "true");
      if (error) {
        error.textContent = message;
        error.hidden = false;
      }
      return false;
    }
    input.removeAttribute("aria-invalid");
    if (error) {
      error.textContent = "";
      error.hidden = true;
    }
    return true;
  }

  function validateForm(form) {
    var fields = $all("[data-rule]", form);
    var firstInvalid = null;
    fields.forEach(function (input) {
      var valid = validateField(input);
      if (!valid && !firstInvalid) firstInvalid = input;
    });
    if (firstInvalid) {
      firstInvalid.focus();
      return false;
    }
    return true;
  }

  function clearFormFeedback(form) {
    $all('[aria-invalid="true"]', form).forEach(function (input) { input.removeAttribute("aria-invalid"); });
    $all(".field__error", form).forEach(function (error) {
      error.textContent = "";
      error.hidden = true;
    });
    var alert = $(".form-alert", form);
    if (alert) {
      alert.textContent = "";
      alert.hidden = true;
    }
  }

  function showFormSuccess(form, formData) {
    var wrap = form.closest("[data-form-wrap]") || form.parentElement;
    var previous = $("[data-form-success]", wrap);
    if (previous) previous.remove();

    var rawName = String(formData.get("name") || "").trim();
    var firstName = rawName ? rawName.split(/\s+/)[0] : "there";
    var isDemo = !SITE_CONFIG.formEndpoint;

    var success = document.createElement("div");
    success.className = "form-success";
    success.setAttribute("data-form-success", "");
    success.setAttribute("role", "status");
    success.setAttribute("tabindex", "-1");
    success.innerHTML =
      '<span class="form-success__mark" aria-hidden="true">' +
        '<svg viewBox="0 0 48 48" width="48" height="48" focusable="false">' +
          '<circle cx="24" cy="24" r="23" fill="none" stroke="currentColor" stroke-width="1.5"/>' +
          '<path d="M14.5 24.5l6.2 6.2 12.8-13.4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
        "</svg>" +
      "</span>" +
      "<h3>Thank you, " + escapeHTML(firstName) + ".</h3>" +
      "<p>" + (isDemo
        ? "Your details passed our checks. This site is in demo mode, so nothing has been sent yet. Connect a form endpoint in <code>js/main.js</code> to start receiving enquiries."
        : "We have received your message and will be in touch within one working day.") +
      "</p>" +
      '<button class="btn btn--outline btn--small" type="button" data-form-reset>Send another message</button>';

    form.hidden = true;
    wrap.appendChild(success);

    success.querySelector("[data-form-reset]").addEventListener("click", function () {
      success.remove();
      form.hidden = false;
      form.reset();
      clearFormFeedback(form);
      var firstField = form.querySelector("input:not([type=\"hidden\"]):not([name=\"_gotcha\"]), select, textarea");
      if (firstField) firstField.focus();
    });

    success.focus({ preventScroll: true });
    if (typeof success.scrollIntoView === "function") {
      success.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "nearest" });
    }
  }

  function initForms() {
    $all("[data-lead-form]").forEach(function (form) {
      $all("[data-rule]", form).forEach(function (input) {
        var eventName = input.tagName === "SELECT" ? "change" : "input";
        input.addEventListener(eventName, function () {
          if (input.getAttribute("aria-invalid") === "true") validateField(input);
        });
      });

      form.addEventListener("submit", function (event) {
        event.preventDefault();
        var honeypot = form.querySelector('[name="_gotcha"]');
        var formData = new FormData(form);

        if (honeypot && honeypot.value) {
          showFormSuccess(form, formData);
          return;
        }
        if (!validateForm(form)) return;

        var submit = form.querySelector('[type="submit"]');
        var originalLabel = submit ? submit.textContent : "";
        var alert = $(".form-alert", form);
        if (alert) {
          alert.hidden = true;
          alert.textContent = "";
        }
        if (submit) {
          submit.disabled = true;
          submit.textContent = "Sending…";
        }
        form.setAttribute("aria-busy", "true");

        var request;
        if (SITE_CONFIG.formEndpoint) {
          request = fetch(SITE_CONFIG.formEndpoint, {
            method: "POST",
            body: formData,
            headers: { Accept: "application/json" }
          }).then(function (response) {
            if (!response.ok) throw new Error("The form endpoint returned " + response.status);
            return response;
          });
        } else {
          request = new Promise(function (resolve) { window.setTimeout(resolve, 400); });
        }

        request.then(function () {
          form.removeAttribute("aria-busy");
          showFormSuccess(form, formData);
        }).catch(function () {
          form.removeAttribute("aria-busy");
          if (!alert) {
            alert = document.createElement("p");
            alert.className = "form-alert";
            alert.setAttribute("role", "alert");
            form.appendChild(alert);
          }
          alert.textContent = "We could not send your message just now. Please try again, or call us on " + SITE_CONFIG.officePhone + ".";
          alert.hidden = false;
        }).finally(function () {
          if (submit) {
            submit.disabled = false;
            submit.textContent = originalLabel;
          }
        });
      });
    });
  }

  function initContactInterest() {
    var select = document.getElementById("contact-interest");
    if (!select) return;
    var map = {
      buying: "Buying a home",
      selling: "Selling a home",
      renting: "Renting a home",
      valuation: "Book a valuation",
      something: "Something else"
    };
    var params;
    try { params = new URLSearchParams(window.location.search); } catch (error) { return; }
    var interest = map[params.get("interest") || ""];
    if (!interest) return;
    var exists = $all("option", select).some(function (option) { return option.value === interest; });
    if (exists) select.value = interest;
  }

  function initYear() {
    var year = String(new Date().getFullYear());
    $all("[data-year]").forEach(function (element) { element.textContent = year; });
  }

  /* ------------------------------------------------------------------ */

  initNav();
  initSearchForms();
  initListingDirectory();
  initGallery();
  initForms();
  initContactInterest();
  initYear();

  // Small public helper for pages that want to read sample data from the console.
  window.Aangan = {
    data: DATA,
    getProperty: propertyById
  };
})();
