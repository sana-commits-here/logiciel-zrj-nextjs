/* Contact page — form validation (demo mode) and interactive location map */
(function () {
  "use strict";

  /* ======================================================================
     CONTACT FORM
     No backend is connected yet. To connect one, set FORM_ENDPOINT to the
     URL of your form handler (e.g. a serverless function or form service
     that accepts a JSON POST). While it is empty the form runs in demo mode
     and clearly tells the visitor that nothing has been sent.
     ====================================================================== */
  var FORM_ENDPOINT = "";

  var LANG = (document.documentElement.lang || "en").toLowerCase().slice(0, 2);
  var TEXTS = {
    en: {
    required: "This field is required.",
    email: "Please enter a valid email address (e.g. name@company.com).",
    phone: "Please enter a valid phone number.",
    demoTitle: function (n) { return "Thank you, " + n + " — your message is ready."; },
    demoBody: 'This form is currently in demonstration mode and is not yet connected to a mail service, so your message has <strong>not</strong> been sent. Please call <a href="tel:+15144169098">514-416-9098</a> or email <a href="mailto:services@logicielzrj.com">services@logicielzrj.com</a> to reach the team directly.',
    sentTitle: "Thank you — your message has been sent.",
    sentBody: "A member of the Logiciel ZRJ team will get back to you.",
    failTitle: "Your message could not be sent.",
    failBody: 'Please try again, call <a href="tel:+15144169098">514-416-9098</a> or email <a href="mailto:services@logicielzrj.com">services@logicielzrj.com</a>.'
  },
    fr: {
    required: "Ce champ est obligatoire.",
    email: "Veuillez entrer une adresse courriel valide (ex. nom@entreprise.com).",
    phone: "Veuillez entrer un numéro de téléphone valide.",
    demoTitle: function (n) { return "Merci, " + n + " — votre message est prêt."; },
    demoBody: 'Ce formulaire est présentement en mode démonstration et n’est pas encore relié à un service de courriel : votre message n’a donc <strong>pas</strong> été envoyé. Veuillez téléphoner au <a href="tel:+15144169098">514-416-9098</a> ou écrire à <a href="mailto:services@logicielzrj.com">services@logicielzrj.com</a> pour joindre l’équipe directement.',
    sentTitle: "Merci — votre message a été envoyé.",
    sentBody: "Un membre de l’équipe Logiciel ZRJ communiquera avec vous.",
    failTitle: "Votre message n’a pas pu être envoyé.",
    failBody: 'Veuillez réessayer, téléphoner au <a href="tel:+15144169098">514-416-9098</a> ou écrire à <a href="mailto:services@logicielzrj.com">services@logicielzrj.com</a>.'
  },
    it: {
    required: "Questo campo è obbligatorio.",
    email: "Inserisci un indirizzo email valido (es. nome@azienda.com).",
    phone: "Inserisci un numero di telefono valido.",
    demoTitle: function (n) { return "Grazie, " + n + " — il tuo messaggio è pronto."; },
    demoBody: 'Questo modulo è attualmente in modalità dimostrativa e non è ancora collegato a un servizio di posta, quindi il tuo messaggio <strong>non</strong> è stato inviato. Chiama il <a href="tel:+15144169098">514-416-9098</a> o scrivi a <a href="mailto:services@logicielzrj.com">services@logicielzrj.com</a> per contattare direttamente il team.',
    sentTitle: "Grazie — il tuo messaggio è stato inviato.",
    sentBody: "Un membro del team Logiciel ZRJ ti risponderà al più presto.",
    failTitle: "Non è stato possibile inviare il tuo messaggio.",
    failBody: 'Riprova, chiama il <a href="tel:+15144169098">514-416-9098</a> o scrivi a <a href="mailto:services@logicielzrj.com">services@logicielzrj.com</a>.'
  },
    es: {
    required: "Este campo es obligatorio.",
    email: "Introduzca una dirección de correo electrónico válida (p. ej., nombre@empresa.com).",
    phone: "Introduzca un número de teléfono válido.",
    demoTitle: function (n) { return "Gracias, " + n + " — su mensaje está listo."; },
    demoBody: 'Este formulario está actualmente en modo de demostración y aún no está conectado a un servicio de correo, por lo que su mensaje <strong>no</strong> se ha enviado. Llame al <a href="tel:+15144169098">514-416-9098</a> o escriba a <a href="mailto:services@logicielzrj.com">services@logicielzrj.com</a> para comunicarse directamente con el equipo.',
    sentTitle: "Gracias — su mensaje ha sido enviado.",
    sentBody: "Un miembro del equipo de Logiciel ZRJ se pondrá en contacto con usted.",
    failTitle: "No se pudo enviar su mensaje.",
    failBody: 'Vuelva a intentarlo, llame al <a href="tel:+15144169098">514-416-9098</a> o escriba a <a href="mailto:services@logicielzrj.com">services@logicielzrj.com</a>.'
  },
    ar: {
    required: "هذا الحقل مطلوب.",
    email: "يرجى إدخال عنوان بريد إلكتروني صالح (مثال: name@company.com).",
    phone: "يرجى إدخال رقم هاتف صالح.",
    demoTitle: function (n) { return "شكرًا لك، " + n + " — رسالتك جاهزة."; },
    demoBody: 'هذا النموذج يعمل حاليًا في وضع العرض التوضيحي ولم يُربط بعد بخدمة بريد، لذلك <strong>لم</strong> تُرسل رسالتك. يرجى الاتصال على <bdi><a href="tel:+15144169098">514-416-9098</a></bdi> أو مراسلة <bdi><a href="mailto:services@logicielzrj.com">services@logicielzrj.com</a></bdi> للتواصل مع الفريق مباشرة.',
    sentTitle: "شكرًا لك — تم إرسال رسالتك.",
    sentBody: "سيتواصل معك أحد أعضاء فريق Logiciel ZRJ.",
    failTitle: "تعذّر إرسال رسالتك.",
    failBody: 'يرجى المحاولة مرة أخرى، أو الاتصال على <bdi><a href="tel:+15144169098">514-416-9098</a></bdi> أو مراسلة <bdi><a href="mailto:services@logicielzrj.com">services@logicielzrj.com</a></bdi>.'
  }
  };
  var TEXT = TEXTS[LANG] || TEXTS.en;

  var form = document.getElementById("contact-form");
  if (form) {
    var status = document.getElementById("form-status");
    var submitBtn = form.querySelector('button[type="submit"]');
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    // Preselect "Request a demo" when arriving from a REQUEST A DEMO button
    var params = new URLSearchParams(window.location.search);
    var subject = form.elements.subject;
    if (params.get("reason") === "demo" && subject) subject.value = "demo";

    function fieldWrap(input) { return input.closest(".field"); }

    function validateField(input) {
      var wrap = fieldWrap(input);
      var errorEl = wrap.querySelector(".field-error");
      var value = input.value.trim();
      var message = "";
      if (input.required && !value) {
        message = input.getAttribute("data-required-msg") || TEXT.required;
      } else if (input.type === "email" && value && !emailPattern.test(value)) {
        message = TEXT.email;
      } else if (input.type === "tel" && value && !/^[0-9+().\-\s]{7,}$/.test(value)) {
        message = TEXT.phone;
      }
      wrap.classList.toggle("has-error", Boolean(message));
      input.setAttribute("aria-invalid", message ? "true" : "false");
      if (errorEl) errorEl.textContent = message;
      return !message;
    }

    var fields = Array.prototype.slice.call(form.querySelectorAll("input, select, textarea"));
    fields.forEach(function (input) {
      input.addEventListener("blur", function () {
        if (input.value.trim() || fieldWrap(input).classList.contains("has-error")) validateField(input);
      });
      input.addEventListener("input", function () {
        if (fieldWrap(input).classList.contains("has-error")) validateField(input);
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      status.classList.remove("is-shown");
      var firstInvalid = null;
      fields.forEach(function (input) {
        if (!validateField(input) && !firstInvalid) firstInvalid = input;
      });
      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      var data = {};
      fields.forEach(function (input) { data[input.name] = input.value.trim(); });

      if (!FORM_ENDPOINT) {
        showStatus(TEXT.demoTitle(data.firstName), TEXT.demoBody);
        return;
      }

      submitBtn.disabled = true;
      fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data)
      })
        .then(function (res) {
          if (!res.ok) throw new Error("Request failed");
          form.reset();
          showStatus(TEXT.sentTitle, TEXT.sentBody);
        })
        .catch(function () {
          showStatus(TEXT.failTitle, TEXT.failBody);
        })
        .then(function () { submitBtn.disabled = false; });
    });

    function showStatus(title, body) {
      status.innerHTML = "<strong>" + escapeHtml(title) + "</strong><p>" + body + "</p>";
      status.classList.add("is-shown");
      status.focus();
    }

    function escapeHtml(str) {
      return str.replace(/[&<>"']/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
      });
    }
  }

  /* ======================================================================
     LOCATION MAP — markers, tooltip, connecting lines to head office
     ====================================================================== */
  var map = document.querySelector(".world-map");
  if (!map) return;

  var markers = Array.prototype.slice.call(map.querySelectorAll(".map-marker"));
  var tip = map.querySelector(".map-tip");
  var linesSvg = map.querySelector(".map-lines");
  var hq = map.querySelector(".map-marker--hq");
  var cards = document.querySelectorAll(".loc-card[data-loc]");
  var lineFor = {};

  function pct(el, prop) { return parseFloat(el.style.getPropertyValue(prop)); }

  // Draw a gentle arc from the head office to each other location
  if (hq && linesSvg) {
    var hx = pct(hq, "--x") * 10;
    var hy = pct(hq, "--y") * 4.14;
    markers.forEach(function (m) {
      if (m === hq) return;
      var x = pct(m, "--x") * 10;
      var y = pct(m, "--y") * 4.14;
      var mx = (hx + x) / 2;
      var my = Math.min(hy, y) - Math.max(18, Math.abs(x - hx) * 0.18);
      var path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", "M" + hx + " " + hy + " Q" + mx + " " + my + " " + x + " " + y);
      linesSvg.appendChild(path);
      lineFor[m.getAttribute("data-loc")] = path;
    });
  }

  function activate(id, on) {
    var marker = map.querySelector('.map-marker[data-loc="' + id + '"]');
    if (!marker) return;
    marker.classList.toggle("is-hot", on);
    if (lineFor[id]) lineFor[id].classList.toggle("is-hot", on);
    cards.forEach(function (c) {
      if (c.getAttribute("data-loc") === id) c.classList.toggle("is-hot", on);
    });
    if (on) {
      tip.innerHTML = "<strong>" + marker.getAttribute("data-city") + "</strong><span>" + marker.getAttribute("data-region") + "</span>";
      tip.style.setProperty("--x", marker.style.getPropertyValue("--x"));
      tip.style.setProperty("--y", marker.style.getPropertyValue("--y"));
      tip.classList.add("is-shown");
    } else {
      tip.classList.remove("is-shown");
    }
  }

  markers.forEach(function (m) {
    var id = m.getAttribute("data-loc");
    ["mouseenter", "focus"].forEach(function (ev) { m.addEventListener(ev, function () { activate(id, true); }); });
    ["mouseleave", "blur"].forEach(function (ev) { m.addEventListener(ev, function () { activate(id, false); }); });
    m.addEventListener("click", function () {
      var card = document.querySelector('.loc-card[data-loc="' + id + '"]');
      if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  });

  cards.forEach(function (card) {
    var id = card.getAttribute("data-loc");
    card.addEventListener("mouseenter", function () { activate(id, true); });
    card.addEventListener("mouseleave", function () { activate(id, false); });
  });
})();
