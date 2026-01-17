(() => {
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  const btn = document.getElementById("ctaButton");
  const out = document.getElementById("ctaResult");

  async function copyEmail() {
    const email = "hello@living.gallery";
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const el = document.createElement("input");
        el.value = email;
        el.setAttribute("readonly", "");
        el.style.position = "absolute";
        el.style.left = "-9999px";
        document.body.appendChild(el);
        el.select();
        document.execCommand("copy");
        document.body.removeChild(el);
      }
      if (out) out.textContent = "Email copied to clipboard.";
    } catch (e) {
      if (out) out.textContent = "Couldn’t copy. Try the email link above.";
    }
  }

  if (btn) {
    btn.addEventListener("click", copyEmail);
  }
})();

