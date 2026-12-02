/* ==========================================================
   Debbie Morrow People Solutions — site scripts
   ========================================================== */

/* ----- Contact form settings ------------------------------
   The site is static, so the contact form needs a free form
   service to send emails. Recommended: https://formspree.io
   1. Sign up with debbie@dmps.uk and create a form
   2. Paste the form ID (e.g. "xyzabcd") below
   Until then, the form opens the visitor's email app instead.
   ---------------------------------------------------------- */
const FORMSPREE_ID = "";            // e.g. "xyzabcd"
const CONTACT_EMAIL = "debbie@dmps.uk";

document.addEventListener("DOMContentLoaded", () => {
  /* Footer year */
  document.querySelectorAll("[data-year]").forEach(el => (el.textContent = new Date().getFullYear()));

  /* Mobile menu */
  const toggle = document.querySelector(".menu-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
    });
    links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }));
  }

  /* Header shadow on scroll */
  const header = document.querySelector(".site-header");
  const onScroll = () => header && header.classList.toggle("scrolled", window.scrollY > 10);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Blog rendering (needs posts.js) */
  if (typeof POSTS !== "undefined") {
    renderLatest();
    renderBlogList();
    renderSinglePost();
  }

  /* Services sub-nav highlight */
  highlightServiceNav();

  /* Contact form */
  setupContactForm();

  /* Reveal on scroll — runs last so blog cards are included */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add("in"));
  }
});

/* ---------- Helpers ---------- */
function formatDate(iso) {
  return new Date(iso + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}
function sortedPosts() {
  return [...POSTS].sort((a, b) => b.date.localeCompare(a.date));
}
function postCard(p) {
  return `
    <a class="post-card reveal" href="post.html?p=${encodeURIComponent(p.slug)}">
      <div class="thumb"><img src="${p.image}" alt="" loading="lazy"></div>
      <div class="body">
        <time datetime="${p.date}">${formatDate(p.date)} · ${p.category}</time>
        <h3>${p.title}</h3>
        <p>${p.excerpt}</p>
        <span class="more">Read more →</span>
      </div>
    </a>`;
}

/* ---------- Home: latest 3 posts ---------- */
function renderLatest() {
  const el = document.getElementById("latest-posts");
  if (!el) return;
  el.innerHTML = sortedPosts().slice(0, 3).map(postCard).join("");
}

/* ---------- Blog list with category filter ---------- */
function renderBlogList() {
  const list = document.getElementById("post-list");
  const filters = document.getElementById("post-filters");
  if (!list) return;

  const posts = sortedPosts();
  const cats = ["All", ...new Set(posts.map(p => p.category))];

  const draw = cat => {
    const shown = cat === "All" ? posts : posts.filter(p => p.category === cat);
    list.innerHTML = shown.map(postCard).join("");
    list.querySelectorAll(".reveal").forEach(el => el.classList.add("in"));
  };

  if (filters) {
    filters.innerHTML = cats.map((c, i) =>
      `<button class="filter" type="button" aria-pressed="${i === 0}" data-cat="${c}">${c}</button>`).join("");
    filters.addEventListener("click", e => {
      const btn = e.target.closest(".filter");
      if (!btn) return;
      filters.querySelectorAll(".filter").forEach(b => b.setAttribute("aria-pressed", b === btn));
      draw(btn.dataset.cat);
    });
  }
  draw("All");
}

/* ---------- Single post page ---------- */
function renderSinglePost() {
  const el = document.getElementById("post");
  if (!el) return;

  const slug = new URLSearchParams(location.search).get("p");
  const posts = sortedPosts();
  const i = posts.findIndex(p => p.slug === slug);

  if (i === -1) {
    el.innerHTML = `
      <div class="container narrow post-header">
        <h1>Post not found</h1>
        <p>Sorry, we couldn't find that article. <a href="blog.html">Browse all posts</a>.</p>
      </div>`;
    return;
  }

  const p = posts[i];
  const newer = posts[i - 1];
  const older = posts[i + 1];
  document.title = `${p.title} | Debbie Morrow People Solutions`;
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", p.excerpt);

  const url = encodeURIComponent(location.href);
  const text = encodeURIComponent(p.title);

  el.innerHTML = `
    <header class="container narrow post-header">
      <a href="blog.html" class="text-muted">← All posts</a>
      <p class="mt-2" style="margin-bottom:0"><time datetime="${p.date}">${formatDate(p.date)}</time> · ${p.category}</p>
      <h1>${p.title}</h1>
    </header>
    <div class="container">
      <figure class="post-cover" style="margin-top:0"><img src="${p.image}" alt=""></figure>
    </div>
    <div class="container narrow post-content">
      ${p.body}
      <div class="share">
        <span>Share:</span>
        <a href="https://www.linkedin.com/sharing/share-offsite/?url=${url}" target="_blank" rel="noopener" aria-label="Share on LinkedIn">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>
        </a>
        <a href="https://www.facebook.com/sharer/sharer.php?u=${url}" target="_blank" rel="noopener" aria-label="Share on Facebook">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07z"/></svg>
        </a>
        <a href="mailto:?subject=${text}&body=${url}" aria-label="Share by email">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg>
        </a>
      </div>
      <nav class="post-nav" aria-label="More posts">
        ${older ? `<a class="btn btn-ghost" href="post.html?p=${older.slug}">← ${older.title}</a>` : "<span></span>"}
        ${newer ? `<a class="btn btn-ghost" href="post.html?p=${newer.slug}">${newer.title} →</a>` : ""}
      </nav>
    </div>`;
}

/* ---------- Services: highlight current section in sub-nav ---------- */
function highlightServiceNav() {
  const nav = document.querySelector(".service-nav");
  if (!nav || !("IntersectionObserver" in window)) return;
  const links = [...nav.querySelectorAll("a")];
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll(".service[id]").forEach(s => io.observe(s));
}

/* ---------- Contact form ---------- */
function setupContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const status = document.getElementById("form-status");

  form.addEventListener("submit", async e => {
    e.preventDefault();
    if (form.website && form.website.value) return; // spam honeypot

    const data = new FormData(form);
    status.className = "form-status";

    if (!FORMSPREE_ID) {
      // Fallback: open the visitor's email app with the message filled in
      const subject = encodeURIComponent(`Website enquiry from ${data.get("name")}`);
      const body = encodeURIComponent(
        `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nOrganisation: ${data.get("organisation") || "-"}\n` +
        `Phone: ${data.get("phone") || "-"}\nInterested in: ${data.get("topic")}\n\n${data.get("message")}`);
      location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
      status.textContent = "Your email app should now open with your message ready to send.";
      status.classList.add("ok");
      return;
    }

    const btn = form.querySelector("button[type=submit]");
    btn.disabled = true;
    btn.textContent = "Sending…";
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST", body: data, headers: { Accept: "application/json" }
      });
      if (!res.ok) throw new Error();
      form.reset();
      status.textContent = "Thank you – your message has been sent. Debbie will be in touch soon.";
      status.classList.add("ok");
    } catch {
      status.innerHTML = `Sorry, something went wrong. Please email <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a> directly.`;
      status.classList.add("err");
    } finally {
      btn.disabled = false;
      btn.textContent = "Send message";
    }
  });
}
