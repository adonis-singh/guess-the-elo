const $ = id => document.getElementById(id);
$("theme").onclick = () => {
  const root = document.documentElement.dataset;
  root.theme = root.theme === "dark" ? "light" : "dark";
  localStorage.setItem("theme", root.theme);
};
