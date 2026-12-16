(() => {
  const form = document.querySelector("#feedback-form");
  const fields = [...form.querySelectorAll("input, textarea")];
  const submit = form.querySelector("button");
  const dialog = document.querySelector("#confirmation");
  const counter = document.querySelector("#counter");
  const touched = new Set();
  const phone = form.elements.phone;
  const phonePattern = /^\+380\d{9}$/;
  const namePattern = /^\p{L}+(?:[ ’ʼ'-]\p{L}+)*$/u;
  const emailPattern = /^[a-z0-9_%+-]+(?:\.[a-z0-9_%+-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,63}$/i;

  function validateName(value) {
    const name = value.trim().normalize("NFC");
    if ((name.match(/\p{L}/gu) || []).length < 2) return "Напиши щонайменше дві літери.";
    return namePattern.test(name) ? "" : "Використай літери, пробіл, апостроф або дефіс між словами.";
  }
  function validateEmail(value) {
    const address = value.trim();
    return address.split("@")[0].length <= 64 && emailPattern.test(address) ? "" : "Вкажи адресу у форматі name@example.com.";
  }
  function validatePhone(value) {
    return phonePattern.test(value) ? "" : "Введи +380 і ще 9 цифр без пробілів.";
  }
  function validateMessage(value) {
    return [...value.trim()].length >= 10 ? "" : "Додай текст, потрібно хоча б 10 символів.";
  }
  const rules = {
    name: el => validateName(el.value),
    phone: el => validatePhone(el.value),
    email: el => validateEmail(el.value),
    message: el => validateMessage(el.value),
    consent: el => el.checked ? "" : "Підтвердь згоду, щоб продовжити."
  };

  function render(el, error) {
    const state = document.getElementById(el.id + "Error");
    el.setAttribute("aria-invalid", String(Boolean(error)));
    el.toggleAttribute("data-valid", error === "");
    const text = error ?? "";
    const status = error === "" && el !== form.elements.consent ? "✓ Правильно" : text;
    if (state.textContent !== status) state.textContent = status;
  }
  function check(el) {
    const error = rules[el.name](el);
    render(el, error);
    return !error;
  }

  // Не обрізаємо вставлений довгий номер до іншого, формально правильного.
  phone.addEventListener("beforeinput", e => {
    if (!e.data || !e.inputType.startsWith("insert")) return;
    const next = phone.value.slice(0, phone.selectionStart) + e.data + phone.value.slice(phone.selectionEnd);
    if (!/^\+?\d*$/.test(next) || next.replace(/^0/, "+380").length > 13) {
      e.preventDefault();
      // При невдалій заміні всього номера не залишаємо старий контакт.
      if (phone.selectionStart === 0 && phone.selectionEnd === phone.value.length) phone.value = "";
      if (!validatePhone(phone.value)) return;
      touched.add(phone);
      render(phone, validatePhone(next) || "Перевір формат номера.");
    }
  });
  phone.addEventListener("input", () => {
    if (phone.value.startsWith("0")) phone.value = "+38" + phone.value;
  });
  for (const field of fields) {
    field.addEventListener("blur", () => {
      touched.add(field);
      check(field);
    });
    field.addEventListener("input", () => {
      if (field.name === "message") counter.textContent = field.value.length + " / 1000";
      if (touched.has(field) || field.type === "checkbox" || !rules[field.name](field)) {
        touched.add(field);
        check(field);
      }
    });
  }
  form.addEventListener("submit", e => {
    e.preventDefault();
    if (dialog.open) return;
    const invalid = fields.filter(field => {
      touched.add(field);
      return !check(field);
    });
    if (invalid.length) {
      invalid[0].focus();
      return;
    }
    form.reset();
    touched.clear();
    fields.forEach(field => render(field, null));
    counter.textContent = "0 / 1000";
    dialog.showModal();
  });
  dialog.querySelector("button").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", e => {
    if (e.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => submit.focus({preventScroll:true}));
  submit.disabled = false;
})();
