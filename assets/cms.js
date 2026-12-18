/* NUVIOTA CMS bridge: aplica en el sitio los cambios publicados desde Decap CMS. */
(async function () {
  const path = window.location.pathname.replace(/index\.html$/, "");
  const pages = [{"path": "/", "file": "home.json"}, {"path": "/quienes-somos/", "file": "quienes-somos.json"}, {"path": "/buen-fin-2026/", "file": "buen-fin-2026.json"}, {"path": "/blog/", "file": "blog.json"}, {"path": "/blog/manifiesto-nuviota/", "file": "blog-manifiesto-nuviota.json"}, {"path": "/blog/quantose-ri-un-analisis-que-nos-predice-tu-salud-a-futuro/", "file": "blog-quantose-ri-un-analisis-que-nos-predice-tu-salud-a-futuro.json"}, {"path": "/blog/hashimoto-que-le-pasa-a-tu-tiroides-y-por-que-tu-intestino-importa/", "file": "blog-hashimoto-que-le-pasa-a-tu-tiroides-y-por-que-tu-intestino-importa.json"}, {"path": "/blog/el-eje-intestino-cerebro-ansiedad-animo-bajo-y-salud-intestinal/", "file": "blog-el-eje-intestino-cerebro-ansiedad-animo-bajo-y-salud-intestinal.json"}, {"path": "/privacidad/", "file": "privacidad.json"}, {"path": "/salud-digestiva/", "file": "salud-digestiva.json"}, {"path": "/servicios/", "file": "servicios.json"}];
  const match = pages.find(p => p.path === path) ||
    pages.find(p => p.path.replace(/index\.html$/, "") === path);
  if (!match) return;
  try {
    const response = await fetch("/content/pages/" + match.file, { cache: "no-store" });
    if (!response.ok) return;
    const page = await response.json();
    (page.entries || []).forEach(item => {
      const el = document.querySelector('[data-cms-id="' + CSS.escape(item.id) + '"]');
      if (!el) return;
      if (item.type === "image" && el.tagName === "IMG") {
        el.setAttribute("src", item.value);
      } else if (item.type === "link" && el.tagName === "A") {
        el.setAttribute("href", item.value);
      } else if (item.type === "attribute" && el.tagName === "META") {
        el.setAttribute("content", item.value);
      } else if (item.type === "text") {
        el.textContent = item.value;
      }
    });
  } catch (error) {
    console.warn("No se pudo cargar el contenido administrable de NUVIOTA.", error);
  }
})();
