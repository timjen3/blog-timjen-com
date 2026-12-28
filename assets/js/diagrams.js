// Draws Mermaid diagrams in the site's colors, and redraws them when dark mode changes.
const diagrams = [...document.querySelectorAll("pre.mermaid")];
const sources = diagrams.map((diagram) => diagram.textContent);
const darkMode = matchMedia("(prefers-color-scheme: dark)");

async function draw() {
  const style = getComputedStyle(document.documentElement);
  const color = (name) => style.getPropertyValue(name).trim() || undefined;

  mermaid.initialize({
    startOnLoad: false,
    theme: "base",
    themeVariables: {
      darkMode: darkMode.matches,
      fontFamily: color("--sans"),
      background: color("--bg"),
      primaryColor: color("--surface"),
      primaryTextColor: color("--text"),
      primaryBorderColor: color("--accent"),
      lineColor: color("--muted"),
      textColor: color("--text"),
    },
  });

  diagrams.forEach((diagram, i) => {
    diagram.removeAttribute("data-processed");
    diagram.textContent = sources[i];
  });
  await mermaid.run({ nodes: diagrams });
}

draw();
darkMode.addEventListener("change", draw);
