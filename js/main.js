// Nakha Restaurant - Interactive JavaScript
document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Menu Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // 2. Dark Mode Toggle with localStorage
  const themeToggle = document.getElementById("themeToggle");
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("nakha-theme") || "light";

  if (savedTheme === "dark") {
    root.setAttribute("data-theme", "dark");
  }

  const updateThemeLabel = () => {
    if (!themeToggle) return;
    const isDark = root.getAttribute("data-theme") === "dark";
    themeToggle.textContent = isDark ? "Light" : "Dark";
  };
  updateThemeLabel();

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isDark = root.getAttribute("data-theme") === "dark";
      if (isDark) {
        root.removeAttribute("data-theme");
        localStorage.setItem("nakha-theme", "light");
      } else {
        root.setAttribute("data-theme", "dark");
        localStorage.setItem("nakha-theme", "dark");
      }
      updateThemeLabel();
    });
  }

  // 3. Live Menu Filter (on menu.html)
  const filterBtns = document.querySelectorAll(".filter-btn");
  const menuItems = document.querySelectorAll(".menu-item");

  if (filterBtns.length > 0 && menuItems.length > 0) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        const category = btn.getAttribute("data-filter");
        menuItems.forEach((item) => {
          const itemCat = item.getAttribute("data-category");
          if (category === "all" || itemCat === category) {
            item.classList.remove("hidden");
          } else {
            item.classList.add("hidden");
          }
        });
      });
    });
  }

  // 4. Accordion / FAQ (on contact.html)
  const accordionBtns = document.querySelectorAll(".accordion-btn");
  accordionBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.parentElement;
      const isOpen = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(isOpen));
      const symbol = btn.querySelector("span");
      if (symbol) symbol.textContent = isOpen ? "−" : "+";
    });
  });

  // 5. Reservation Form Validation (on reservation.html)
  const reservationForm = document.getElementById("reservationForm");
  if (reservationForm) {
    const showError = (inputId, message) => {
      const input = document.getElementById(inputId);
      const errorEl = document.getElementById(inputId + "Error");
      if (input) input.classList.add("invalid");
      if (errorEl) errorEl.textContent = message;
    };

    const clearError = (inputId) => {
      const input = document.getElementById(inputId);
      const errorEl = document.getElementById(inputId + "Error");
      if (input) input.classList.remove("invalid");
      if (errorEl) errorEl.textContent = "";
    };

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    reservationForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let isValid = true;

      const fields = ["fullName", "email", "phone", "date", "time", "guests"];
      fields.forEach(clearError);

      const successBox = document.getElementById("formSuccess");
      if (successBox) successBox.classList.add("hidden");

      const fullName = document.getElementById("fullName").value.trim();
      const email = document.getElementById("email").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const date = document.getElementById("date").value;
      const time = document.getElementById("time").value;
      const guests = parseInt(document.getElementById("guests").value, 10);

      if (fullName.length < 3) {
        showError("fullName", "Please enter your full name (at least 3 characters).");
        isValid = false;
      }

      if (!emailRegex.test(email)) {
        showError("email", "Please enter a valid email address.");
        isValid = false;
      }

      if (phone.length < 8) {
        showError("phone", "Please enter a valid phone number.");
        isValid = false;
      }

      if (!date) {
        showError("date", "Please choose a reservation date.");
        isValid = false;
      }

      if (!time) {
        showError("time", "Please select a preferred time.");
        isValid = false;
      }

      if (isNaN(guests) || guests < 1 || guests > 12) {
        showError("guests", "Party size must be between 1 and 12 guests.");
        isValid = false;
      }

      if (isValid && successBox) {
        successBox.textContent = `Thank you, ${fullName}! Your table for ${guests} on ${date} at ${time} is confirmed.`;
        successBox.classList.remove("hidden");
        reservationForm.reset();
      }
    });
  }
});

