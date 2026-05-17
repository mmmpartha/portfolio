/** Applies theme before paint — default is always dark unless user saved light. */
export function ThemeScript() {
  const script = `
(function () {
  try {
    var theme = "dark";
    if (localStorage.getItem("parthipan-portfolio-theme") === "light") {
      theme = "light";
    }
    var root = document.documentElement;
    root.classList.remove("dark", "light");
    root.classList.add(theme);
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
  } catch (e) {}
})();
`;

  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
