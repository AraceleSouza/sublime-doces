const CONFIG = {
  // >>> ALTERAR O TELEFONE: só números, com país e DDD. Ex.: "5511999999999"
  whatsapp: "5512996030812",
  // >>> ALTERAR O INSTAGRAM
  instagram: "sublimedoces.confeitaria",
  // >>> ATUALIZAR INFORMAÇÕES DE ENTREGA E ATENDIMENTO (ícone + texto)
  pedidoMinimoEntrega: 30, // em reais
  info: [
    { icon: "💬", text: "Atendimento pelo WhatsApp" },
    { icon: "🛵", text: "Entrega na região de São José dos Campos - SP" },
    { icon: "🧾", text: "Pedido mínimo para entrega: R$ 30,00" },
    { icon: "📅", text: "Encomendas mediante confirmação prévia" }
  ]
};

// >>> CATEGORIAS DO CARDÁPIO (o "id" deve ser igual ao campo "category" dos produtos)
const MENU_CATEGORIES = [
  { id: "todos", label: "Todos os produtos" },
  { id: "trufas", label: "Trufas" },
  { id: "festas", label: "Doces para festas e eventos" },
  { id: "natal", label: "Encomendas de Natal" }
];

// >>> CATEGORIAS DE NATAL (para voltar a usar "docinhos", "especiais" ou "outros", adicione aqui e use o id nos produtos)
const NATAL_CATEGORIES = [
  { id: "todos", label: "Todos" },
  { id: "bolos", label: "Sobremesas natalinas" },
  { id: "kits", label: "Lembrancinhas e presentes" }
];

/* >>> PRODUTOS DO CARDÁPIO (vendas diárias)
   ADICIONAR PRODUTO: copie uma linha { ... }, cole no final da lista e mude os campos.
   ALTERAR PREÇO: edite "price" dentro de "options". Use price: null para "Preço a combinar".
   VÁRIOS TAMANHOS: adicione mais itens em "options" (aparece um seletor no card).
   SUBSTITUIR FOTO: coloque o arquivo em assets/images/ e mude "image".
   EDITAR DESCRIÇÃO: mude "desc". */
const BP = "350 ml";
const FESTA = (id, name, p50, p100, desc) => ({ id, category: "festas", name, desc: desc || "Deliciosos docinhos, com texturas macias, recheios cremosos e sabores irresistíveis. Perfeitos para adoçar suas festas e comemorações!",
  image: `assets/images/${id}.jpg`, options: [{ label: "50 unidades", price: p50 }, { label: "100 unidades", price: p100 }] });

const PRODUCTS = [
  { id: "tr-brigadeiro", category: "trufas", name: "Trufa grande – Brigadeiro", desc: "Casquinha de chocolate com recheio cremoso de brigadeiro. Uma combinação irresistível!",
    image: "assets/images/tr-brigadeiro.png", options: [{ label: "Tamanho G", price: 7 }] },
  { id: "tr-beijinho", category: "trufas", name: "Trufa grande – Beijinho", desc: "Casquinha de chocolate recheada com um delicioso brigadeiro cremoso de coco.",
    image: "assets/images/tr-coco.jpeg", options: [{ label: "Tamanho G", price: 7 }] },
  { id: "tr-morango", category: "trufas", name: "Trufa grande – Morango", desc: "Chocolate por fora e um recheio cremoso de morango por dentro. Doce na medida certa!",
    image: "assets/images/tr-morango.jpg", options: [{ label: "Tamanho G", price: 8 }] },
  { id: "tr-maracuja", category: "trufas", name: "Trufa grande – Maracujá", desc: "Casquinha de chocolate com recheio cremoso de maracujá, unindo doçura e um toque azedinho.",
    image: "assets/images/tr-maracuja.jpg", options: [{ label: "Tamanho G", price: 8 }] },
  { id: "tr-ninho", category: "trufas", name: "Trufa grande – Leite Ninho", desc: "Casquinha de chocolate recheada com um cremoso e delicioso brigadeiro de Leite Ninho.",
    image: "assets/images/tr-ninho.jpg", options: [{ label: "Tamanho G", price: 8 }] },

  FESTA("fe-brigadeiro", "Brigadeiro Tradicional", 50, 100),
  FESTA("fe-beijinho", "Beijinho de Coco", 50, 100),
  FESTA("fe-branco", "Brigadeiro Branco", 50, 100),
  FESTA("fe-casadinho", "Casadinho", 50, 100),
  FESTA("fe-colorido", "Brigadeiro Colorido", 50, 100),
  FESTA("fe-ninho-nutella", "Brigadeiro Leite Ninho & Nutella", 80, 150),
  FESTA("fe-morango", "Brigadeiro de Morango", 80, 150),
  FESTA("fe-mini-brigadeiro", "Mini Trufas Brigadeiro", 80, 150),
  FESTA("fe-mini-beijinho", "Mini Trufas Beijinho", 80, 150),
  FESTA("fe-mini-maracuja", "Mini Trufas Maracujá", 80, 150)
];

/* >>> PRODUTOS DE NATAL (encomenda). Mesma estrutura acima. */
const PG = (a, b) => [{ label: "Tamanho P", price: a }, { label: "Tamanho G", price: b }];
const NATAL_PRODUCTS = [
  { id: "n-pave-ameixa", category: "bolos", name: "Creme Dois Amores com Calda de Ameixa",
    desc: "Uma deliciosa combinação de cremes branco e de chocolate, finalizada com uma irresistível calda de ameixa.", image: "assets/images/n-pave-ameixa.png", options: PG(80, 160) },
  { id: "n-pave-ninho", category: "bolos", name: "Pavê Ninho com Morangos",
    desc: "Cremoso pavê de leite Ninho com pedaços de morangos fresquinhos. Uma combinação de dar água na boca!", image: "assets/images/n-pave-ninhoo.png", options: PG(85, 170) },
  { id: "n-pudim", category: "bolos", name: "Pudim Tradicional",
    desc: "O clássico que não pode faltar na sua mesa! Pudim cremoso, com textura suave e uma deliciosa calda de caramelo.", image: "assets/images/n-pudim.png", options: [{ label: "Tamanho único", price: 80 }] },
  { id: "n-bombom-uva", category: "bolos", name: "Bombom de Uva",
    desc: "Uma combinação irresistível de uvas fresquinhas, creme branco e cobertura de chocolate. Uma sobremesa deliciosa para compartilhar!", image: "assets/images/n-bombom-uva.png", options: PG(80, 160) },
  { id: "n-bombom-morango", category: "bolos", name: "Bombom de Morango",
    desc: "Morango, creme branco e uma generosa cobertura de chocolate. Uma combinação perfeita para quem ama sobremesas especiais!", image: "assets/images/n-bombom-morango.png", options: PG(85, 170) },
  { id: "n-guirlanda", category: "kits", name: "Guirlanda de Brigadeiros",
    desc: "Uma linda guirlanda com 6 brigadeiros tradicionais, perfeita para presentear, decorar a mesa e adoçar o Natal!", image: "assets/images/n-guirlanda.png", options: [{ label: "Tamanho único", price: 20 }] },
  { id: "n-caixa", category: "kits", name: "Caixa de Brigadeiros",
    desc: "Uma caixinha com 4 brigadeiros personalizados, preparada com carinho para presentear ou surpreender alguém especial!", image: "assets/images/n-caixa.png", options: [{ label: "Tamanho único", price: 20 }] }
];

/* ===================== PARTE 2 – LÓGICA (não precisa editar) ===================== */

const PLACEHOLDER = "data:image/svg+xml;utf8," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#f1e6d6"/><text x="200" y="160" font-size="56" text-anchor="middle">🧁</text></svg>');

const $ = (s) => document.querySelector(s);
const brl = (n) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

let cart = [];
try { cart = JSON.parse(localStorage.getItem("sublime-cart")) || []; } catch (e) { cart = []; }

/* ---------- WhatsApp ---------- */
function waLink(text) {
  const num = String(CONFIG.whatsapp).replace(/\D/g, "");
  return "https://wa.me/" + num + "?text=" + encodeURIComponent(text);
}
function msgProduto(name) {
  return `Olá! Vim pelo cardápio digital da Sublime Doces e gostaria de fazer um pedido.\n\nProduto: ${name}\nQuantidade: `;
}
function msgNatal(name, size) {
  return `Olá! Vim pelo cardápio digital da Sublime Doces e gostaria de fazer uma encomenda de Natal.\n\nProduto: ${name}\nQuantidade: \nTamanho: ${size}\nData desejada para retirada ou entrega: \n\nGostaria de consultar a disponibilidade e as condições de pagamento.`;
}

/* ---------- Cards ---------- */
/* O preço aparece apenas dentro do seletor (ex.: "Tamanho G – R$ 7,00"). */
const optText = (o) => esc(o.label) + (o.price != null ? " – " + brl(o.price) : " – Preço a combinar");
function cardHTML(p, natal) {
  const sel = `<select aria-label="Tamanho ou quantidade de ${esc(p.name)}">${p.options.map((o, i) => `<option value="${i}">${optText(o)}</option>`).join("")}</select>`;
  return `<article class="card" data-id="${p.id}" data-natal="${natal ? 1 : 0}">
    ${natal ? '<span class="seal">Especial de Natal</span>' : ""}
    <img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" data-fallback>
    <div class="card-body">
      <h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p>
      ${sel}
      <div class="card-actions">
        <button class="btn btn-add" data-act="add">Adicionar</button>
        <a class="btn btn-wa" data-act="wa" target="_blank" rel="noopener" href="#">Encomendar</a>
      </div></div></article>`;
}
function renderGrid(el, list, natal) {
  el.innerHTML = list.length ? list.map((p) => cardHTML(p, natal)).join("") : '<p class="empty">Nenhum produto nesta categoria ainda.</p>';
  el.querySelectorAll(".card").forEach((c) => updateCard(c));
}
function findProduct(card) {
  const all = card.dataset.natal === "1" ? NATAL_PRODUCTS : PRODUCTS;
  return all.find((p) => p.id === card.dataset.id);
}
function updateCard(card) {
  const p = findProduct(card), natal = card.dataset.natal === "1";
  const sel = card.querySelector("select");
  const opt = p.options[sel ? +sel.value : 0];
  card.querySelector("[data-act=wa]").href = waLink(natal ? msgNatal(p.name, opt.label) : msgProduto(p.options.length > 1 ? `${p.name} (${opt.label})` : p.name));
}

/* ---------- Filtros ---------- */
function setupFilters(boxId, cats, onChange) {
  const box = $(boxId);
  box.innerHTML = cats.map((c, i) => `<button class="chip" data-cat="${c.id}" aria-pressed="${i === 0}">${esc(c.label)}</button>`).join("");
  box.addEventListener("click", (e) => {
    const b = e.target.closest(".chip"); if (!b) return;
    box.querySelectorAll(".chip").forEach((x) => x.setAttribute("aria-pressed", x === b));
    onChange(b.dataset.cat);
  });
}
function showMenu(cat) {
  if (cat === "natal") return renderGrid($("#menuGrid"), NATAL_PRODUCTS, true);
  renderGrid($("#menuGrid"), cat === "todos" ? PRODUCTS : PRODUCTS.filter((p) => p.category === cat), false);
}
function showNatal(cat) {
  renderGrid($("#natalGrid"), cat === "todos" ? NATAL_PRODUCTS : NATAL_PRODUCTS.filter((p) => p.category === cat), true);
}

/* ---------- Carrinho ---------- */
function saveCart() { try { localStorage.setItem("sublime-cart", JSON.stringify(cart)); } catch (e) {} }
function addToCart(card) {
  const p = findProduct(card), natal = card.dataset.natal === "1";
  const sel = card.querySelector("select"), idx = sel ? +sel.value : 0, opt = p.options[idx];
  const key = `${p.id}|${idx}`, found = cart.find((i) => i.key === key);
  if (found) found.qty++;
  else cart.push({ key, name: p.name, label: opt.label, price: opt.price, qty: 1, natal });
  saveCart(); renderCart(); openCart();
}
function totals(list) { return list.reduce((s, i) => s + (i.price || 0) * i.qty, 0); }
function renderCart() {
  $("#cartCount").textContent = cart.reduce((s, i) => s + i.qty, 0);
  const group = (title, list) => !list.length ? "" : `<h4>${title}</h4>` + list.map((i) => `
    <div class="line"><div><strong>${esc(i.name)}</strong><br><small>${esc(i.label)} · ${i.price != null ? brl(i.price) : "a combinar"}</small></div>
    <div class="qty"><button data-k="${i.key}" data-d="-1" aria-label="Diminuir">−</button><span>${i.qty}</span><button data-k="${i.key}" data-d="1" aria-label="Aumentar">+</button>
    <button class="rm" data-k="${i.key}" data-d="0" aria-label="Remover ${esc(i.name)}">🗑</button></div></div>`).join("");
  const trad = cart.filter((i) => !i.natal), nat = cart.filter((i) => i.natal);
  $("#cartItems").innerHTML = cart.length ? group("Pedidos (cardápio)", trad) + group("Encomendas de Natal (sob consulta de data)", nat) : '<p class="empty">Seu carrinho está vazio.</p>';
  $("#cartTotal").innerHTML = cart.length ? `<strong>Total: ${brl(totals(cart))}</strong>` : "";
  const t = totals(trad);
  $("#cartWarn").textContent = trad.length && t < CONFIG.pedidoMinimoEntrega ? `Pedido mínimo para entrega: ${brl(CONFIG.pedidoMinimoEntrega)}.` : (cart.some((i) => i.price == null) ? "Itens “a combinar” não entram no total." : "");
  $("#checkout").disabled = !cart.length;
}
function changeQty(key, d) {
  const i = cart.find((x) => x.key === key); if (!i) return;
  i.qty = d === 0 ? 0 : i.qty + d;
  cart = cart.filter((x) => x.qty > 0); saveCart(); renderCart();
}
const fmtLine = (i) => `- ${i.qty}x ${i.name} (${i.label})${i.price != null ? " – " + brl(i.price * i.qty) : " – a combinar"}`;
function checkout() {
  const trad = cart.filter((i) => !i.natal), nat = cart.filter((i) => i.natal);
  let m = "Olá! Vim pelo cardápio digital da Sublime Doces e gostaria de fazer um pedido.\n";
  if (trad.length) m += `\n*PEDIDO (cardápio)*\n${trad.map(fmtLine).join("\n")}\nSubtotal: ${brl(totals(trad))}\n`;
  if (nat.length) m += `\n*ENCOMENDA DE NATAL*\n${nat.map(fmtLine).join("\n")}\nSubtotal: ${brl(totals(nat))}\nData desejada para retirada ou entrega: \nGostaria de consultar a disponibilidade e as condições de pagamento.\n`;
  m += `\nTotal: ${brl(totals(cart))}`;
  window.open(waLink(m), "_blank", "noopener");
}
function openCart() { $("#cart").classList.add("open"); $("#cart").setAttribute("aria-hidden", "false"); $("#overlay").hidden = false; }
function closeCart() { $("#cart").classList.remove("open"); $("#cart").setAttribute("aria-hidden", "true"); $("#overlay").hidden = true; }

/* ---------- Inicialização ---------- */
function init() {
  setupFilters("#menuFilters", MENU_CATEGORIES, showMenu); showMenu("todos");
  setupFilters("#natalFilters", NATAL_CATEGORIES, showNatal); showNatal("todos");
  $("#infoGrid").innerHTML = CONFIG.info.map((i) => `<li><span aria-hidden="true">${i.icon}</span>${esc(i.text)}</li>`).join("");
  $("#igLink").href = "https://instagram.com/" + CONFIG.instagram; $("#igLink").textContent = "@" + CONFIG.instagram;
  $("#footDelivery").innerHTML = CONFIG.info.filter((i) => /entrega/i.test(i.text)).map((i) => `<span>${esc(i.text)}</span>`).join("");
  $("#year").textContent = new Date().getFullYear();
  document.querySelectorAll("[data-wa=geral]").forEach((a) => (a.href = waLink("Olá! Vim pelo cardápio digital da Sublime Doces e gostaria de fazer um pedido.")));

  document.addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (card && e.target.closest("[data-act=add]")) addToCart(card);
    const q = e.target.closest("[data-k]"); if (q) changeQty(q.dataset.k, +q.dataset.d);
    if (e.target.closest("#nav a")) closeMenu();
  });
  document.addEventListener("change", (e) => { const c = e.target.closest(".card"); if (c && e.target.tagName === "SELECT") updateCard(c); });
  document.addEventListener("error", (e) => { if (e.target.matches && e.target.matches("img[data-fallback]") && e.target.src !== PLACEHOLDER) e.target.src = PLACEHOLDER; }, true);
  document.querySelectorAll("img[data-fallback]").forEach((img) => { if (img.complete && !img.naturalWidth) img.src = PLACEHOLDER; });

  $("#cartBtn").onclick = openCart; $("#cartClose").onclick = closeCart; $("#overlay").onclick = closeCart;
  $("#checkout").onclick = checkout;
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeCart(); closeMenu(); } });
  $("#menuBtn").onclick = () => { const o = $("#nav").classList.toggle("open"); $("#menuBtn").setAttribute("aria-expanded", o); };
  renderCart();
}
function closeMenu() { $("#nav").classList.remove("open"); $("#menuBtn").setAttribute("aria-expanded", "false"); }
document.addEventListener("DOMContentLoaded", init);
