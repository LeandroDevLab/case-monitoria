const rootHtml = document.documentElement;
const buttonTheme = document.getElementById("toggle-btn");

function changeTheme() {
  if (rootHtml.getAttribute("data-theme") === "dark") {
    rootHtml.setAttribute("data-theme", "light");
  } else {
    rootHtml.setAttribute("data-theme", "dark");
  }
}

buttonTheme.addEventListener("click", changeTheme);
