// ===============================
document.addEventListener("DOMContentLoaded", function () {

  // ================= PAGE NAVIGATION =================
  const navLinks = document.querySelectorAll(".nav-link");
  const section = document.querySelectorAll(".page-section");

  function showPage(pageId) {
    section.forEach(section => {
      section.classList.add("hidden");
    });

    const target = document.getElementById(pageId);
    if (target) {
      target.classList.remove("hidden");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  navLinks.forEach(link => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const page = this.dataset.page;
      showPage(page);
    });
  });

});

  // ================= GREETING NAME =================
  const username = document.getElementById("username");

  if (username) {
    let name = localStorage.getItem("username");

    if (!name) {
      name = prompt("Enter your name:");

      if (name && name.trim() !== "") {
        name = name.trim();
        localStorage.setItem("username", name);
      } else {
        name = "Guest";
      }
    }

    username.textContent = name;
  }

  // ================= FORM VALIDATION =================
  const form = document.getElementById("contactForm");

  if (form) {
    const resultBox = document.getElementById("form-result");
    const resultContent = document.getElementById("result-content");

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const nameInput = form.querySelector('input[type="text"]');
      const emailInput = form.querySelector('input[type="email"]');
      const messageInput = form.querySelector("textarea");

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const message = messageInput.value.trim();

      if (!name || !email || !message) {
        alert("All fields are required.");
        return;
      }

      const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/i;

      if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
      }

      resultContent.innerHTML = `
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong> ${message}</p>
      `;

      resultBox.classList.remove("hidden");
      form.reset();
    });
  }
});

// ================= MOBILE MENU =================
function toggleMenu() {
  const menu = document.getElementById("mobile-menu");
  if (menu) {
    menu.classList.toggle("hidden");
  }
}

function closeMobileMenu() {
  const menu = document.getElementById("mobile-menu");
  if (menu) {
    menu.classList.add("hidden");
  }
}
