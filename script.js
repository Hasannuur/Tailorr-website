
document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("dark-mode");
  const toggleBtn = document.getElementById("themeToggle");
  const body = document.body;

  // default theme
  if (!localStorage.getItem("theme")) {
    body.classList.add("light-mode");
  }

  // load saved theme
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    body.classList.add("dark-mode");
    body.classList.remove("light-mode");
  }

  toggleBtn.addEventListener("click", () => {
    body.classList.toggle("dark-mode");
    body.classList.toggle("light-mode");

    const theme = body.classList.contains("dark-mode") ? "dark" : "light";
    localStorage.setItem("theme", theme);
  });
});




/* ================= HEADER RESPONSIVE ================= */
document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.querySelector(".mobile-menu-btn");
  const mobileMenu = document.querySelector(".mobile-menu");
  const closeBtn = document.querySelector(".close-menu-btn");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link");

  if (!menuBtn || !mobileMenu) return;

  // Open mobile menu
  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.add("show");
    document.body.style.overflow = "hidden";
  });

  // Close mobile menu
  const closeMenu = () => {
    mobileMenu.classList.remove("show");
    document.body.style.overflow = "";
  };

  if (closeBtn) {
    closeBtn.addEventListener("click", closeMenu);
  }

  // Close when clicking any link
  mobileLinks.forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  // Close on ESC key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileMenu.classList.contains("show")) {
      closeMenu();
    }
  });

  // Auto close menu on resize to desktop
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768) {
      closeMenu();
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const user = JSON.parse(localStorage.getItem("user"));

  const getStartedBtn = document.getElementById("getStartedBtn");
  const signupLink = document.getElementById("signupLink");

  const userDropdown = document.getElementById("userDropdown");
  const userName = document.getElementById("userName");
  const dropdownMenu = document.getElementById("dropdownMenu");
  const logoutBtn = document.getElementById("logoutBtn");

  if (user) {
    userDropdown.style.display = "inline-block";
    userName.textContent = `👋 Hi, ${user.name}`;

    if (getStartedBtn) getStartedBtn.style.display = "none";
    if (signupLink) signupLink.style.display = "none";
  }

  // Toggle dropdown on name click
  userName.addEventListener("click", () => {
    userDropdown.classList.toggle("show");
  });

  // Logout
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("user");
    window.location.href = "signup.html";
  });

  // Close dropdown when clicking outside
  document.addEventListener("click", (e) => {
    if (!userDropdown.contains(e.target)) {
      userDropdown.classList.remove("show");
    }
  });
});

