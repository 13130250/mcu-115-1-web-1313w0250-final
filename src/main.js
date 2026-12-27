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
const header = document.getElementById("header");

function scrollHeader() {
  if (window.scrollY >= 50) {
    header.style.boxShadow = "rgba(0, 0, 0, 0.1) 0px 1px 6px";
    header.style.height = "70px";
    header.style.lineHeight = "70px";
  } else {
    header.style.boxShadow = "none";
    header.style.height = "90px";
    header.style.lineHeight = "90px";
  }
}

window.addEventListener("scroll", scrollActive);
window.addEventListener("scroll", scrollHeader);
scrollActive();
