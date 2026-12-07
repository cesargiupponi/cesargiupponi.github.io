  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".app .grid > div, section.plain h2, .work li, .story, .skills > div, footer")
      .forEach((el) => { el.classList.add("reveal"); io.observe(el); });
  }

document.querySelectorAll(".lang a").forEach((a) => a.addEventListener("click", () => {
  try { localStorage.setItem("lang", a.getAttribute("href") === "/pt/" ? "pt" : "en"); } catch (e) {}
}));
