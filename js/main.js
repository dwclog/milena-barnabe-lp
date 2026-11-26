// Botões de WhatsApp e Instagram, copiar número e botão flutuante.
(() => {
  document.querySelectorAll("[data-wa]").forEach((a) => {
    a.href = "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(CONFIG.mensagens[a.dataset.wa]);
  });
  if (CONFIG.instagram) {
    document.querySelectorAll("[data-ig]").forEach((a) => {
      a.href = "https://instagram.com/" + CONFIG.instagram;
      a.querySelector("[data-ig-user]").textContent = "@" + CONFIG.instagram;
      a.hidden = false;
    });
  }
  const copiar = document.getElementById("copiar");
  copiar.addEventListener("click", () => {
    const fone = document.getElementById("fone");
    const selecionar = () => {
      getSelection().selectAllChildren(fone);
      copiar.textContent = "Número selecionado";
    };
    if (!navigator.clipboard) return selecionar();
    navigator.clipboard
      .writeText(fone.textContent)
      .then(() => (copiar.textContent = "Número copiado"))
      .catch(selecionar);
  });
  const flutuante = document.getElementById("flutuante");
  const atualizar = () => {
    const passouLinks = document.getElementById("links").getBoundingClientRect().bottom < 0;
    const noContato = document.getElementById("contato").getBoundingClientRect().top < innerHeight * 0.8;
    flutuante.classList.toggle("off", !passouLinks || noContato);
  };
  addEventListener("scroll", atualizar, { passive: true });
  addEventListener("resize", atualizar);
  atualizar();

  // reflexo de vidro: guarda a posição do dedo ou do mouse dentro do botão
  document.querySelectorAll(".btn").forEach((botao) => {
    const seguir = (e) => {
      const r = botao.getBoundingClientRect();
      botao.style.setProperty("--mx", e.clientX - r.left + "px");
      botao.style.setProperty("--my", e.clientY - r.top + "px");
    };
    botao.addEventListener("pointermove", seguir, { passive: true });
    botao.addEventListener("pointerdown", seguir, { passive: true });
  });
})();
