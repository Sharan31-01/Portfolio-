/**
 * main.js
 * Progressive-enhancement script for the portfolio site.
 * - Accessible mobile nav toggle (button controls visibility + aria-expanded)
 * - Accessible client-side validation for the contact form
 * Nothing here is required for the page to be usable; all markup works
 * without JavaScript (the form still submits; the nav is a plain list).
 */

(function () {
  "use strict";

  /* ---------------- Mobile navigation toggle ---------------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("primary-nav");

  if (toggle && nav) {
    // Start closed on small screens only; CSS handles layout either way.
    var setState = function (isOpen) {
      toggle.setAttribute("aria-expanded", String(isOpen));
      nav.setAttribute("data-state", isOpen ? "open" : "closed");
    };

    setState(false);

    toggle.addEventListener("click", function () {
      var isOpen = toggle.getAttribute("aria-expanded") === "true";
      setState(!isOpen);
    });

    // Close the menu when a link inside it is chosen (mobile).
    nav.addEventListener("click", function (event) {
      if (event.target.tagName === "A" && window.innerWidth <= 672) {
        setState(false);
      }
    });

    // Reset to a sane state on resize past the mobile breakpoint.
    window.addEventListener("resize", function () {
      if (window.innerWidth > 672) {
        nav.removeAttribute("data-state");
        toggle.setAttribute("aria-expanded", "false");
      } else if (nav.getAttribute("data-state") === null) {
        setState(false);
      }
    });
  }

  /* ---------------- Contact form validation ---------------- */
  var form = document.getElementById("contact-form");
  if (!form) return;

  var statusBox = document.getElementById("form-status");

  var fields = {
    name: {
      el: document.getElementById("name"),
      validate: function (value) {
        return value.trim().length >= 2 ? "" : "Please enter your full name (at least 2 characters).";
      },
    },
    email: {
      el: document.getElementById("email"),
      validate: function (value) {
        var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return pattern.test(value.trim()) ? "" : "Please enter a valid email address, e.g. name@example.com.";
      },
    },
    subject: {
      el: document.getElementById("subject"),
      validate: function (value) {
        return value.trim().length >= 3 ? "" : "Please enter a subject (at least 3 characters).";
      },
    },
    message: {
      el: document.getElementById("message"),
      validate: function (value) {
        return value.trim().length >= 10 ? "" : "Please enter a message of at least 10 characters.";
      },
    },
  };

  function showFieldError(key, message) {
    var field = fields[key];
    var wrapper = field.el.closest(".form-field");
    var errorEl = document.getElementById(key + "-error");
    if (message) {
      wrapper.setAttribute("data-invalid", "true");
      field.el.setAttribute("aria-invalid", "true");
      if (errorEl) errorEl.textContent = message;
    } else {
      wrapper.removeAttribute("data-invalid");
      field.el.setAttribute("aria-invalid", "false");
      if (errorEl) errorEl.textContent = "";
    }
  }

  function validateField(key) {
    var field = fields[key];
    var message = field.validate(field.el.value);
    showFieldError(key, message);
    return message === "";
  }

  // Validate on blur for immediate, non-disruptive feedback.
  Object.keys(fields).forEach(function (key) {
    fields[key].el.addEventListener("blur", function () {
      validateField(key);
    });
  });

  function announceStatus(message, tone) {
    statusBox.textContent = message;
    statusBox.setAttribute("data-visible", "true");
    statusBox.setAttribute("data-tone", tone);
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var allValid = Object.keys(fields)
      .map(validateField)
      .every(Boolean);

    if (!allValid) {
      announceStatus(
        "There are errors in the form. Please review the highlighted fields above.",
        "error"
      );
      var firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // No backend is wired up in this skeleton — replace this block with
    // a fetch() call to your API or form service (e.g. Formspree, Netlify).
    announceStatus(
      "Thanks! Your message has been prepared for sending. Connect a backend endpoint in js/main.js to deliver it.",
      "success"
    );
    form.reset();
  });
})();
