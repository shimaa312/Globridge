function flipCard(cardElement) {
  cardElement.classList.toggle("flipped");
}
document.addEventListener("DOMContentLoaded", function () {
  const claimButton = document.querySelector(".claim-button");

  claimButton.addEventListener("click", function () {
    alert("Thank you for your interest! Our team will contact you shortly to help you claim your company profile.");
  });
});
document.addEventListener("DOMContentLoaded", function () {
  const questions = document.querySelectorAll(".faq-question");

  questions.forEach((btn) => {
    btn.addEventListener("click", function () {
      const answer = this.nextElementSibling;
      const isActive = this.classList.contains("active");

      document.querySelectorAll(".faq-answer").forEach(a => a.style.display = "none");
      document.querySelectorAll(".faq-question").forEach(q => q.classList.remove("active"));

      if (!isActive) {
        this.classList.add("active");
        answer.style.display = "block";
      }
    });
  });
});
document.addEventListener("DOMContentLoaded", function () {
  const contactBtn = document.querySelector(".contact-button");

  contactBtn.addEventListener("click", function () {
    alert("Thank you for reaching out! A Globridge professional will contact you soon.");
  });
});
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    let valid = true;

    const fields = [
      { id: "firstName", msg: "Please enter your first name." },
      { id: "lastName", msg: "Please enter your last name." },
      { id: "email", msg: "Please enter a valid email." },
      { id: "phoneCode", msg: "Please select a country code." },
      { id: "phone", msg: "Please enter your phone number." },
      { id: "company", msg: "Please enter your company name." },
      { id: "website", msg: "Please enter your website URL." },
      { id: "message", msg: "Please enter your message." },

    ];

    fields.forEach(field => {
      const input = document.getElementById(field.id);
      const error = document.getElementById("error-" + field.id);
      if (!input.value.trim()) {
        error.textContent = field.msg;
        error.style.display = "block";
        valid = false;
      } else {
        error.textContent = "";
        error.style.display = "none";
      }
    });

    if (valid) {
      alert("Thank you for your message! A specialist will contact you shortly.");
      form.reset();
    }
  });
});
function openQuoteModal() {
  document.getElementById("quoteModal").style.display = "flex";
}

function closeQuoteModal() {
  document.getElementById("quoteModal").style.display = "none";
}
function openJoinModal() {
  document.getElementById("joinModal").style.display = "flex";
}

function closeJoinModal() {
  document.getElementById("joinModal").style.display = "none";
}

function validateEmail() {
  const email = document.getElementById("emailInput").value;
  const status = document.getElementById("emailStatus");
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (regex.test(email)) {
    status.textContent = "Success!";
    status.style.color = "green";
    return true;
  } else {
    status.textContent = "Please enter a valid email.";
    status.style.color = "red";
    return false;
  }
}
function handleUpload() {
  const status = document.getElementById("uploadStatus");
  status.textContent = "Your request has been submitted successfully!";
  status.style.color = "lightgreen";
  return false; 
}

function handleMarketingRequest() {
  const status = document.getElementById("marketingStatus");
  status.textContent = "✅ Your request has been submitted successfully!";
  return false;
}
function handleResourceRequest() {
  const status = document.getElementById("resourceStatus");
  status.textContent = "✅ Your request has been submitted successfully!";
  return false;
}
function handleReportSubmit() {
  const status = document.getElementById("reportStatus");
  status.textContent = "✅ Your request has been received! We’ll send your digital marketing report shortly.";
  status.style.color = "green";
  return false; 
}
function handleIntentRequest() {
  const status = document.getElementById("intentStatus");
  status.textContent = "✅ Your request has been submitted successfully!";
  return false;
}
function handleAdRequest() {
  const status = document.getElementById("adStatus");
  status.textContent = "✅ Your advertising request has been submitted!";
  return false;
}
function openAdModal() {
  document.getElementById("adModal").style.display = "block";
}

function closeAdModal() {
  document.getElementById("adModal").style.display = "none";
}
function openLoginModal() {
  document.getElementById("loginModal").style.display = "flex";
}
function closeLoginModal() {
  document.getElementById("loginModal").style.display = "none";
}
function openRegisterModal() {
  document.getElementById("registerModal").style.display = "flex";
}
function closeRegisterModal() {
  document.getElementById("registerModal").style.display = "none";
}
document.addEventListener("DOMContentLoaded", function () {
  const sendBtn = document.getElementById("sendMessageBtn");

  if (sendBtn) {
    sendBtn.addEventListener("click", function () {
      alert("Thank you! Your message has been sent successfully.");

      const modal = document.getElementById("contactModal");
      if (modal) {
        modal.classList.remove("show");
        modal.setAttribute("aria-hidden", "true");
        modal.style.display = "none";
        const backdrop = document.querySelector(".modal-backdrop");
        if (backdrop) backdrop.remove();
      }
    });
  }
});
function openApplicationModal() {
  document.getElementById("applicationModal").style.display = "flex";
}

function closeApplicationModal() {
  document.getElementById("applicationModal").style.display = "none";
}
document.addEventListener("DOMContentLoaded", function () {
  const surveyBtn = document.getElementById("surveyButton");

  surveyBtn.addEventListener("click", function (e) {
    e.preventDefault();
    document.getElementById("surveyModal").style.display = "flex";
  });
});

function closeSurveyModal() {
  document.getElementById("surveyModal").style.display = "none";
}
function openSupplierModal() {
  document.getElementById("supplierModal").style.display = "flex";
}

function closeSupplierModal() {
  document.getElementById("supplierModal").style.display = "none";
}
