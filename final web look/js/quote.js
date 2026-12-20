(function () {
  "use strict";

  var SERVICE_ID = "service_ieveg9r";
  var TEMPLATE_ID = "template_8k1l2yg";
  var PUBLIC_KEY = "mNLEHHUx5SXLixM41";

  var form = document.getElementById("quote-form");
  var out = document.getElementById("out");
  var message = document.getElementById("form-message");
  var status = document.getElementById("copy-status");
  var submitBtn = document.getElementById("f-submit");

  if (!form || !out || !message || !submitBtn) {
    console.error("Bedrock quote form: required HTML elements are missing.");
    return;
  }

  if (!window.emailjs) {
    console.error("Bedrock quote form: EmailJS library did not load.");
    out.hidden = false;
    message.textContent = "The email service did not load. Please refresh the page and try again.";
    return;
  }

  emailjs.init({ publicKey: PUBLIC_KEY });

  var originalButtonText = submitBtn.textContent;

  form.addEventListener("submit", async function (event) {
    event.preventDefault();

    if (!form.reportValidity()) return;

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    out.hidden = false;
    message.textContent = "Sending your quote request...";
    if (status) status.textContent = "";

    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form);

      message.textContent =
        "Thank you. Your quote request has been sent to Bedrock Property Services. We will contact you soon.";

      form.reset();
    } catch (error) {
      console.error("EmailJS submission failed:", error);

      message.textContent =
        "Your request could not be sent. Please try again.";

      if (status) {
        status.textContent =
          (error && (error.text || error.message)) ||
          "Please check the browser console for the EmailJS error.";
      }
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalButtonText;
      out.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  });
})();