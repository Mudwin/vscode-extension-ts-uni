const loadScript = (url, callback) => {
  const script = document.createElement("script");
  script.src = url;
  script.onload = callback;

  document.head.appendChild(script);
};

const renderMermaidBlocks = () => {
  const blocks = document.querySelectorAll("pre code.language-mermaid");

  blocks.forEach((block) => {
    const pre = block.parentElement;
    const container = document.createElement("div");

    container.className = "mermaid";
    container.textContent = block.textContent;

    pre.replaceWith(container);
  });

  if (document.querySelectorAll(".mermaid").length > 0) {
    if (window.mermaid) {
      window.mermaid.init(undefined, document.querySelectorAll(".mermaid"));
    } else {
      setTimeout(renderMermaidBlocks, 100);
    }
  }
};

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".spoiler details").forEach((details) => {
    details.addEventListener("toggle", () => {
      if (details.open) {
        details.style.animation = "fadeIn 0.5s";
      } else {
        details.style.animation = "";
      }
    });
  });

  if (typeof window.mermaid === "undefined") {
    loadScript(
      "https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.min.js",
      () => {
        window.mermaid.initialize({ startOnLoad: false, theme: "default" });
        renderMermaidBlocks();
      },
    );
  } else {
    renderMermaidBlocks();
  }
});
