/**
 * ============================================================================
 * CONFIGURAÇÃO CENTRAL DAS DEMONSTRAÇÕES — EIXO SISTEMAS (VERSÃO 3)
 * Edite apenas este bloco para atualizar WhatsApp, E-mail e links em TODAS
 * as 6 páginas demonstrativas dentro da pasta /demos/.
 * ============================================================================
 */
window.CONFIG_DEMO = {
  nomeMarca: "Eixo Sistemas",
  whatsappNumero: "5599999999999", // <-- TROQUE AQUI: 55 + DDD + Número (apenas dígitos)
  emailContato: "contato.eixosistemas@gmail.com",
  checkoutFinancas360Essencial: "https://seu-link-essencial-aqui.com",
  checkoutFinancas360Pro: "https://seu-link-pro-aqui.com",
  siteVoltarUrl: "../index.html"
};

window.EIXO_UTILS = {
  getConfig() {
    return Object.assign({
      nomeMarca: "Eixo Sistemas",
      whatsappNumero: "5599999999999",
      emailContato: "contato.eixosistemas@gmail.com",
      checkoutFinancas360Essencial: "https://seu-link-essencial-aqui.com",
      checkoutFinancas360Pro: "https://seu-link-pro-aqui.com",
      siteVoltarUrl: "../index.html"
    }, window.CONFIG_DEMO || {});
  },
  esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  },
  brl(val) {
    const n = Number(val) || 0;
    return n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  },
  openWA(msg) {
    const cfg = this.getConfig();
    const num = String(cfg.whatsappNumero || "").replace(/\D/g, "");
    const url = `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  },
  openCheckout(urlKey, placeholderFrag, fallbackMsg) {
    const cfg = this.getConfig();
    const link = String(cfg[urlKey] || "").trim();
    if (link && !link.includes(placeholderFrag)) {
      window.open(link, "_blank", "noopener,noreferrer");
    } else {
      this.openWA(fallbackMsg);
    }
  },
  toast(text) {
    let el = document.getElementById("eixoToast");
    if (!el) {
      el = document.createElement("div");
      el.id = "eixoToast";
      el.style.cssText = "position:fixed;bottom:22px;left:50%;transform:translateX(-50%);background:#0F172A;color:#fff;padding:11px 18px;border-radius:10px;font-size:0.86rem;font-weight:600;z-index:9999;box-shadow:0 10px 25px rgba(2,6,23,.35);opacity:0;transition:opacity .2s ease;pointer-events:none;max-width:92vw;text-align:center;";
      document.body.appendChild(el);
    }
    el.textContent = text;
    el.style.opacity = "1";
    clearTimeout(window.__eixoToastT);
    window.__eixoToastT = setTimeout(() => { el.style.opacity = "0"; }, 2600);
  },
  copyText(txt, okMsg) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(txt).then(() => this.toast(okMsg || "Copiado!"));
    } else {
      const ta = document.createElement("textarea");
      ta.value = txt;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); this.toast(okMsg || "Copiado!"); } catch (e) { this.toast("Selecione e copie manualmente."); }
      ta.remove();
    }
  }
};
