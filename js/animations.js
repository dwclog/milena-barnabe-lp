// Animações ligadas à rolagem. Não rodam com "reduzir movimento" ativado.
(() => {
  if (
    !matchMedia("(prefers-reduced-motion: reduce)").matches &&
    "IntersectionObserver" in window &&
    Element.prototype.animate
  ) {
    const curva = "cubic-bezier(.2,.7,.2,1)";
    // Só anima o que ainda está fora da tela. Esses elementos ficam escondidos
    // desde já, para não aparecerem antes de a animação começar.
    const entrar = (seletor, de, passo = 0) => {
      const obs = new IntersectionObserver(
        (es) => {
          es.filter((e) => e.isIntersecting).forEach((e, i) => {
            obs.unobserve(e.target);
            e.target.animate(
              [
                { opacity: 0, ...de },
                { opacity: 1, translate: "0 0", scale: "1" },
              ],
              { duration: 850, delay: i * passo, easing: curva, fill: "backwards" },
            );
            e.target.classList.remove("espera");
          });
        },
        { rootMargin: "0px 0px -6% 0px" },
      );
      document.querySelectorAll(seletor).forEach((el) => {
        if (el.getBoundingClientRect().top < innerHeight) return; // já visível: não mexe
        el.classList.add("espera");
        obs.observe(el);
      });
    };
    entrar(".gallery img", { translate: "0 50px", scale: ".96" });
    entrar("main section .head", { translate: "0 34px" });
    entrar(".mentor .card, .contact.card", { translate: "0 50px", scale: ".96" });
    entrar(".facts", { translate: "0 50px", scale: ".96" });
    entrar(".facts .extra, .facts .btn", { translate: "30px 0" }, 160);
    entrar(".chips li", { translate: "0 12px", scale: ".85" }, 90);
    entrar(".chapter", { translate: "0 40px" }, 120);
    entrar(".faq details", { translate: "-30px 0" }, 90);
    entrar("footer.site .wrap > *", { translate: "0 24px" }, 120);

    document.querySelectorAll("details").forEach((d) =>
      d.addEventListener("toggle", () => {
        if (d.open)
          d.querySelector("p").animate(
            [
              { opacity: 0, translate: "0 -10px" },
              { opacity: 1, translate: "0 0" },
            ],
            { duration: 350, easing: curva },
          );
      }),
    );

    // frase: palavras acendem conforme a rolagem
    const frase = document.querySelector(".quote p");
    const quebrar = (no) =>
      [...no.childNodes].forEach((n) => {
        if (n.nodeType !== 3) return quebrar(n);
        const f = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((t) => {
          if (!t.trim()) return f.append(t);
          const s = document.createElement("span");
          s.className = "w";
          s.textContent = t;
          f.append(s);
        });
        n.replaceWith(f);
      });
    quebrar(frase);
    const palavras = frase.querySelectorAll(".w");
    const trilha = document.querySelector(".trail");
    const paradas = [...trilha.querySelectorAll(".stop")];
    trilha.classList.add("live");
    const foto = document.querySelector(".portrait img");
    const barra = document.getElementById("progresso");
    const limitar = (v) => Math.min(1, Math.max(0, v));
    let pendente = false;
    const quadro = () => {
      pendente = false;
      const h = innerHeight,
        max = document.documentElement.scrollHeight - h;
      const fim = scrollY >= max - 4;
      barra.style.transform = "scaleX(" + limitar(scrollY / max) + ")";
      foto.style.translate = "0 " + Math.min(scrollY * 0.08, 40) + "px";
      paradas.forEach((p) => {
        const r = p.getBoundingClientRect(),
          marca = h * 0.72;
        p.classList.toggle("on", fim || r.top < marca);
        p.style.setProperty("--p", fim ? 1 : limitar((marca - r.top) / r.height));
      });
      const q = frase.getBoundingClientRect();
      const n = limitar((h * 0.9 - q.top) / (h * 0.45)) * palavras.length;
      palavras.forEach((w, i) => (w.style.opacity = i < n ? 1 : 0.18));
    };
    const pedir = () => {
      if (!pendente) {
        pendente = true;
        requestAnimationFrame(quadro);
      }
    };
    addEventListener("scroll", pedir, { passive: true });
    addEventListener("resize", pedir);
    quadro();
  }
})();
