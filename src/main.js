function openMenu() {
  var menuBtn = document.getElementById("menu");

  if (menuBtn.className === "nav-menu") {
    menuBtn.className += " responsive";
  } else {
    menuBtn.className = "nav-menu";
  }
}

const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section[id]");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.forEach((item) => {
      item.classList.remove("active-link");
    });

    link.classList.add("active-link");
  });
});

function scrollActive() {
  const scrollY = window.scrollY;
  let currentId = "";

  sections.forEach((current) => {
    const sectionTop = current.offsetTop - 100;

    if (scrollY >= sectionTop) {
      currentId = current.getAttribute("id");
    }
  });

  if (!currentId) return;

  navLinks.forEach((link) => {
    link.classList.remove("active-link");

    if (link.getAttribute("href") === "#" + currentId) {
      link.classList.add("active-link");
    }
  });
}

window.addEventListener("scroll", scrollActive);
scrollActive();
