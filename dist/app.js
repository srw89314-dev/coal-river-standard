const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const form = document.getElementById("lead-form");
if (form) {
  const status = document.getElementById("form-status");
  const submitButton = form.querySelector('button[type="submit"]');
  const submitLabel = submitButton.textContent;
  const details = form.querySelector('[name="details"]');
  for (const field of form.querySelectorAll("input, textarea, select")) {
    field.addEventListener("input", () => field.setCustomValidity(""));
  }
  form.addEventListener("submit", async event => {
    event.preventDefault();
    status.textContent = "";
    for (const field of form.querySelectorAll("input[required], textarea[required]")) {
      field.setCustomValidity(String(field.value || "").trim() ? "" : "Please complete this field.");
    }
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    submitButton.disabled = true;
    submitButton.textContent = "Sending…";
    try {
      const body = new URLSearchParams();
      for (const [key, value] of new FormData(form)) body.append(key, value);
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString()
      });
      if (!response.ok) throw new Error("Submission failed");
      form.reset();
      status.textContent = "Thanks—your message was submitted. We’ll reply by email within one business day.";
    } catch {
      status.textContent = "We couldn’t submit your message. Your draft is still here; please try again.";
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = submitLabel;
    }
  });
}
