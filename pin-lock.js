(() => {
  "use strict";

  const gate = document.getElementById("pinGate");
  if (!gate) return;

  const $ = id => document.getElementById(id);
  const STORAGE_KEY = "meganxs_pin_v1";
  const ITERATIONS = 120000;
  const form = $("pinForm");
  const first = $("pinFirst");
  const confirmInput = $("pinConfirm");
  const confirmWrap = $("pinConfirmWrap");
  const title = $("pinGateTitle");
  const description = $("pinGateDescription");
  const firstLabel = $("pinFirstLabel");
  const message = $("pinMessage");
  const submit = $("pinSubmit");

  let mode = "setup";
  let wrongAttempts = 0;
  let lockedUntil = 0;

  const bytesToHex = bytes =>
    Array.from(bytes, b => b.toString(16).padStart(2, "0")).join("");

  const hexToBytes = hex => {
    const bytes = new Uint8Array(hex.length / 2);
    for (let i = 0; i < bytes.length; i++) bytes[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
    return bytes;
  };

  async function hashPin(pin, saltHex, iterations) {
    if (!window.crypto || !window.crypto.subtle) {
      throw new Error("Browser ini tidak mendukung penyimpanan PIN yang diperlukan. Gunakan browser terbaru.");
    }
    const key = await window.crypto.subtle.importKey(
      "raw", new TextEncoder().encode(pin), "PBKDF2", false, ["deriveBits"]
    );
    const bits = await window.crypto.subtle.deriveBits({
      name: "PBKDF2",
      salt: hexToBytes(saltHex),
      iterations: iterations || ITERATIONS,
      hash: "SHA-256"
    }, key, 256);
    return bytesToHex(new Uint8Array(bits));
  }

  function equalHash(a, b) {
    if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
    let diff = 0;
    for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
    return diff === 0;
  }

  function setMessage(text, ok) {
    message.textContent = text || "";
    message.classList.toggle("ok", !!ok);
  }

  function setMode(next) {
    mode = next;
    first.value = "";
    confirmInput.value = "";
    setMessage("", false);
    if (mode === "setup") {
      title.textContent = "Buat PIN 6 Digit";
      description.textContent = "Buat PIN pribadi untuk membuka MegaNXS. PIN ini akan diminta setiap kali aplikasi dibuka.";
      firstLabel.textContent = "PIN baru";
      confirmWrap.hidden = false;
      confirmInput.required = true;
      submit.textContent = "Simpan PIN & Masuk";
      first.autocomplete = "new-password";
    } else {
      title.textContent = "Masukkan PIN";
      description.textContent = "Masukkan PIN 6 digit untuk membuka dashboard MegaNXS.";
      firstLabel.textContent = "PIN 6 digit";
      confirmWrap.hidden = true;
      confirmInput.required = false;
      submit.textContent = "Buka MegaNXS";
      first.autocomplete = "current-password";
    }
    setTimeout(() => first.focus(), 80);
  }

  function unlock() {
    first.value = "";
    confirmInput.value = "";
    gate.hidden = true;
  }

  function getSavedPin() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (saved && typeof saved.salt === "string" && typeof saved.hash === "string") return saved;
    } catch (_) {}
    return null;
  }

  first.addEventListener("input", () => {
    first.value = first.value.replace(/\D/g, "").slice(0, 6);
  });
  confirmInput.addEventListener("input", () => {
    confirmInput.value = confirmInput.value.replace(/\D/g, "").slice(0, 6);
  });

  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (Date.now() < lockedUntil) {
      setMessage("Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.", false);
      return;
    }

    const pin = first.value;
    if (!/^\d{6}$/.test(pin)) {
      setMessage("PIN harus tepat 6 angka.", false);
      first.focus();
      return;
    }

    submit.disabled = true;
    setMessage("Memeriksa PIN...", true);
    try {
      if (mode === "setup") {
        if (confirmInput.value !== pin) {
          setMessage("PIN dan konfirmasi belum sama.", false);
          confirmInput.focus();
          return;
        }
        const salt = window.crypto.getRandomValues(new Uint8Array(16));
        const saltHex = bytesToHex(salt);
        const hash = await hashPin(pin, saltHex, ITERATIONS);
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          salt: saltHex,
          hash,
          iterations: ITERATIONS
        }));
        unlock();
        return;
      }

      const saved = getSavedPin();
      if (!saved) {
        setMode("setup");
        setMessage("PIN belum tersimpan. Silakan buat PIN baru.", false);
        return;
      }

      const candidate = await hashPin(pin, saved.salt, saved.iterations || ITERATIONS);
      if (equalHash(candidate, saved.hash)) {
        wrongAttempts = 0;
        unlock();
      } else {
        wrongAttempts++;
        first.value = "";
        first.focus();
        if (wrongAttempts >= 5) {
          wrongAttempts = 0;
          lockedUntil = Date.now() + 30000;
          setMessage("PIN salah 5 kali. Akses ditunda 30 detik.", false);
          submit.disabled = true;
          setTimeout(() => {
            lockedUntil = 0;
            submit.disabled = false;
            setMessage("Silakan coba PIN kembali.", false);
            first.focus();
          }, 30000);
        } else {
          setMessage("PIN salah. Sisa percobaan sebelum jeda: " + (5 - wrongAttempts) + ".", false);
        }
      }
    } catch (error) {
      setMessage(error && error.message ? error.message : "Terjadi kesalahan saat memeriksa PIN.", false);
    } finally {
      if (Date.now() >= lockedUntil) submit.disabled = false;
    }
  });

  const saved = getSavedPin();
  setMode(saved ? "login" : "setup");
})();
