const grid = document.getElementById("projects-grid");
const template = document.getElementById("project-card-template");

function showProjects(list) {
  grid.replaceChildren(); 

  list.forEach((project) => {
    const card = template.content.cloneNode(true);

    card.querySelector("img").src = project.image;
    card.querySelector("img").alt = project.title;
    card.querySelector("h3").textContent = project.title;
    card.querySelector("p").textContent = project.description;
    card.querySelector(".project-link").href = project.code;

    grid.appendChild(card);
  });
}

showProjects(projects);

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((b) => b.setAttribute("aria-pressed", "false"));
    button.setAttribute("aria-pressed", "true");

    const category = button.dataset.category;
    if (category === "all") {
      showProjects(projects);
    } else {
      showProjects(projects.filter((p) => p.category === category));
    }
  });
});

const themeButton = document.getElementById("theme-toggle");

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeButton.textContent = theme === "dark" ? "Light mode ☀️" : "Dark mode 🌙";
}

const savedTheme = localStorage.getItem("theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
setTheme(savedTheme || (prefersDark ? "dark" : "light"));

themeButton.addEventListener("click", () => {
  const newTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(newTheme);
  localStorage.setItem("theme", newTheme);
});

const copyButton = document.getElementById("copy-email-btn");
const copyMessage = document.getElementById("copy-message");

function showMessage(text) {
  copyMessage.textContent = text;
  setTimeout(() => {
    copyMessage.textContent = "";
  }, 2500);
}

copyButton.addEventListener("click", () => {
  navigator.clipboard
    .writeText(copyButton.dataset.email)
    .then(() => showMessage("Email copied successfully ✓"))
    .catch(() => showMessage("Couldn't copy. Please copy the email manually."));
});

document.getElementById("year").textContent = new Date().getFullYear();
