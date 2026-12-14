// Aprova+ Pré-Vestibular — JavaScript puro
// O FAQ usa <details> nativo, então o JS cuida só do formulário.
(function () {
  "use strict";

  var form = document.getElementById("lead-form");
  var successBox = document.getElementById("form-success");
  if (!form || !successBox) return;

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  // Cada campo tem uma regra e a mensagem de erro correspondente.
  var rules = {
    nome: function (v) {
      return v.trim().split(/\s+/).length >= 2 && v.trim().length >= 5
        ? ""
        : "Informe seu nome completo (nome e sobrenome).";
    },
    email: function (v) {
      return EMAIL_RE.test(v.trim()) ? "" : "Informe um e-mail válido, como nome@exemplo.com.br.";
    },
    whatsapp: function (v) {
      var digits = v.replace(/\D/g, "");
      return digits.length === 10 || digits.length === 11
        ? ""
        : "Informe o WhatsApp com DDD, como (11) 99999-9999.";
    },
  };

  function showError(input, message) {
    var errorEl = document.getElementById("erro-" + input.name);
    if (!errorEl) return;
    errorEl.textContent = message;
    errorEl.hidden = !message;
    if (message) {
      input.setAttribute("aria-invalid", "true");
    } else {
      input.removeAttribute("aria-invalid");
    }
  }

  function validateField(input) {
    var rule = rules[input.name];
    if (!rule) return true;
    var message = rule(input.value);
    showError(input, message);
    return message === "";
  }

  // Máscara de telefone brasileiro: (11) 99999-9999
  function maskPhone(value) {
    var d = value.replace(/\D/g, "").slice(0, 11);
    if (d.length <= 2) return d ? "(" + d : "";
    if (d.length <= 6) return "(" + d.slice(0, 2) + ") " + d.slice(2);
    if (d.length <= 10) return "(" + d.slice(0, 2) + ") " + d.slice(2, 6) + "-" + d.slice(6);
    return "(" + d.slice(0, 2) + ") " + d.slice(2, 7) + "-" + d.slice(7);
  }

  // Eventos delegados no formulário (um listener por tipo de evento).
  form.addEventListener("input", function (e) {
    var input = e.target;
    if (input.name === "whatsapp") {
      input.value = maskPhone(input.value);
    }
    // Quem já viu o erro recebe o feedback sumindo assim que corrige.
    if (input.getAttribute("aria-invalid") === "true") {
      validateField(input);
    }
  });

  form.addEventListener("focusout", function (e) {
    var input = e.target;
    if (input.name && input.value !== "") validateField(input);
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var firstInvalid = null;
    Array.prototype.forEach.call(form.elements, function (el) {
      if (!el.name || !rules[el.name]) return;
      if (!validateField(el) && !firstInvalid) firstInvalid = el;
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    // Aqui entraria o envio real (fetch para uma API). Por enquanto só confirma.
    form.reset();
    form.hidden = true;
    successBox.hidden = false;
    successBox.focus(); // leitores de tela anunciam a confirmação
  });
})();
