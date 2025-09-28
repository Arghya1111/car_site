// Sidebar toggle functionality
document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.querySelector(".menu-btn");
  const menuBtnMobile = document.querySelector(".menu-btn-mobile");
  const sidebar = document.querySelector(".sidebar");
  const closeBtn = document.querySelector(".close-btn");
  const backdrop = document.querySelector(".sidebar-backdrop");

  function openSidebar() {
    sidebar.style.right = "0";
    backdrop.style.display = "block";
    backdrop.style.opacity = "1";
  }

  function closeSidebar() {
    sidebar.style.right = "-20em";
    backdrop.style.opacity = "0";
    setTimeout(() => (backdrop.style.display = "none"), 300);
  }

  menuBtn.addEventListener("click", openSidebar);
  menuBtnMobile.addEventListener("click", openSidebar);
  closeBtn.addEventListener("click", closeSidebar);
  backdrop.addEventListener("click", closeSidebar);
});

const menuBtn = document.querySelector('.menu-btn');
const closeBtn = document.querySelector('.close-btn');
const sidebar = document.querySelector('.sidebar');
const backdrop = document.querySelector('.sidebar-backdrop');

// Open sidebar
menuBtn?.addEventListener('click', () => {
  sidebar.style.right = '0';
  backdrop.style.opacity = '1';
  backdrop.style.display = 'block';
});

// Close sidebar
closeBtn?.addEventListener('click', () => {
  sidebar.style.right = '-20em';
  backdrop.style.opacity = '0';
  setTimeout(() => backdrop.style.display = 'none', 300);
});

// Click on backdrop to close sidebar
backdrop?.addEventListener('click', () => {
  sidebar.style.right = '-20em';
  backdrop.style.opacity = '0';
  setTimeout(() => backdrop.style.display = 'none', 300);
});

// Optional: Smooth scrolling for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Optional: Vimeo Player setup (if needed)
if (typeof Vimeo !== "undefined") {
  const iframe = document.querySelector('iframe');
  if (iframe) {
    const player = new Vimeo.Player(iframe);
    // Example: play video on load
    player.ready().then(() => {
      console.log("Vimeo player is ready");
      // player.play();
    });
  }
}
