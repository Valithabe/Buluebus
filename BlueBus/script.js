// Wait until page fully loads
document.addEventListener("DOMContentLoaded", function () {
  const accountLink = document.getElementById('accountBtn');
  const sidebar = document.getElementById('accountSidebar');
  const closeSidebar = document.getElementById('closeSidebar');

  if (!accountLink || !sidebar || !closeSidebar) {
    console.error("Sidebar elements not found!");
    return;
  }

  // When "Account" link is clicked
  accountLink.addEventListener("click", function (e) {
    e.preventDefault();
    sidebar.style.right = "0";
  });

  // When close (×) is clicked
  closeSidebar.addEventListener("click", function () {
    sidebar.style.right = "-400px";
  });
});
// Women booking popup
const womenSwitch = document.getElementById('womenOnly');
const popup = document.getElementById('womenPopup');
const closePopup = document.getElementById('closePopup');

womenSwitch.addEventListener('change', () => {
  if (womenSwitch.checked) {
    popup.style.display = 'flex';
  } else {
    popup.style.display = 'none';
  }
});

closePopup.addEventListener('click', () => {
  popup.style.display = 'none';
  womenSwitch.checked = false;
});

// FAQ Tab Switching
const tabs = document.querySelectorAll('.faq-tab');
const faqContents = document.querySelectorAll('.faq-content');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    faqContents.forEach(c => c.style.display = 'none');
    document.getElementById(tab.dataset.tab).style.display = 'block';
  });
});
// Optional JS (placeholder for interactivity)
console.log("BlueRail Step-by-step Guide loaded!");

const loginPopup = document.getElementById("loginPopup");

// Sidebar Log in button → open pop-up
const sidebarLoginBtn = document.getElementById("loginSidebarBtn");

if (sidebarLoginBtn) {
  sidebarLoginBtn.addEventListener("click", function (e) {
    e.preventDefault();
    loginPopup.style.display = "flex";
  });
}

// Close button inside popup
const closeLogin = document.getElementById("closeLogin");

if (closeLogin) {
  closeLogin.addEventListener("click", function () {
    loginPopup.style.display = "none";
  });
}

