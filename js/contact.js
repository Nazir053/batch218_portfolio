(function () {
  const form = document.querySelector("#contact-form");
  if (!form) return;

  function validateField(field) {
    const error = field.parentElement.querySelector(".field-error");
    let message = "";
    if (field.validity.valueMissing) message = "This field is required.";
    else if (field.validity.typeMismatch) message = "Enter a valid email address.";
    else if (field.validity.tooShort) message = `Minimum ${field.minLength} characters required.`;
    if (error) error.textContent = message;
    field.setAttribute("aria-invalid", String(Boolean(message)));
    return !message;
  }

  form.querySelectorAll("input, textarea, select").forEach(field => {
    field.addEventListener("blur", () => validateField(field));
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    const fields = [...form.querySelectorAll("input, textarea, select")];
    const valid = fields.map(validateField).every(Boolean);
    const status = form.querySelector(".form-status");
    if (!valid) {
      status.textContent = "Please check the highlighted fields.";
      status.style.color = "#dc2626";
      return;
    }
    const data = new FormData(form);
    const subject = encodeURIComponent(data.get("subject"));
    const body = encodeURIComponent(`Name: ${data.get("name")}\nEmail: ${data.get("email")}\nProject: ${data.get("project")}\n\n${data.get("message")}`);
    status.textContent = "Opening your email app...";
    status.style.color = "";
    window.location.href = `mailto:hello@alexmorgan.dev?subject=${subject}&body=${body}`;
  });
})();
