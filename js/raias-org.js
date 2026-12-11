/* Modelo 5: organograma no formato "Fluxograma horizontal" do Gestão Astic.
   Cada setor é uma raia; as etapas seguem para a direita e o fluxo passa
   do último passo de um setor para o primeiro do seguinte. */
(function () {
  // tons sem violeta, alternando para diferenciar as raias
  FXH_TONE_ORDER.splice(0, FXH_TONE_ORDER.length, "amber", "rose", "emerald", "teal", "blue", "slate");

  window.montarRaias = function (org) {
    var lanes = [], steps = [], connections = [];
    var setores = (org.filhos || []).filter(function (s) { return s.etapas && s.etapas.length; });
    var posEtapa = {};
    setores.forEach(function (s, si) {
      var key = "s" + si;
      lanes.push({ key: key, label: (s.icone ? s.icone + " " : "") + s.setor + (s.responsavel ? " — " + s.responsavel : "") });
      (s.etapas || []).forEach(function (e, ei) {
        if (typeof e !== "string") posEtapa[e.id] = { num: ei + 1, lane: key };
        steps.push({
          num: ei + 1,
          titulo: typeof e === "string" ? e : e.texto,
          lane: key,
          who: ei === 0 ? s.responsavel : "",
          entry: si === 0 && ei === 0,
          exit: si === setores.length - 1 && ei === s.etapas.length - 1,
        });
        if (ei > 0) connections.push({ from: ei, to: ei + 1, fromLane: key, toLane: key });
      });
      if (si > 0) {
        var ant = setores[si - 1];
        connections.push({ from: ant.etapas.length, to: 1, fromLane: "s" + (si - 1), toLane: key });
      }
    });
    // setas extras criadas no modo edição (entre etapas)
    (org.ligacoes || []).forEach(function (l) {
      var a = posEtapa[l.de], b = posEtapa[l.para];
      if (a && b) connections.push({ from: a.num, to: b.num, fromLane: a.lane, toLane: b.lane });
    });
    return renderFxHorizontal({
      titulo: "Fluxo do " + org.setor.replace(/^Gerência do /, "") + " — " + (org.responsavel || ""),
      subtitulo: "Do recebimento à expedição: cada raia é um setor e seu responsável.",
      independentLanes: true,
      lanes: lanes,
      steps: steps,
      connections: connections,
      legenda: "Principais controles: BPF · Controle de Qualidade · Rastreabilidade por lote · Conformidade com a legislação",
    });
  };
})();
