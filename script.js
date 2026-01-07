console.log("JavaScript is connected");

const contactBtn = document.getElementById("contactBtn");

contactBtn.addEventListener("click", function () {
  alert("Email me at ariellaelwijaya1102@gmail.com");
});
contactBtn.addEventListener("click", function () {
  document.getElementById("contact").scrollIntoView({
    behavior: "smooth"
  });
});

const toggleAbout = document.getElementById("toggleAbout");
const aboutSection = document.getElementById("about");

toggleAbout.addEventListener("click", function () {
  if (aboutSection.style.display === "none") {
    aboutSection.style.display = "block";
  } else {
    aboutSection.style.display = "none";
  }
});
