const markdownInput = document.getElementById("markdown-input");
const htmlOutput = document.getElementById("html-output");
const htmlPreview = document.getElementById("preview");

const regex = {
  h1: /^#\s+(.+)/gm,
  h2: /^##\s+(.+)/gm,
  h3: /^###\s+(.+)/gm,
  strong: /__(.+?)__|\*\*(.+?)\*\*/g,
  em: /_(.+?)_|\*(.+?)\*/g,
  img: /!\[([^\]]+)\]\(([^)]+)\)/g,
  link: /\[([^\]]+)\]\(([^)]+)\)/g, 
  quote: /^>\s+(.+)/gm 
};

function replaceStrong(_, g1, g2) {
  return `<strong>${g1 || g2}</strong>`;
}

function replaceEm(_, g1, g2) {
  return `<em>${g1 || g2}</em>`;
}

const rules = [
  { pattern: regex.h1, replace: "<h1>$1</h1>" },
  { pattern: regex.h2, replace: "<h2>$1</h2>" },
  { pattern: regex.h3, replace: "<h3>$1</h3>" },
  { pattern: regex.quote, replace: "<blockquote>$1</blockquote>" },
  { pattern: regex.img, replace: '<img src="$2" alt="$1">' },
  { pattern: regex.link, replace: '<a href="$2">$1</a>' },
  { pattern: regex.strong, replace: replaceStrong },
  { pattern: regex.em, replace: replaceEm }
];

function convertMarkdown(text) {
  return rules.reduce((acc, rule) => {
    return acc.replace(rule.pattern, rule.replace);
  }, text);
}

markdownInput.addEventListener("input", () => {
  htmlOutput.textContent = convertMarkdown(markdownInput.value);
  htmlPreview.innerHTML = convertMarkdown(markdownInput.value);
})

document.getElementById("copy-html").addEventListener("click", () => {
  navigator.clipboard.writeText(htmlOutput.textContent);
  alert("HTML copied to clipboard!");
});