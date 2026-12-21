(() => {
  "use strict";

  const ACCESS_PIN = "188188";
  const gate = document.getElementById("pinGate");
  if (!gate) return;

  const $ = id => document.getElementById(id);
  const form = $("pinForm");
  const first = $("pinFirst");
  const confirmWrap = $("pinConfirmWrap");
  const confirmInput = $("pinConfirm");
  const title = $("pinGateTitle");
  const description = $("pinGateDescription");
  const firstLabel = $("pinFirstLabel");
  const message = $("pinMessage");
  const submit = $("pinSubmit");

  title.textContent = "Masukkan PIN";
  description.textContent = "Masukkan PIN 6 digit untuk membuka dashboard MegaNXS.";
  firstLabel.textContent = "PIN 6 digit";
  confirmWrap.hidden = true;
  confirmInput.required = false;
  submit.textContent = "Buka MegaNXS";
  first.autocomplete = "off";

  first.addEventListener("input", () => {
    first.value = first.value.replace(/\D/g, "").slice(0, 6);
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    const enteredPin = first.value;

    if (!/^\d{6}$/.test(enteredPin)) {
      message.textContent = "PIN harus tepat 6 angka.";
      message.classList.remove("ok");
      first.focus();
      return;
    }

    if (enteredPin === ACCESS_PIN) {
      first.value = "";
      gate.hidden = true;
      return;
    }

    first.value = "";
    message.textContent = "PIN salah. Silakan coba lagi.";
    message.classList.remove("ok");
    first.focus();
  });

  first.focus();
})();
