// loadComponents.js
(function () {
  function run() {
    const origin = window.location.origin;   
    const baseRoot = origin + "/";           

    const navbarHtmlUrl = baseRoot + "components/navbar.html";
    const footerHtmlUrl = baseRoot + "components/footer.html";

    function normalizedPath(pathname) {
      let p = (pathname || "").replace(/\/+$/, "");
      if (p === "") p = "/";
      if (p === "/") return "/index.html";   
      return p;
    }

    function loadComponent(containerId, htmlUrl, callback) {
      const container = document.getElementById(containerId);
      if (!container) return;

      fetch(htmlUrl)
        .then(res => {
          if (!res.ok) throw new Error(`${containerId} not found at ${htmlUrl} (status ${res.status})`);
          return res.text();
        })
        .then(html => {
          container.innerHTML = html;

          const links = container.querySelectorAll("a[href]");
          const currentPath = normalizedPath(window.location.pathname);

          links.forEach(link => {
            const rawHref = link.getAttribute("href") || "";
            let resolved;
            try {
              resolved = new URL(rawHref, baseRoot); 
            } catch (e) {
              return;
            }
            link.href = resolved.href;

            const linkPath = normalizedPath(resolved.pathname);
            if (linkPath === currentPath) {
              link.classList.add("active");
              if (link.parentElement) link.parentElement.classList.add("active");
            }
          });

          window.dispatchEvent(new CustomEvent(containerId + "Loaded", { detail: { url: htmlUrl } }));

          if (callback && typeof callback === "function") {
            callback();
          }
        })
        .catch(err => console.error(`Error loading ${containerId}:`, err));
    }

    loadComponent("navbar", navbarHtmlUrl, () => {
      if (typeof setupMenuToggle === "function") {
        setupMenuToggle(); 
      }
    });

    // Load footer
    loadComponent("footer", footerHtmlUrl);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();
