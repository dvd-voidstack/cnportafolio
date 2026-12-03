(function () {
  "use strict";

  var $$ = function (sel, scope) { return Array.prototype.slice.call((scope || document).querySelectorAll(sel)); };
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function safe(fn, name) {
    try { fn(); } catch (e) { console.warn("[" + name + "]", e); }
  }

  function marcarRevelables() {
    var candidatos = $$(".intro-card, .objetivos-card, .tarea-card, .indice-boton, .unidad-header");
    candidatos.forEach(function (el) { el.classList.add("reveal"); });
  }

  function initRevelado() {
    var elementos = $$(".reveal");
    if (!elementos.length) return;

    if (reduced || !("IntersectionObserver" in window)) {
      elementos.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("is-visible");
          io.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.01, rootMargin: "0px 0px -3% 0px" });

    elementos.forEach(function (el) { io.observe(el); });

    // Red de seguridad: si algo queda oculto, se revela igual a los 5s
    setTimeout(function () {
      $$(".reveal:not(.is-visible)").forEach(function (el) { el.classList.add("is-visible"); });
    }, 5000);
  }

  function initAnclas() {
    document.addEventListener("click", function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute("href");
      if (!id || id === "#") return;
      var el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      var top = el.getBoundingClientRect().top + window.scrollY - 16;
      window.scrollTo({ top: top, behavior: reduced ? "auto" : "smooth" });
      history.pushState(null, "", id);
    });
  }

  function boot() {
    document.documentElement.classList.add("js-enabled");
    safe(marcarRevelables, "marcarRevelables");
    safe(initRevelado, "initRevelado");
    safe(initAnclas, "initAnclas");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
