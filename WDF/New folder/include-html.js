// Simple client-side HTML include loader.
// Usage: <div data-include="includes/header.html"></div>
// It fetches the file and replaces the element's innerHTML with the file content.

document.addEventListener('DOMContentLoaded', () => {
  const includes = document.querySelectorAll('[data-include]');
  includes.forEach(async (el) => {
    const path = el.getAttribute('data-include');
    try {
      const resp = await fetch(path);
      if (!resp.ok) throw new Error(`Failed to fetch ${path}: ${resp.status}`);
      const html = await resp.text();
      el.innerHTML = html;
    } catch (err) {
      console.error('include-html error:', err);
      // Optionally keep element empty or show a placeholder
      el.innerHTML = '';
    }
  });
  // Also attempt to load a shared head partial and inject into <head>
  (async function loadHeadPartial() {
    try {
      const resp = await fetch('includes/head.html');
      if (!resp.ok) return; // silently ignore if not present
      const text = await resp.text();
      // Create a template to parse the HTML and move nodes into head
      const tpl = document.createElement('template');
      tpl.innerHTML = text;
      // Move child nodes into document.head
      Array.from(tpl.content.childNodes).forEach(node => {
        // Avoid duplicating charset or title if already present
        if (node.nodeType === Node.ELEMENT_NODE) {
          const tag = node.tagName.toLowerCase();
          if (tag === 'meta' && node.getAttribute('charset')) return;
          if (tag === 'title' && document.head.querySelector('title')) return;
        }
        document.head.appendChild(node.cloneNode(true));
      });
    } catch (err) {
      // fail silently
      // console.error('loadHeadPartial error', err);
    }
  })();
});
