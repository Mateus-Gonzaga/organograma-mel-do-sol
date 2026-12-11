(function () {
  var tree = document.getElementById("tree");
  var area = document.getElementById("print-area");
  var raiasBox = document.getElementById("raias");
  var CHAVE = "organograma-dados";

  /* ================= Dados (editáveis, salvos no navegador) ================= */
  var seq = 0;
  function novoId(p) { return p + Date.now().toString(36) + (seq++).toString(36); }

  function normalizar(org) {
    var d = {
      id: "root", setor: org.setor, foto: org.foto, icone: org.icone, responsavel: org.responsavel || "",
      descricao: org.descricao || "", ligacoes: org.ligacoes || [],
      filhos: (org.filhos || []).map(function (s, i) {
        return {
          id: s.id || "s" + i, setor: s.setor, foto: s.foto, icone: s.icone || "🏢",
          responsavel: s.responsavel || "", descricao: s.descricao || "",
          etapas: (s.etapas || []).map(function (e, j) {
            return typeof e === "string" ? { id: "s" + i + "e" + j, texto: e } : e;
          }),
        };
      }),
    };
    return d;
  }

  var DATA;
  try { DATA = JSON.parse(localStorage.getItem(CHAVE)); } catch (e) {}
  if (!DATA || !DATA.filhos) DATA = normalizar(window.ORG);
  window.DADOS_ORG = function () { return DATA; };

  function salvar() {
    try { localStorage.setItem(CHAVE, JSON.stringify(DATA)); }
    catch (e) { alert("Não há mais espaço para salvar no navegador. Use 'Salvar arquivo' e remova alguma foto."); }
  }

  function acharSetor(id) { return DATA.filhos.filter(function (s) { return s.id === id; })[0]; }

  /* ================= Renderização ================= */
  var editando = false;
  var abertos = {}; // setores expandidos

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function campo(tag, cls, obj, prop, placeholder) {
    var e = el(tag, cls, obj[prop] || "");
    e.dataset.placeholder = placeholder;
    if (editando) {
      e.contentEditable = "true";
      e.spellcheck = true;
      e.addEventListener("blur", function () {
        obj[prop] = e.textContent.trim();
        salvar();
        atualizarBusca();
        desenharLigacoes();
      });
      e.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" && !ev.shiftKey) { ev.preventDefault(); e.blur(); }
      });
      e.addEventListener("click", function (ev) { ev.stopPropagation(); });
    }
    return e;
  }

  function botaoMini(txt, titulo, fn, cls) {
    var b = el("button", "mini " + (cls || ""), txt);
    b.type = "button";
    b.title = titulo;
    b.setAttribute("aria-label", titulo);
    b.addEventListener("click", function (ev) { ev.stopPropagation(); fn(); });
    return b;
  }

  function cartao(n, root) {
    var card = el("div", "node" + (root ? " node--root" : ""));
    card.dataset.id = n.id;
    var temEtapas = !root && n.etapas;

    var head = el("div", "node-head");
    head.appendChild(campo("span", "node-ico", n, "icone", "🏢"));
    head.appendChild(campo("span", "node-title", n, "setor", "Nome do setor"));
    if (temEtapas) {
      var tg = el("button", "node-toggle", abertos[n.id] ? "▴" : "▾");
      tg.type = "button";
      tg.setAttribute("aria-label", "Mostrar ou ocultar etapas");
      tg.setAttribute("aria-expanded", String(!!abertos[n.id]));
      head.appendChild(tg);
      head.addEventListener("click", function () {
        if (modoLigar) return;
        abertos[n.id] = !abertos[n.id];
        render();
      });
    }
    card.appendChild(head);

    var r = el("div", "node-resp");
    r.appendChild(avatar(n));
    var rt = el("div", "resp-txt");
    rt.appendChild(el("small", null, "Responsável"));
    rt.appendChild(campo("strong", null, n, "responsavel", "Nome do responsável"));
    r.appendChild(rt);
    card.appendChild(r);
    if (n.descricao || editando) card.appendChild(campo("p", "node-desc", n, "descricao", "Descrição do setor"));

    if (editando && !root) {
      var bar = el("div", "edit-bar");
      var i = DATA.filhos.indexOf(n);
      bar.appendChild(botaoMini("+ Etapa", "Adicionar etapa", function () {
        n.etapas.push({ id: novoId("e"), texto: "Nova etapa" });
        abertos[n.id] = true; salvar(); render();
      }));
      if (i > 0) bar.appendChild(botaoMini("◀", "Mover setor para antes", function () { mover(DATA.filhos, i, -1); }));
      if (i < DATA.filhos.length - 1) bar.appendChild(botaoMini("▶", "Mover setor para depois", function () { mover(DATA.filhos, i, 1); }));
      bar.appendChild(botaoMini("✕", "Excluir setor", function () {
        if (!confirm('Excluir o setor "' + n.setor + '" e suas etapas?')) return;
        var ids = [n.id].concat(n.etapas.map(function (e) { return e.id; }));
        DATA.filhos.splice(i, 1);
        DATA.ligacoes = DATA.ligacoes.filter(function (l) { return ids.indexOf(l.de) < 0 && ids.indexOf(l.para) < 0; });
        salvar(); render();
      }, "perigo"));
      card.appendChild(bar);
    }
    if (n.id) card.dataset.busca = ((n.setor || "") + " " + (n.responsavel || "")).toLowerCase();
    return card;
  }

  /* ---------- Foto do responsável ---------- */
  function iniciais(nome) {
    var p = (nome || "").trim().split(/\s+/).filter(function (w) { return w.length > 2 || /^[A-Z]/.test(w); });
    return ((p[0] || "?")[0] + (p.length > 1 ? p[p.length - 1][0] : "")).toUpperCase();
  }
  function avatar(n) {
    var a = el(editando ? "button" : "span", "avatar" + (n.foto ? "" : " avatar--vazio"));
    if (n.foto) {
      var img = el("img");
      img.src = n.foto;
      img.alt = "Foto de " + (n.responsavel || "responsável");
      a.appendChild(img);
    } else {
      a.appendChild(el("span", "avatar-ini", iniciais(n.responsavel)));
    }
    if (editando) {
      a.type = "button";
      a.title = n.foto ? "Trocar ou remover a foto" : "Adicionar foto do responsável";
      a.setAttribute("aria-label", a.title);
      a.appendChild(el("span", "avatar-cam", "📷"));
      a.addEventListener("click", function (ev) {
        ev.stopPropagation();
        if (n.foto && confirm("Remover a foto atual?\n\nOK = remover · Cancelar = escolher outra")) {
          delete n.foto; salvar(); render(); return;
        }
        escolherFoto(function (url) { n.foto = url; salvar(); render(); });
      });
    }
    return a;
  }
  var inputFoto = document.createElement("input");
  inputFoto.type = "file";
  inputFoto.accept = "image/*";
  inputFoto.hidden = true;
  document.body.appendChild(inputFoto);
  function escolherFoto(cb) {
    inputFoto.onchange = function () {
      var f = inputFoto.files[0];
      inputFoto.value = "";
      if (!f) return;
      var img = new Image();
      img.onload = function () {
        // recorta quadrado no centro e reduz p/ 200px (leve para salvar no navegador)
        var t = 200, lado = Math.min(img.width, img.height);
        var c = document.createElement("canvas");
        c.width = c.height = t;
        c.getContext("2d").drawImage(img, (img.width - lado) / 2, (img.height - lado) / 2, lado, lado, 0, 0, t, t);
        URL.revokeObjectURL(img.src);
        cb(c.toDataURL("image/jpeg", 0.85));
      };
      img.onerror = function () { alert("Não foi possível abrir essa imagem."); };
      img.src = URL.createObjectURL(f);
    };
    inputFoto.click();
  }

  function mover(lista, i, d) {
    var x = lista.splice(i, 1)[0];
    lista.splice(i + d, 0, x);
    salvar(); render();
  }

  function cartaoEtapa(s, e, j) {
    var c = el("div", "node node--etapa");
    c.dataset.id = e.id;
    c.dataset.busca = e.texto.toLowerCase();
    c.appendChild(el("span", "num", String(j + 1)));
    c.appendChild(campo("span", "etapa-txt", e, "texto", "Descreva a etapa"));
    if (editando) {
      var bar = el("span", "edit-bar edit-bar--etapa");
      if (j > 0) bar.appendChild(botaoMini("▲", "Mover etapa para cima", function () { mover(s.etapas, j, -1); }));
      if (j < s.etapas.length - 1) bar.appendChild(botaoMini("▼", "Mover etapa para baixo", function () { mover(s.etapas, j, 1); }));
      bar.appendChild(botaoMini("✕", "Excluir etapa", function () {
        s.etapas.splice(j, 1);
        DATA.ligacoes = DATA.ligacoes.filter(function (l) { return l.de !== e.id && l.para !== e.id; });
        salvar(); render();
      }, "perigo"));
      c.appendChild(bar);
    }
    return c;
  }

  function render() {
    tree.innerHTML = "";
    var li = el("li");
    li.appendChild(cartao(DATA, true));
    var ul = el("ul");
    DATA.filhos.forEach(function (s, i) {
      var sli = el("li");
      if (i > 0) sli.appendChild(el("span", "seta", "➜"));
      sli.appendChild(cartao(s, false));
      var eul = el("ul");
      s.etapas.forEach(function (e, j) {
        var eli = el("li");
        eli.appendChild(cartaoEtapa(s, e, j));
        eul.appendChild(eli);
      });
      if (s.etapas.length) sli.appendChild(eul);
      if (!abertos[s.id]) sli.classList.add("collapsed");
      ul.appendChild(sli);
    });
    if (editando) {
      var add = el("li", "add-setor");
      add.appendChild(botaoMini("+ Novo setor", "Adicionar setor no fim do fluxo", novoSetor, "grande"));
      ul.appendChild(add);
    }
    li.appendChild(ul);
    tree.appendChild(li);

    raiasBox.innerHTML = "";
    if (sel.value === "raias") raiasBox.innerHTML = window.montarRaias(DATA);
    atualizarBusca();
    requestAnimationFrame(desenharLigacoes);
  }

  function novoSetor() {
    var s = { id: novoId("s"), setor: "Novo setor", icone: "🏢", responsavel: "Responsável", descricao: "", etapas: [] };
    DATA.filhos.push(s);
    abertos[s.id] = true;
    salvar(); render();
  }

  /* ================= Ligações (setas extras entre cards) ================= */
  var NS = "http://www.w3.org/2000/svg";
  var svgLig = document.createElementNS(NS, "svg");
  svgLig.setAttribute("class", "ligacoes");
  svgLig.innerHTML = '<defs><marker id="lig-seta" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#8a1f22"/></marker></defs>';
  area.appendChild(svgLig);

  function caixa(id) {
    var n = tree.querySelector('[data-id="' + id + '"]');
    if (!n || !n.offsetParent) return null;
    var a = area.getBoundingClientRect(), r = n.getBoundingClientRect();
    var z = parseFloat(getComputedStyle(area).zoom) || 1;
    return { x: (r.left - a.left) / z, y: (r.top - a.top) / z, w: r.width / z, h: r.height / z };
  }

  function desenharLigacoes() {
    Array.prototype.slice.call(svgLig.querySelectorAll("g")).forEach(function (g) { g.remove(); });
    if (tree.hidden) return;
    svgLig.setAttribute("width", area.scrollWidth);
    svgLig.setAttribute("height", area.scrollHeight);
    DATA.ligacoes.forEach(function (l, i) {
      var A = caixa(l.de), B = caixa(l.para);
      if (!A || !B) return;
      // sai da borda mais próxima do destino
      var ax, ay, bx, by, d;
      var dx = (B.x + B.w / 2) - (A.x + A.w / 2), dy = (B.y + B.h / 2) - (A.y + A.h / 2);
      if (Math.abs(dx) > Math.abs(dy)) {
        ax = dx > 0 ? A.x + A.w : A.x; ay = A.y + A.h / 2;
        bx = dx > 0 ? B.x : B.x + B.w; by = B.y + B.h / 2;
        var mx = (ax + bx) / 2;
        d = "M" + ax + "," + ay + " C" + mx + "," + ay + " " + mx + "," + by + " " + bx + "," + by;
      } else {
        ax = A.x + A.w / 2; ay = dy > 0 ? A.y + A.h : A.y;
        bx = B.x + B.w / 2; by = dy > 0 ? B.y : B.y + B.h;
        var my = (ay + by) / 2;
        d = "M" + ax + "," + ay + " C" + ax + "," + my + " " + bx + "," + my + " " + bx + "," + by;
      }
      var g = document.createElementNS(NS, "g");
      g.innerHTML = '<path class="lig-hit" d="' + d + '"/><path class="lig-linha" d="' + d + '" marker-end="url(#lig-seta)"/>';
      if (l.rotulo) {
        var t = document.createElementNS(NS, "text");
        t.setAttribute("x", (ax + bx) / 2); t.setAttribute("y", (ay + by) / 2 - 6);
        t.setAttribute("class", "lig-rotulo"); t.textContent = l.rotulo;
        g.appendChild(t);
      }
      g.addEventListener("click", function () {
        if (!editando) return;
        var r = prompt("Texto da seta (deixe em branco para nenhum).\nPara EXCLUIR a ligação digite: excluir", l.rotulo || "");
        if (r === null) return;
        if (r.trim().toLowerCase() === "excluir") DATA.ligacoes.splice(i, 1);
        else l.rotulo = r.trim();
        salvar(); desenharLigacoes();
      });
      svgLig.appendChild(g);
    });
  }
  window.addEventListener("resize", desenharLigacoes);

  var modoLigar = false, origem = null;
  function setModoLigar(on) {
    modoLigar = on; origem = null;
    document.body.classList.toggle("ligando", on);
    btnLigar.setAttribute("aria-pressed", String(on));
    aviso(on ? "Clique no card de ORIGEM da seta…" : "");
    tree.querySelectorAll(".origem").forEach(function (n) { n.classList.remove("origem"); });
  }
  tree.addEventListener("click", function (ev) {
    if (!modoLigar) return;
    var n = ev.target.closest(".node");
    if (!n || !n.dataset.id) return;
    ev.stopPropagation();
    if (!origem) {
      origem = n.dataset.id; n.classList.add("origem");
      aviso("Agora clique no card de DESTINO…");
    } else if (origem !== n.dataset.id) {
      DATA.ligacoes.push({ de: origem, para: n.dataset.id, rotulo: "" });
      salvar(); setModoLigar(false); desenharLigacoes();
      aviso("Seta criada. Clique nela para pôr um texto ou excluir.", 3500);
    }
  }, true);

  /* ================= Barra de edição ================= */
  var btnEditar = document.getElementById("editar");
  var barra = document.getElementById("barra-edicao");
  var btnLigar = document.getElementById("ligar");
  var avisoEl = document.getElementById("aviso-edicao");
  var tAviso;
  function aviso(txt, ms) {
    avisoEl.textContent = txt;
    clearTimeout(tAviso);
    if (ms) tAviso = setTimeout(function () { avisoEl.textContent = ""; }, ms);
  }

  btnEditar.onclick = function () {
    editando = !editando;
    document.body.classList.toggle("editando", editando);
    btnEditar.setAttribute("aria-pressed", String(editando));
    btnEditar.textContent = editando ? "✓ Concluir edição" : "✎ Editar";
    barra.hidden = !editando;
    if (!editando) setModoLigar(false);
    if (editando && sel.value === "raias") aviso("No modelo 5 a edição é pelos outros modelos; o fluxograma é atualizado automaticamente.", 5000);
    render();
  };
  document.getElementById("add-setor").onclick = novoSetor;
  btnLigar.onclick = function () { setModoLigar(!modoLigar); };
  document.getElementById("exportar").onclick = function () {
    var blob = new Blob([JSON.stringify(DATA, null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "organograma-mel-do-sol.json";
    a.click();
    URL.revokeObjectURL(a.href);
  };
  document.getElementById("importar").onchange = function (ev) {
    var f = ev.target.files[0];
    if (!f) return;
    f.text().then(function (t) {
      try {
        var d = JSON.parse(t);
        if (!d.filhos) throw new Error();
        DATA = normalizar(d); DATA.ligacoes = d.ligacoes || [];
        salvar(); render(); aviso("Organograma importado.", 3000);
      } catch (e) { alert("Arquivo inválido."); }
      ev.target.value = "";
    });
  };
  document.getElementById("restaurar").onclick = function () {
    if (!confirm("Voltar ao organograma original? Todas as edições serão perdidas.")) return;
    DATA = normalizar(window.ORG);
    salvar(); render();
  };
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && modoLigar) setModoLigar(false); });

  /* ================= Expandir / modelos / busca ================= */
  var btnExp = document.getElementById("expandir");
  var btnRec = document.getElementById("recolher");
  function modo(expandido) {
    DATA.filhos.forEach(function (s) { abertos[s.id] = expandido; });
    btnExp.setAttribute("aria-pressed", String(expandido));
    btnRec.setAttribute("aria-pressed", String(!expandido));
    render();
  }
  btnExp.onclick = function () { modo(true); };
  btnRec.onclick = function () { modo(false); };
  btnRec.setAttribute("aria-pressed", "true");
  btnExp.setAttribute("aria-pressed", "false");

  var sel = document.getElementById("modelo");
  try { var salvo = localStorage.getItem("organograma-modelo"); if (salvo) sel.value = salvo; } catch (e) {}
  function aplicarModelo() {
    tree.dataset.layout = sel.value;
    var eRaias = sel.value === "raias";
    tree.hidden = eRaias;
    raiasBox.hidden = !eRaias;
    try { localStorage.setItem("organograma-modelo", sel.value); } catch (e) {}
    render();
  }
  sel.onchange = aplicarModelo;

  var busca = document.getElementById("busca");
  function atualizarBusca() {
    var q = busca.value.trim().toLowerCase();
    tree.querySelectorAll(".node").forEach(function (n) {
      n.classList.toggle("match", !!q && (n.dataset.busca || "").indexOf(q) >= 0);
    });
  }
  busca.oninput = atualizarBusca;

  aplicarModelo();

  /* ================= Impressão: A4 paisagem em uma folha ================= */
  var PAGE_W = 1047, PAGE_H = 710;
  window.addEventListener("beforeprint", function () {
    area.style.setProperty("--print-zoom", "1");
    var z = Math.min(1, PAGE_W / area.scrollWidth, PAGE_H / (area.scrollHeight + 70)) * 0.95;
    area.style.setProperty("--print-zoom", z.toFixed(3));
  });
  window.addEventListener("afterprint", function () { area.style.removeProperty("--print-zoom"); });
  document.getElementById("imprimir").onclick = function () { window.print(); };
})();
