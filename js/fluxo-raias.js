/* Motor do Fluxograma Horizontal (raias BPMN) — portado do Gestão Astic (victor1308code/gestaoastic, public/js/fluxogramas.js) */
// ══════════════════════════════════════════
// FLUXOGRAMA HORIZONTAL — motor moderno (raias BPMN + inteligência de fluxo)
// ══════════════════════════════════════════
const FXH_TONE_META = {
  rose: {
    tone: 'rose',
    accent: '#E11D48',
    laneBg: '#FFE4E8',
    laneBorder: '#FB7185',
    laneText: '#881337',
    bandBg: '#FFF1F2',
    bandBorder: '#FDA4AF',
    cardBorder: '#FB7185',
    badgeBg: '#FFE4E6',
    badgeText: '#9F1239'
  },
  pink: {
    tone: 'pink',
    accent: '#DB2777',
    laneBg: '#FCE7F3',
    laneBorder: '#F472B6',
    laneText: '#831843',
    bandBg: '#FDF2F8',
    bandBorder: '#F9A8D4',
    cardBorder: '#F472B6',
    badgeBg: '#FCE7F3',
    badgeText: '#9D174D'
  },
  amber: {
    tone: 'amber',
    accent: '#D97706',
    laneBg: '#FEF3C7',
    laneBorder: '#F59E0B',
    laneText: '#78350F',
    bandBg: '#FFFBEB',
    bandBorder: '#FCD34D',
    cardBorder: '#F59E0B',
    badgeBg: '#FEF3C7',
    badgeText: '#92400E'
  },
  emerald: {
    tone: 'emerald',
    accent: '#059669',
    laneBg: '#D1FAE5',
    laneBorder: '#10B981',
    laneText: '#064E3B',
    bandBg: '#ECFDF5',
    bandBorder: '#6EE7B7',
    cardBorder: '#10B981',
    badgeBg: '#D1FAE5',
    badgeText: '#065F46'
  },
  blue: {
    tone: 'blue',
    accent: '#2563EB',
    laneBg: '#DBEAFE',
    laneBorder: '#3B82F6',
    laneText: '#1E3A8A',
    bandBg: '#EFF6FF',
    bandBorder: '#93C5FD',
    cardBorder: '#3B82F6',
    badgeBg: '#DBEAFE',
    badgeText: '#1E40AF'
  },
  violet: {
    tone: 'violet',
    accent: '#7C3AED',
    laneBg: '#EDE9FE',
    laneBorder: '#8B5CF6',
    laneText: '#4C1D95',
    bandBg: '#F5F3FF',
    bandBorder: '#C4B5FD',
    cardBorder: '#8B5CF6',
    badgeBg: '#EDE9FE',
    badgeText: '#5B21B6'
  },
  teal: {
    tone: 'teal',
    accent: '#0891B2',
    laneBg: '#CFFAFE',
    laneBorder: '#06B6D4',
    laneText: '#155E75',
    bandBg: '#ECFEFF',
    bandBorder: '#67E8F9',
    cardBorder: '#06B6D4',
    badgeBg: '#CFFAFE',
    badgeText: '#155E75'
  },
  slate: {
    tone: 'slate',
    accent: '#475569',
    laneBg: '#E2E8F0',
    laneBorder: '#64748B',
    laneText: '#1E293B',
    bandBg: '#F8FAFC',
    bandBorder: '#CBD5E1',
    cardBorder: '#64748B',
    badgeBg: '#E2E8F0',
    badgeText: '#334155'
  }
};

const FXH_TONE_ORDER = ['rose', 'amber', 'emerald', 'blue', 'violet', 'teal'];

const FXH_PALETTE = FXH_TONE_ORDER.map(t => ({
  bg: FXH_TONE_META[t].laneBg,
  border: FXH_TONE_META[t].accent,
  text: FXH_TONE_META[t].laneText,
  tone: t
}));

function _fxhEsc(s) {
  return s == null ? '' : String(s);
}

function _fxhXmlEsc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function _fxhNormStr(s) {
  return String(s || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function _fxhDetectTone(theme, fallbackIdx) {
  if (theme && theme.tone && FXH_TONE_META[theme.tone]) return theme.tone;
  const b = String((theme && (theme.border || theme.bg || theme.header)) || '').toUpperCase();
  if (/DB2777|EC4899|BE185D|FDF2F8/.test(b)) return 'pink';
  if (/0A5E73|0891B2|06B6D4|0E7490|0D9488|CCEFF6|CFFAFE/.test(b)) return 'teal';
  if (/7C3AED|6D28D9|8B5CF6|A855F7|712280|EDE9FE/.test(b)) return 'violet';
  if (/DC2626|B91C1C|E11D48|9F1239|FEE2E2|FEF2F2/.test(b)) return 'rose';
  if (/D97706|B45309|F59E0B|FEF3C7/.test(b)) return 'amber';
  if (/16A34A|15803D|059669|DCFCE7|F0FDF4/.test(b)) return 'emerald';
  if (/2563EB|1D4ED8|EFF6FF|DBEAFE/.test(b)) return 'blue';
  if (/374151|475569|64748B|E5E7EB|E2E8F0/.test(b)) return 'slate';
  return FXH_TONE_ORDER[fallbackIdx % FXH_TONE_ORDER.length] || 'blue';
}

// Estima largura visual real do texto para evitar cortes na borda do SVG
function _fxhEstimatePx(str, fontSize = 11, isBold = false) {
  if (!str) return 0;
  let units = 0;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (ch === ' ') units += 0.31;
    else if ('ijlftIíìî!|.,:;·•\'"`()[]'.includes(ch)) units += 0.36;
    else if ('MWGOCQDÓÔÕÁÀÃÉÊÍÚmw@#%&→←✓✗'.includes(ch)) units += 0.80;
    else if (/[A-ZÁÀÂÃÉÊÍÓÔÕÚÇ0-9]/.test(ch)) units += 0.68;
    else units += 0.56;
  }
  return units * fontSize * (isBold ? 1.08 : 1.0);
}

// Quebra texto respeitando largura máxima em pixels (com quebra segura em / ou -)
function _fxhWrapTextPx(text, maxPx = 200, fontSize = 11, isBold = false) {
  if (!text) return [];
  const rawWords = String(text).replace(/\s+/g, ' ').trim().split(' ');
  const tokens = [];
  rawWords.forEach(w => {
    if (_fxhEstimatePx(w, fontSize, isBold) <= maxPx) {
      tokens.push(w);
    } else if (w.includes('/')) {
      const parts = w.split('/').filter(Boolean);
      parts.forEach((p, idx) => {
        tokens.push(idx < parts.length - 1 ? p + '/' : p);
      });
    } else if (w.includes('-') && w.length > 12) {
      const parts = w.split('-').filter(Boolean);
      parts.forEach((p, idx) => {
        tokens.push(idx < parts.length - 1 ? p + '-' : p);
      });
    } else {
      tokens.push(w);
    }
  });

  // Garante que nenhum token isolado ultrapasse maxPx
  const safeTokens = [];
  tokens.forEach(tok => {
    if (_fxhEstimatePx(tok, fontSize, isBold) <= maxPx) {
      safeTokens.push(tok);
      return;
    }
    let chunk = '';
    for (const ch of tok) {
      if (_fxhEstimatePx(chunk + ch, fontSize, isBold) > maxPx && chunk.length > 0) {
        safeTokens.push(chunk);
        chunk = ch;
      } else {
        chunk += ch;
      }
    }
    if (chunk) safeTokens.push(chunk);
  });

  const lines = [];
  let current = '';
  safeTokens.forEach(t => {
    const joiner = current.endsWith('/') || current.endsWith('-') ? '' : ' ';
    const candidate = current ? current + joiner + t : t;
    if (!current || _fxhEstimatePx(candidate, fontSize, isBold) <= maxPx) {
      current = candidate;
    } else {
      lines.push(current);
      current = t;
    }
  });
  if (current) lines.push(current);
  return lines;
}

function _fxhWrapText(text, maxChars = 24) {
  if (!text) return [];
  return _fxhWrapTextPx(text, maxChars * 6.5, 11, false);
}

// Converte lista de pontos ortogonais em caminho SVG com curvas suaves nos cantos
function _fxhRoundedOrthPath(pts, radius = 8) {
  if (!pts || pts.length < 2) return '';
  if (pts.length === 2) {
    return `M ${pts[0].x} ${pts[0].y} L ${pts[1].x} ${pts[1].y}`;
  }
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const p0 = pts[i - 1];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const v1x = p1.x - p0.x;
    const v1y = p1.y - p0.y;
    const v2x = p2.x - p1.x;
    const v2y = p2.y - p1.y;
    const len1 = Math.hypot(v1x, v1y);
    const len2 = Math.hypot(v2x, v2y);
    if (len1 < 2 || len2 < 2) {
      d += ` L ${p1.x} ${p1.y}`;
      continue;
    }
    const r = Math.min(radius, len1 * 0.45, len2 * 0.45);
    const beforeX = p1.x - (v1x / len1) * r;
    const beforeY = p1.y - (v1y / len1) * r;
    const afterX = p1.x + (v2x / len2) * r;
    const afterY = p1.y + (v2y / len2) * r;
    d += ` L ${beforeX.toFixed(1)} ${beforeY.toFixed(1)} Q ${p1.x} ${p1.y} ${afterX.toFixed(1)} ${afterY.toFixed(1)}`;
  }
  const last = pts[pts.length - 1];
  d += ` L ${last.x} ${last.y}`;
  return d;
}

// cfg = { titulo, subtitulo?, lanes:[{key,label}], steps:[{num,titulo,lane,bullets,who?,decisions?,entry?,exit?}], legenda?, independentLanes? }
function renderFxHorizontal(cfg) {
  return renderFxBPMNSVG(cfg);
}

function renderFxBPMNSVG(cfg) {
  const uid = 'fxh_' + Math.random().toString(36).slice(2, 9);
  const laneTheme = {};
  const laneLabelMap = {};
  cfg.lanes.forEach((l, i) => {
    const tone = _fxhDetectTone(l.theme, i);
    const meta = FXH_TONE_META[tone] || FXH_TONE_META.blue;
    laneTheme[l.key] = meta;
    laneLabelMap[l.key] = String(l.label || l.key).replace(/\n+/g, ' ');
  });

  const laneRows = [];
  const laneRowMap = {};
  const stepRowIdx = [];
  const stepCol = [];
  cfg.steps.forEach((s, i) => {
    let col;
    const existingRowIdx = laneRowMap[s.lane];

    if (s.col != null) {
      col = s.col;
      if (existingRowIdx !== undefined) {
        laneRows[existingRowIdx].steps.push(i);
        stepRowIdx.push(existingRowIdx);
      } else {
        const newIdx = laneRows.length;
        laneRowMap[s.lane] = newIdx;
        laneRows.push({ lane: s.lane, steps: [i] });
        stepRowIdx.push(newIdx);
      }
    } else if (existingRowIdx !== undefined) {
      const row = laneRows[existingRowIdx];
      const lastColInRow = row.steps.length > 0 ? stepCol[row.steps[row.steps.length - 1]] : 0;
      const prevCol = i > 0 ? stepCol[i - 1] : 0;
      col = Math.max(lastColInRow, prevCol) + 1;
      row.steps.push(i);
      stepRowIdx.push(existingRowIdx);
    } else {
      col = (i === 0 || cfg.independentLanes) ? 1 : stepCol[i - 1];
      const newIdx = laneRows.length;
      laneRowMap[s.lane] = newIdx;
      laneRows.push({ lane: s.lane, steps: [i] });
      stepRowIdx.push(newIdx);
    }
    stepCol.push(col);
  });

  const totalCols = Math.max(...stepCol, 1);
  const numRows = Math.max(laneRows.length, 1);

  const labelWidth = 176;
  const colWidth = totalCols >= 10 ? 268 : 284;
  const colGap = totalCols >= 10 ? 30 : 36;
  const rowGap = numRows >= 5 ? 16 : 18;

  const innerPadX = 14;
  const maxBodyPx = colWidth - innerPadX * 2;
  const maxBulletPx = maxBodyPx - 14;
  const maxWhoPx = maxBodyPx - 18;
  const maxDecPx = maxBodyPx - 24;

  function _badgeWidthFor(numVal) {
    return Math.max(26, Math.ceil(_fxhEstimatePx(_fxhEsc(numVal), 11, true)) + 12);
  }

  function _calcStepH(s) {
    const bw = _badgeWidthFor(s.num);
    const titleOffsetX = innerPadX + bw + 10;
    const maxTitlePx = colWidth - titleOffsetX - innerPadX;
    const tLines = _fxhWrapTextPx(_fxhEsc(s.titulo), maxTitlePx, 12.5, true);
    let h = Math.max(46, 18 + (tLines.length * 16) + 6);

    if (s.entry || s.exit) {
      h += 24;
    }
    if (s.bullets && s.bullets.length) {
      s.bullets.forEach(b => {
        const bLines = _fxhWrapTextPx(_fxhEsc(b), maxBulletPx, 11, false);
        h += bLines.length * 15 + 2;
      });
      h += 4;
    }
    if (s.who) {
      const wLines = _fxhWrapTextPx(_fxhEsc(s.who), maxWhoPx, 10.5, true);
      h += (wLines.length * 14 + 10) + 6;
    }
    if (s.decisions && s.decisions.length) {
      s.decisions.forEach(d => {
        const dLines = _fxhWrapTextPx(_fxhEsc(d.text), maxDecPx, 10.5, true);
        h += (dLines.length * 14 + 10) + 5;
      });
    }
    h += 12;
    return h;
  }

  // Altura mínima e cálculo dinâmico considerando raias, etiquetas laterais e badge de contagem
  const minRowH = 122;
  const rowHeights = laneRows.map(row => {
    const label = (cfg.lanes.find(l => l.key === row.lane) || {}).label || row.lane;
    const rawParts = String(label).split('\n');
    const lblLines = [];
    rawParts.forEach(p => lblLines.push(..._fxhWrapTextPx(p, labelWidth - 28, 12, true)));
    return Math.max(minRowH, lblLines.length * 16 + 52);
  });

  cfg.steps.forEach((s, i) => {
    const ri = stepRowIdx[i];
    const needed = _calcStepH(s) + 28;
    rowHeights[ri] = Math.max(rowHeights[ri], needed);
  });

  const paddingLeft = 20;
  const rawTitle = _fxhEsc(cfg.titulo);
  const subtitleText = _fxhEsc(cfg.subtitulo);
  const marginTop = subtitleText ? 76 : 56;
  const rowY = [];
  let cumY = marginTop;
  rowHeights.forEach(h => { rowY.push(cumY); cumY += h + rowGap; });

  const svgWidth = paddingLeft + labelWidth + 16 + totalCols * (colWidth + colGap) + 24;
  const legMaxPx = Math.max(400, svgWidth - paddingLeft * 2 - 28);
  const legLines = cfg.legenda ? _fxhWrapTextPx(_fxhEsc(cfg.legenda), legMaxPx, 11, false) : [];
  const legBlockH = legLines.length ? (legLines.length * 16 + 22) : 0;
  const svgHeight = cumY + (legBlockH ? legBlockH + 14 : 18);

  // Conta decisões para telemetria e chip de filtro inteligente
  const decisionStepCount = cfg.steps.filter(s => s.decisions && s.decisions.length > 0).length;

  let svg = `<div class="fxh-diagram-shell" data-uid="${uid}">`;
  svg += `<div class="fxh-canvas-bar">`;
  svg += `<div class="fxh-intel-filters">`;
  svg += `<button type="button" class="fxh-lane-pill active" data-lane-filter="all" title="Mostrar todas as raias">Todas (${cfg.steps.length})</button>`;
  laneRows.forEach(row => {
    const meta = laneTheme[row.lane] || FXH_TONE_META.blue;
    const shortLbl = laneLabelMap[row.lane] || row.lane;
    svg += `<button type="button" class="fxh-lane-pill" data-lane-filter="${_fxhXmlEsc(row.lane)}" data-tone="${meta.tone}" title="Filtrar e rastrear interações de ${_fxhXmlEsc(shortLbl)}"><span class="fxh-lane-pill-dot" style="background:${meta.accent}"></span>${_fxhXmlEsc(String(shortLbl).split(' — ')[0])} <span class="fxh-lane-pill-cnt">${row.steps.length}</span></button>`;
  });
  if (decisionStepCount > 0) {
    svg += `<button type="button" class="fxh-dec-filter" data-dec-filter="1" title="Destacar pontos de decisão e ramificações"><span class="fxh-dec-filter-dot"></span>Decisões (${decisionStepCount})</button>`;
  }
  svg += `<span class="fxh-match-badge" style="display:none"></span>`;
  svg += `</div>`;

  svg += `<div class="fxh-right-controls">`;
  svg += `<div class="fxh-walk-group" title="Percorrer etapas passo a passo pelo fluxo">
    <button type="button" class="fxh-walk-btn" data-walk="prev" title="Etapa anterior">◀</button>
    <span class="fxh-walk-label">Percorrer</span>
    <button type="button" class="fxh-walk-btn" data-walk="next" title="Próxima etapa">▶</button>
  </div>`;
  svg += `<div class="fxh-zoom-controls">
    <button type="button" class="fxh-zoom-btn" onclick="fxhZoom(this, -0.15)" title="Diminuir zoom">−</button>
    <button type="button" class="fxh-zoom-btn fxh-zoom-val-btn" onclick="fxhResetZoom(this)" title="Voltar para 100%"><span class="fxh-zoom-val">100%</span></button>
    <button type="button" class="fxh-zoom-btn" onclick="fxhZoom(this, 0.15)" title="Aumentar zoom">+</button>
    <button type="button" class="fxh-zoom-btn fxh-zoom-fit" onclick="fxhFitToWidth(this)" title="Ajustar diagrama inteiro à largura da tela">Ajustar à largura</button>
  </div>`;
  svg += `</div></div>`;
  // Inspetor contextual posicionado logo abaixo da barra de controles para visibilidade imediata
  svg += `<div class="fxh-inspector" hidden></div>`;

  svg += `<div class="fxh-wrap" title="Arraste para mover, clique em qualquer etapa para rastrear dependências ou em uma raia para filtrar"><div class="fxh-inner">`;
  svg += `<svg xmlns="http://www.w3.org/2000/svg" class="fxh-svg" data-base-w="${svgWidth}" data-base-h="${svgHeight}" viewBox="0 0 ${svgWidth} ${svgHeight}" style="width:${svgWidth}px; min-width:${svgWidth}px; height:auto; display:block; font-family:'Plus Jakarta Sans', 'Inter', Arial, sans-serif;">`;

  svg += `<defs>
    <pattern id="${uid}-grid" width="20" height="20" patternUnits="userSpaceOnUse">
      <circle class="fxh-svg-grid-dot" cx="10" cy="10" r="1" fill="#CBD5E1" fill-opacity="0.58" />
    </pattern>
    <marker id="${uid}-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path class="fxh-svg-marker" d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#64748B" />
    </marker>
    <marker id="${uid}-arrow-active" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fxh-svg-marker-active" d="M 0 1.2 L 9.5 5 L 0 8.8 z" fill="#2563EB" />
    </marker>
    <filter id="${uid}-shadow" x="-4%" y="-4%" width="108%" height="112%">
      <feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#0f172a" flood-opacity="0.06" />
    </filter>
  </defs>`;

  // Fundo em camadas + grade sutil de engenharia
  svg += `<rect class="fxh-svg-bg" x="0" y="0" width="${svgWidth}" height="${svgHeight}" rx="14" fill="#F1F5F9" />`;
  svg += `<rect x="0" y="0" width="${svgWidth}" height="${svgHeight}" rx="14" fill="url(#${uid}-grid)" pointer-events="none" />`;

  // Cabeçalho do SVG com título, subtítulo e telemetria sem sobreposição
  svg += `<text class="fxh-svg-title" x="${paddingLeft}" y="30" font-size="16" font-weight="700" fill="#131A26">${_fxhXmlEsc(rawTitle)}</text>`;
  if (subtitleText) {
    svg += `<text class="fxh-svg-sub" x="${paddingLeft}" y="50" font-size="12" fill="#475569">${_fxhXmlEsc(subtitleText)}</text>`;
  }

  const metricLabel = `${laneRows.length} ${laneRows.length === 1 ? 'raia' : 'raias'} · ${cfg.steps.length} etapas${decisionStepCount ? ` · ${decisionStepCount} ${decisionStepCount === 1 ? 'decisão' : 'decisões'}` : ''}`;
  const metricPillW = Math.ceil(_fxhEstimatePx(metricLabel, 11, true)) + 24;
  const titleEstW = Math.ceil(_fxhEstimatePx(rawTitle, 16, true) * 1.08);
  const metricX = paddingLeft + titleEstW + 20;
  if (metricX + metricPillW <= svgWidth - paddingLeft) {
    svg += `<rect class="fxh-svg-meta-pill" x="${metricX}" y="13" width="${metricPillW}" height="24" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1" />`;
    svg += `<text class="fxh-svg-meta-text" x="${metricX + metricPillW / 2}" y="29" font-size="11" font-weight="600" text-anchor="middle" fill="#334155">${_fxhXmlEsc(metricLabel)}</text>`;
  }

  // Raias (Swimlanes) modernas e interativas
  laneRows.forEach((row, ri) => {
    const theme = laneTheme[row.lane] || FXH_TONE_META.blue;
    const tone = theme.tone;
    const label = (cfg.lanes.find(l => l.key === row.lane) || {}).label || row.lane;
    const ry = rowY[ri];
    const rh = rowHeights[ri];
    const bandX = paddingLeft + labelWidth + 12;
    const bandWidth = svgWidth - bandX - 20;

    svg += `<rect class="fxh-svg-band" data-lane="${_fxhXmlEsc(row.lane)}" data-tone="${tone}" x="${bandX}" y="${ry}" width="${bandWidth}" height="${rh}" rx="14" fill="${theme.bandBg}" fill-opacity="0.72" stroke="${theme.bandBorder}" stroke-opacity="0.75" stroke-width="1.2" />`;

    svg += `<g class="fxh-svg-lane-group" data-lane="${_fxhXmlEsc(row.lane)}" data-tone="${tone}" style="cursor:pointer;">`;
    svg += `<rect class="fxh-svg-lane-box" data-lane="${_fxhXmlEsc(row.lane)}" data-tone="${tone}" x="${paddingLeft}" y="${ry}" width="${labelWidth}" height="${rh}" rx="13" fill="${theme.laneBg}" stroke="${theme.laneBorder}" stroke-width="1.4" />`;
    // Indicador lateral esquerdo vertical discreto da raia (sem barra superior)
    svg += `<rect class="fxh-svg-lane-accent" data-tone="${tone}" x="${paddingLeft + 7}" y="${ry + 12}" width="4" height="${rh - 24}" rx="2" fill="${theme.accent}" />`;

    const rawParts = String(label).split('\n');
    const lines = [];
    rawParts.forEach(p => lines.push(..._fxhWrapTextPx(p, labelWidth - 28, 12, true)));

    const lineH = 16;
    const contentBlockH = lines.length * lineH + 22;
    const startY = ry + (rh - contentBlockH) / 2 + 12;
    const centerTextX = paddingLeft + 6 + (labelWidth - 6) / 2;
    lines.forEach((line, li) => {
      svg += `<text class="fxh-svg-lane-text" data-tone="${tone}" x="${centerTextX}" y="${startY + li * lineH}" fill="${theme.laneText}" font-size="12" font-weight="700" text-anchor="middle">${_fxhXmlEsc(line)}</text>`;
    });

    const cntTxt = `${row.steps.length} ${row.steps.length === 1 ? 'etapa' : 'etapas'}`;
    const cntW = Math.ceil(_fxhEstimatePx(cntTxt, 10, true)) + 16;
    const cntY = startY + lines.length * lineH - 2;
    svg += `<rect class="fxh-svg-lane-cnt-bg" data-tone="${tone}" x="${centerTextX - cntW / 2}" y="${cntY}" width="${cntW}" height="18" rx="9" fill="#FFFFFF" fill-opacity="0.72" stroke="${theme.laneBorder}" stroke-opacity="0.6" stroke-width="1" />`;
    svg += `<text class="fxh-svg-lane-text" data-tone="${tone}" x="${centerTextX}" y="${cntY + 12.5}" fill="${theme.laneText}" font-size="10" font-weight="700" text-anchor="middle">${_fxhXmlEsc(cntTxt)}</text>`;
    svg += `</g>`;
  });

  // Pré-calcula coordenadas dos cards
  const stepCoords = cfg.steps.map((s, i) => {
    const ri = stepRowIdx[i];
    const ci = stepCol[i];
    const rh = rowHeights[ri];
    const cx = paddingLeft + labelWidth + 24 + (ci - 1) * (colWidth + colGap);
    const cy = rowY[ri] + 14;
    const cw = colWidth;
    const ch = rh - 28;
    return { x: cx, y: cy, w: cw, h: ch, ri, ci };
  });

  // Resolve conexões entre etapas
  const connectionsToRender = [];
  if (Array.isArray(cfg.connections) && cfg.connections.length > 0) {
    cfg.connections.forEach(c => {
      const pIdx = cfg.steps.findIndex(st => st.num === c.from && (c.fromLane ? st.lane === c.fromLane : true));
      const cIdx = cfg.steps.findIndex(st => st.num === c.to && (c.toLane ? st.lane === c.toLane : true));
      if (pIdx !== -1 && cIdx !== -1) {
        connectionsToRender.push({ fromIdx: pIdx, toIdx: cIdx, prev: stepCoords[pIdx], curr: stepCoords[cIdx] });
      }
    });
  } else {
    cfg.steps.forEach((s, i) => {
      if (i === 0) return;
      if (cfg.independentLanes && stepRowIdx[i] !== stepRowIdx[i - 1]) return;
      connectionsToRender.push({ fromIdx: i - 1, toIdx: i, prev: stepCoords[i - 1], curr: stepCoords[i] });
    });
  }

  // Roteamento inteligente de conectores com desvio de colisões e separação de portas
  const topInCount = new Map();
  const botInCount = new Map();
  connectionsToRender.forEach(({ prev, curr, fromIdx, toIdx }) => {
    const hasSameRowBlockerRight = stepCoords.some((sc, idx) =>
      idx !== fromIdx && idx !== toIdx && sc.ri === prev.ri && sc.ci > prev.ci && sc.ci <= curr.ci
    );
    if (curr.ri > prev.ri && curr.ci <= prev.ci) {
      topInCount.set(toIdx, (topInCount.get(toIdx) || 0) + 1);
    } else if (curr.ri < prev.ri && (curr.ci <= prev.ci || hasSameRowBlockerRight)) {
      botInCount.set(toIdx, (botInCount.get(toIdx) || 0) + 1);
    }
  });

  connectionsToRender.forEach(({ fromIdx, toIdx, prev, curr }) => {
    let pts;
    const hasHorizontalBlocker = (ri, minCi, maxCi) => stepCoords.some((sc, idx) =>
      idx !== fromIdx && idx !== toIdx && sc.ri === ri && sc.ci > minCi && sc.ci < maxCi
    );

    if (prev.ri === curr.ri) {
      const minCi = Math.min(prev.ci, curr.ci);
      const maxCi = Math.max(prev.ci, curr.ci);
      const hasIntermediate = hasHorizontalBlocker(prev.ri, minCi, maxCi);
      if (curr.ci > prev.ci && !hasIntermediate) {
        pts = [
          { x: prev.x + prev.w, y: prev.y + prev.h / 2 },
          { x: curr.x - 4, y: curr.y + curr.h / 2 }
        ];
      } else {
        const dropY = Math.max(prev.y + prev.h, curr.y + curr.h) + 9;
        pts = [
          { x: prev.x + prev.w / 2, y: prev.y + prev.h },
          { x: prev.x + prev.w / 2, y: dropY },
          { x: curr.x + curr.w / 2, y: dropY },
          { x: curr.x + curr.w / 2, y: curr.y + curr.h + 4 }
        ];
      }
    } else if (curr.ri > prev.ri) {
      const clearRight = curr.ci > prev.ci && !stepCoords.some((sc, idx) =>
        idx !== fromIdx && idx !== toIdx && sc.ri === prev.ri && sc.ci > prev.ci && sc.ci <= curr.ci
      );
      if (clearRight) {
        const startX = prev.x + prev.w;
        const startY = prev.y + prev.h / 2;
        const endX = curr.x + curr.w / 2;
        const endY = curr.y - 4;
        pts = [
          { x: startX, y: startY },
          { x: endX, y: startY },
          { x: endX, y: endY }
        ];
      } else {
        const startX = prev.x + prev.w / 2 + ((botInCount.get(fromIdx) || 0) > 0 ? 14 : 0);
        const startY = prev.y + prev.h;
        const endX = curr.x + curr.w / 2;
        const endY = curr.y - 4;
        if (curr.ci === prev.ci && Math.abs(startX - endX) < 1) {
          pts = [{ x: startX, y: startY }, { x: endX, y: endY }];
        } else {
          const midY = startY + (endY - startY) / 2;
          pts = [
            { x: startX, y: startY },
            { x: startX, y: midY },
            { x: endX, y: midY },
            { x: endX, y: endY }
          ];
        }
      }
    } else {
      const clearRight = curr.ci > prev.ci && !stepCoords.some((sc, idx) =>
        idx !== fromIdx && idx !== toIdx && sc.ri === prev.ri && sc.ci > prev.ci && sc.ci <= curr.ci
      );
      if (clearRight) {
        const startX = prev.x + prev.w;
        const startY = prev.y + prev.h / 2;
        const endX = curr.x + curr.w / 2;
        const endY = curr.y + curr.h + 4;
        pts = [
          { x: startX, y: startY },
          { x: endX, y: startY },
          { x: endX, y: endY }
        ];
      } else {
        const startX = prev.x + prev.w / 2 + ((topInCount.get(fromIdx) || 0) > 0 ? 14 : 0);
        const startY = prev.y;
        const endX = curr.x + curr.w / 2;
        const endY = curr.y + curr.h + 4;
        if (curr.ci === prev.ci && Math.abs(startX - endX) < 1) {
          pts = [{ x: startX, y: startY }, { x: endX, y: endY }];
        } else {
          const midY = startY - (startY - endY) / 2;
          pts = [
            { x: startX, y: startY },
            { x: startX, y: midY },
            { x: endX, y: midY },
            { x: endX, y: endY }
          ];
        }
      }
    }

    const d = _fxhRoundedOrthPath(pts, 8);
    const pStart = pts[0];
    svg += `<g class="fxh-svg-conn-group" data-from="${fromIdx}" data-to="${toIdx}">`;
    svg += `<circle class="fxh-svg-conn-dot" data-from="${fromIdx}" data-to="${toIdx}" cx="${pStart.x}" cy="${pStart.y}" r="3" fill="#64748B" />`;
    svg += `<path class="fxh-svg-conn" data-from="${fromIdx}" data-to="${toIdx}" data-arrow="${uid}-arrow" data-arrow-active="${uid}-arrow-active" d="${d}" stroke="#64748B" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#${uid}-arrow)" />`;
    svg += `</g>`;
  });

  // Renderiza Cards das Etapas com o novo modelo em camadas e badges semânticos
  cfg.steps.forEach((s, i) => {
    const theme = laneTheme[s.lane] || FXH_TONE_META.blue;
    const tone = theme.tone;
    const coord = stepCoords[i];
    const cx = coord.x;
    const cy = coord.y;
    const cw = coord.w;
    const ch = coord.h;

    const bw = _badgeWidthFor(s.num);
    const titleOffsetX = innerPadX + bw + 10;
    const maxTitlePx = colWidth - titleOffsetX - innerPadX;
    const tLines = _fxhWrapTextPx(_fxhEsc(s.titulo), maxTitlePx, 12.5, true);

    const hasDecision = Boolean(s.decisions && s.decisions.length);
    const searchBlob = _fxhNormStr([
      s.num,
      s.titulo,
      laneLabelMap[s.lane] || s.lane,
      s.who || '',
      ...(s.bullets || []),
      ...((s.decisions || []).map(d => d.text))
    ].join(' '));

    svg += `<g class="fxh-svg-step" data-step-idx="${i}" data-lane="${_fxhXmlEsc(s.lane)}" data-tone="${tone}" data-decision="${hasDecision ? 1 : 0}" data-search="${_fxhXmlEsc(searchBlob)}" filter="url(#${uid}-shadow)" tabindex="0" role="button" aria-label="Etapa ${_fxhXmlEsc(s.num)}: ${_fxhXmlEsc(s.titulo)}">`;
    svg += `<rect class="fxh-svg-card" data-tone="${tone}" x="${cx}" y="${cy}" width="${cw}" height="${ch}" rx="12" fill="#FFFFFF" stroke="${theme.cardBorder}" stroke-width="1.4" />`;

    // Squircle badge com número da etapa na cor da raia
    svg += `<rect class="fxh-svg-num-bg" data-tone="${tone}" x="${cx + innerPadX}" y="${cy + 12}" width="${bw}" height="24" rx="7" fill="${theme.accent}" />`;
    svg += `<text x="${cx + innerPadX + bw / 2}" y="${cy + 28}" fill="#FFFFFF" font-size="11" font-weight="700" text-anchor="middle">${_fxhXmlEsc(s.num)}</text>`;

    // Título da etapa
    tLines.forEach((tLine, tIdx) => {
      svg += `<text class="fxh-svg-card-title" x="${cx + titleOffsetX}" y="${cy + 23 + (tIdx * 16)}" fill="#131A26" font-size="12.5" font-weight="700">${_fxhXmlEsc(tLine)}</text>`;
    });

    let textY = cy + Math.max(46, 18 + (tLines.length * 16) + 6);

    // Pílulas de Entrada / Saída no padrão modular
    if (s.entry || s.exit) {
      let pillX = cx + innerPadX;
      if (s.entry) {
        const lbl = '● PONTO DE ENTRADA';
        const pw = Math.ceil(_fxhEstimatePx(lbl, 9.5, true)) + 16;
        svg += `<rect class="fxh-svg-entry-pill" x="${pillX}" y="${textY - 11}" width="${pw}" height="19" rx="6" fill="#D1FAE5" stroke="#A7F3D0" stroke-width="1" />`;
        svg += `<text class="fxh-svg-entry" x="${pillX + pw / 2}" y="${textY + 2}" fill="#065F46" font-size="9.5" font-weight="700" text-anchor="middle">${lbl}</text>`;
        pillX += pw + 6;
      }
      if (s.exit) {
        const lbl = '● PONTO DE SAÍDA';
        const pw = Math.ceil(_fxhEstimatePx(lbl, 9.5, true)) + 16;
        svg += `<rect class="fxh-svg-exit-pill" x="${pillX}" y="${textY - 11}" width="${pw}" height="19" rx="6" fill="#FFE4E6" stroke="#FECDD3" stroke-width="1" />`;
        svg += `<text class="fxh-svg-exit" x="${pillX + pw / 2}" y="${textY + 2}" fill="#9F1239" font-size="9.5" font-weight="700" text-anchor="middle">${lbl}</text>`;
      }
      textY += 24;
    }

    // Bullets com marcador circular colorido da raia
    if (s.bullets && s.bullets.length) {
      s.bullets.forEach(bullet => {
        const bLines = _fxhWrapTextPx(_fxhEsc(bullet), maxBulletPx, 11, false);
        bLines.forEach((bLine, bIdx) => {
          if (bIdx === 0) {
            svg += `<circle class="fxh-svg-bullet-dot" data-tone="${tone}" cx="${cx + innerPadX + 4}" cy="${textY - 3.5}" r="2.2" fill="${theme.accent}" />`;
          }
          svg += `<text class="fxh-svg-card-text" x="${cx + innerPadX + 12}" y="${textY}" fill="#3F4B5F" font-size="11">${_fxhXmlEsc(bLine)}</text>`;
          textY += 15;
        });
        textY += 2;
      });
      textY += 4;
    }

    // Executor (Who) em pílula de bandeja alinhada ao modelo Etapas
    if (s.who) {
      const wLines = _fxhWrapTextPx(_fxhEsc(s.who), maxWhoPx, 10.5, true);
      const boxH = wLines.length * 14 + 10;
      svg += `<rect class="fxh-svg-who-pill" x="${cx + innerPadX}" y="${textY - 10}" width="${cw - innerPadX * 2}" height="${boxH}" rx="7" fill="#EEF2F8" stroke="#C9D2E0" stroke-width="1" />`;
      wLines.forEach((wLine, wIdx) => {
        svg += `<text class="fxh-svg-card-who" x="${cx + innerPadX + 9}" y="${textY + 3 + wIdx * 14}" fill="#334155" font-size="10.5" font-weight="700">${_fxhXmlEsc(wLine)}</text>`;
      });
      textY += boxH + 6;
    }

    // Decisões em pílulas semânticas (ok / retorno) espelhando .fx-dec-ok / .fx-dec-no
    if (s.decisions && s.decisions.length) {
      s.decisions.forEach(d => {
        const boxCls = d.ok ? 'fxh-svg-dec-pill-ok' : 'fxh-svg-dec-pill-no';
        const txtCls = d.ok ? 'fxh-svg-dec-ok' : 'fxh-svg-dec-no';
        const boxFill = d.ok ? '#D3EFE2' : '#FEE2E2';
        const boxStroke = d.ok ? '#A7DFC6' : '#FCA5A5';
        const decColor = d.ok ? '#0B6B45' : '#991B1B';
        const dLines = _fxhWrapTextPx(_fxhEsc(d.text), maxDecPx, 10.5, true);
        const boxH = dLines.length * 14 + 10;
        svg += `<rect class="${boxCls}" x="${cx + innerPadX}" y="${textY - 10}" width="${cw - innerPadX * 2}" height="${boxH}" rx="7" fill="${boxFill}" stroke="${boxStroke}" stroke-width="1" />`;
        dLines.forEach((dLine, dIdx) => {
          const prefix = dIdx === 0 ? (d.ok ? '✓ ' : '✗ ') : '  ';
          svg += `<text class="${txtCls}" x="${cx + innerPadX + 8}" y="${textY + 3 + dIdx * 14}" fill="${decColor}" font-size="10.5" font-weight="700">${prefix}${_fxhXmlEsc(dLine)}</text>`;
        });
        textY += boxH + 5;
      });
    }

    svg += `</g>`;
  });

  // Legenda em faixa de rodapé discreta
  if (legLines.length) {
    const legY = svgHeight - legBlockH - 4;
    svg += `<rect class="fxh-svg-legend-box" x="${paddingLeft}" y="${legY}" width="${svgWidth - paddingLeft * 2}" height="${legBlockH}" rx="8" fill="#FFFFFF" fill-opacity="0.78" stroke="#CBD5E1" stroke-width="1" />`;
    legLines.forEach((lLine, lIdx) => {
      svg += `<text class="fxh-svg-sub" x="${paddingLeft + 12}" y="${legY + 18 + lIdx * 16}" fill="#475569" font-size="11">${_fxhXmlEsc(lLine)}</text>`;
    });
  }

  svg += `</svg></div></div>`;

  // Metadados estruturados do grafo para rastreamento e walkthrough interativo (safe against '</script>')
  const graphMeta = {
    steps: cfg.steps.map((s, idx) => {
      const tm = laneTheme[s.lane] || FXH_TONE_META.blue;
      return {
        idx,
        num: _fxhEsc(s.num),
        titulo: _fxhEsc(s.titulo),
        lane: _fxhEsc(s.lane),
        laneLabel: laneLabelMap[s.lane] || _fxhEsc(s.lane),
        tone: tm.tone,
        accent: tm.accent,
        who: _fxhEsc(s.who || ''),
        bullets: (s.bullets || []).map(_fxhEsc),
        decisions: (s.decisions || []).map(d => ({ ok: Boolean(d.ok), text: _fxhEsc(d.text) })),
        entry: Boolean(s.entry),
        exit: Boolean(s.exit),
        cx: stepCoords[idx].x,
        cw: stepCoords[idx].w
      };
    }),
    edges: connectionsToRender.map(c => ({ from: c.fromIdx, to: c.toIdx }))
  };
  const safeJson = JSON.stringify(graphMeta).replace(/</g, '\\u003c');
  svg += `<script type="application/json" class="fxh-meta-json">${safeJson}</script>`;
  svg += `</div>`;
  return svg;
}

function _fxhApplyScale(shell, scale) {
  if (!shell) return;
  const svg = shell.querySelector('.fxh-svg');
  const valEl = shell.querySelector('.fxh-zoom-val');
  if (!svg) return;
  const baseW = Number(svg.getAttribute('data-base-w')) || 900;
  const clamped = Math.max(0.35, Math.min(1.8, scale));
  const px = Math.round(baseW * clamped);
  svg.style.width = px + 'px';
  svg.style.minWidth = px + 'px';
  svg.dataset.scale = String(clamped);
  if (valEl) valEl.textContent = Math.round(clamped * 100) + '%';
}

function fxhZoom(btn, delta) {
  const shell = btn.closest('.fxh-diagram-shell');
  const svg = shell && shell.querySelector('.fxh-svg');
  if (!svg) return;
  const cur = parseFloat(svg.dataset.scale || '1');
  _fxhApplyScale(shell, cur + delta);
}

function fxhFitToWidth(btn) {
  const shell = btn.closest('.fxh-diagram-shell');
  const wrap = shell && shell.querySelector('.fxh-wrap');
  const svg = shell && shell.querySelector('.fxh-svg');
  if (!wrap || !svg) return;
  const baseW = Number(svg.getAttribute('data-base-w')) || 900;
  const avail = Math.max(320, wrap.clientWidth - 20);
  const scale = Math.min(1, avail / baseW);
  _fxhApplyScale(shell, scale);
  wrap.scrollLeft = 0;
}

function fxhResetZoom(btn) {
  const shell = btn.closest('.fxh-diagram-shell');
  _fxhApplyScale(shell, 1);
}


// Interatividade (filtro por raia, rastrear etapa, arrastar para rolar) — Gestão Astic
// ── Arrastar para rolar + Inteligência Interativa dos Diagramas Horizontais ────
(function initFxhInteractive() {
  let dragEl = null, startX = 0, startScroll = 0, moved = false;
  const metaCache = new WeakMap();
  const stateCache = new WeakMap();

  function getMeta(shell) {
    if (!shell) return null;
    if (metaCache.has(shell)) return metaCache.get(shell);
    const script = shell.querySelector('.fxh-meta-json');
    if (!script) return null;
    try {
      const parsed = JSON.parse(script.textContent || '{}');
      metaCache.set(shell, parsed);
      return parsed;
    } catch {
      return null;
    }
  }

  function getState(shell) {
    if (!stateCache.has(shell)) {
      stateCache.set(shell, { selectedIdx: null, hoverIdx: null, laneFilter: 'all', decisionOnly: false });
    }
    return stateCache.get(shell);
  }

  function scrollStepIntoView(shell, idx) {
    const wrap = shell.querySelector('.fxh-wrap');
    const svg = shell.querySelector('.fxh-svg');
    const meta = getMeta(shell);
    if (!wrap || !svg || !meta || !meta.steps || !meta.steps[idx]) return;
    const scale = parseFloat(svg.dataset.scale || '1');
    const st = meta.steps[idx];
    const stepLeft = st.cx * scale;
    const stepRight = (st.cx + st.cw) * scale;
    const viewLeft = wrap.scrollLeft + 16;
    const viewRight = wrap.scrollLeft + wrap.clientWidth - 16;
    if (stepLeft >= viewLeft && stepRight <= viewRight) return;
    const centerPx = (stepLeft + stepRight) / 2;
    const targetLeft = Math.max(0, centerPx - wrap.clientWidth / 2);
    wrap.scrollTo({ left: targetLeft, behavior: 'smooth' });
  }

  function applyVisualState(shell) {
    const meta = getMeta(shell);
    const state = getState(shell);
    const svg = shell.querySelector('.fxh-svg');
    if (!meta || !svg) return;

    const focusIdx = state.selectedIdx !== null ? state.selectedIdx : state.hoverIdx;
    const hasFilter = focusIdx !== null || state.decisionOnly || (state.laneFilter && state.laneFilter !== 'all');

    const activeSteps = new Set();
    const primarySteps = new Set();
    const activeEdges = new Set();

    if (focusIdx !== null) {
      primarySteps.add(focusIdx);
      activeSteps.add(focusIdx);
      (meta.edges || []).forEach((e, eIdx) => {
        if (e.from === focusIdx || e.to === focusIdx) {
          activeEdges.add(eIdx);
          activeSteps.add(e.from);
          activeSteps.add(e.to);
        }
      });
    } else if (state.decisionOnly) {
      (meta.steps || []).forEach(s => {
        if (s.decisions && s.decisions.length > 0) {
          primarySteps.add(s.idx);
          activeSteps.add(s.idx);
        }
      });
      (meta.edges || []).forEach((e, eIdx) => {
        if (primarySteps.has(e.from) || primarySteps.has(e.to)) {
          activeEdges.add(eIdx);
          activeSteps.add(e.from);
          activeSteps.add(e.to);
        }
      });
    } else if (state.laneFilter && state.laneFilter !== 'all') {
      (meta.steps || []).forEach(s => {
        if (s.lane === state.laneFilter) {
          primarySteps.add(s.idx);
          activeSteps.add(s.idx);
        }
      });
      (meta.edges || []).forEach((e, eIdx) => {
        if (primarySteps.has(e.from) || primarySteps.has(e.to)) {
          activeEdges.add(eIdx);
          activeSteps.add(e.from);
          activeSteps.add(e.to);
        }
      });
    }

    svg.querySelectorAll('.fxh-svg-step').forEach(el => {
      const idx = Number(el.dataset.stepIdx);
      el.classList.toggle('is-selected', focusIdx !== null && idx === focusIdx);
      el.classList.toggle('is-related', hasFilter && activeSteps.has(idx) && !(focusIdx !== null && idx === focusIdx));
      el.classList.toggle('is-dimmed', hasFilter && !activeSteps.has(idx));
    });

    svg.querySelectorAll('.fxh-svg-conn-group').forEach((grp, gIdx) => {
      const path = grp.querySelector('.fxh-svg-conn');
      const dot = grp.querySelector('.fxh-svg-conn-dot');
      const isActive = hasFilter && activeEdges.has(gIdx);
      const isDimmed = hasFilter && !isActive;
      grp.classList.toggle('is-path-active', isActive);
      grp.classList.toggle('is-dimmed', isDimmed);
      if (path) {
        const markerId = isActive ? path.dataset.arrowActive : path.dataset.arrow;
        if (markerId) path.setAttribute('marker-end', `url(#${markerId})`);
      }
      if (dot) dot.classList.toggle('is-path-active', isActive);
    });

    svg.querySelectorAll('.fxh-svg-lane-group').forEach(lg => {
      const laneKey = lg.dataset.lane;
      const laneActive = state.laneFilter !== 'all' && state.laneFilter === laneKey;
      const laneDimmed = state.laneFilter !== 'all' && state.laneFilter !== laneKey && focusIdx === null && !state.decisionOnly;
      lg.classList.toggle('is-lane-active', laneActive);
      lg.classList.toggle('is-lane-dimmed', laneDimmed);
    });

    // Sincroniza chips na barra superior
    shell.querySelectorAll('.fxh-lane-pill').forEach(btn => {
      btn.classList.toggle('active', !state.decisionOnly && btn.dataset.laneFilter === state.laneFilter);
    });
    const decBtn = shell.querySelector('.fxh-dec-filter');
    if (decBtn) decBtn.classList.toggle('active', Boolean(state.decisionOnly));

    const walkLbl = shell.querySelector('.fxh-walk-label');
    if (walkLbl) {
      walkLbl.textContent = state.selectedIdx !== null
        ? `Etapa ${state.selectedIdx + 1}/${meta.steps.length}`
        : 'Percorrer';
    }
  }

  function renderInspector(shell) {
    const meta = getMeta(shell);
    const state = getState(shell);
    const panel = shell.querySelector('.fxh-inspector');
    if (!panel || !meta) return;

    if (state.selectedIdx === null || !meta.steps[state.selectedIdx]) {
      panel.hidden = true;
      panel.innerHTML = '';
      return;
    }

    const idx = state.selectedIdx;
    const step = meta.steps[idx];
    const total = meta.steps.length;

    const prevMap = new Map();
    const nextMap = new Map();
    (meta.edges || []).forEach(e => {
      if (e.to === idx && meta.steps[e.from] && !prevMap.has(e.from)) prevMap.set(e.from, meta.steps[e.from]);
      if (e.from === idx && meta.steps[e.to] && !nextMap.has(e.to)) nextMap.set(e.to, meta.steps[e.to]);
    });
    const prevSteps = [...prevMap.values()];
    const nextSteps = [...nextMap.values()];

    const roleTags = [];
    if (step.entry) roleTags.push(`<span class="fxh-insp-role fxh-insp-role-entry">Ponto de Entrada</span>`);
    if (step.exit) roleTags.push(`<span class="fxh-insp-role fxh-insp-role-exit">Ponto de Saída</span>`);
    if (step.decisions && step.decisions.length) roleTags.push(`<span class="fxh-insp-role fxh-insp-role-dec">Ponto de Decisão</span>`);

    const prevHtml = prevSteps.length
      ? prevSteps.map(p => `<button type="button" class="fxh-dep-chip" data-jump-step="${p.idx}"><span class="fxh-dep-num" style="background:${p.accent}">${_fxhXmlEsc(p.num)}</span>${_fxhXmlEsc(p.titulo)} <small>(${_fxhXmlEsc(p.laneLabel)})</small></button>`).join('')
      : `<span class="fxh-dep-empty">Início do fluxo</span>`;

    const nextHtml = nextSteps.length
      ? nextSteps.map(n => `<button type="button" class="fxh-dep-chip" data-jump-step="${n.idx}"><span class="fxh-dep-num" style="background:${n.accent}">${_fxhXmlEsc(n.num)}</span>${_fxhXmlEsc(n.titulo)} <small>(${_fxhXmlEsc(n.laneLabel)})</small></button>`).join('')
      : `<span class="fxh-dep-empty">Encerramento do fluxo</span>`;

    const bulletsHtml = (step.bullets && step.bullets.length)
      ? `<ul class="fxh-insp-bullets">${step.bullets.map(b => `<li>${_fxhXmlEsc(b)}</li>`).join('')}</ul>`
      : '';

    const decHtml = (step.decisions && step.decisions.length)
      ? `<div class="fxh-insp-decisions">${step.decisions.map(d => `<span class="${d.ok ? 'fx-dec-ok' : 'fx-dec-no'}">${d.ok ? '✓' : '✗'} ${_fxhXmlEsc(d.text)}</span>`).join('')}</div>`
      : '';

    const whoHtml = step.who
      ? `<div class="fxh-insp-who"><strong>Responsável:</strong> ${_fxhXmlEsc(step.who)}</div>`
      : '';

    panel.innerHTML = `
      <div class="fxh-insp-head">
        <div class="fxh-insp-title-row">
          <span class="fxh-insp-badge" style="background:${step.accent}">${_fxhXmlEsc(step.num)}</span>
          <div class="fxh-insp-headings">
            <div class="fxh-insp-badges-line">
              <span class="fxh-insp-lane" data-tone="${_fxhXmlEsc(step.tone)}">${_fxhXmlEsc(step.laneLabel)}</span>
              ${roleTags.join('')}
            </div>
            <h4 class="fxh-insp-title">${_fxhXmlEsc(step.titulo)}</h4>
          </div>
        </div>
        <div class="fxh-insp-actions">
          <button type="button" class="fxh-zoom-btn" data-walk="prev" title="Etapa anterior" ${idx <= 0 ? 'disabled' : ''}>◀ Anterior</button>
          <button type="button" class="fxh-zoom-btn" data-walk="next" title="Próxima etapa" ${idx >= total - 1 ? 'disabled' : ''}>Próxima ▶</button>
          <button type="button" class="fxh-zoom-btn" data-view-etapas="${idx}" title="Abrir esta etapa na lista detalhada">Ver em Etapas</button>
          <button type="button" class="fxh-insp-close" data-clear-focus="1" title="Limpar foco (Esc)">×</button>
        </div>
      </div>
      <div class="fxh-insp-body">
        ${bulletsHtml}
        ${whoHtml}
        ${decHtml}
        <div class="fxh-insp-deps">
          <div class="fxh-dep-col">
            <span class="fxh-dep-label">Vem de</span>
            <div class="fxh-dep-list">${prevHtml}</div>
          </div>
          <span class="fxh-dep-arrow" aria-hidden="true">→</span>
          <div class="fxh-dep-col">
            <span class="fxh-dep-label">Vai para</span>
            <div class="fxh-dep-list">${nextHtml}</div>
          </div>
        </div>
      </div>`;
    panel.hidden = false;
  }

  function selectStep(shell, idx, doScroll = false) {
    const meta = getMeta(shell);
    const state = getState(shell);
    if (!meta || idx < 0 || idx >= (meta.steps || []).length) return;
    state.selectedIdx = idx;
    state.hoverIdx = null;
    state.decisionOnly = false;
    applyVisualState(shell);
    renderInspector(shell);
    if (doScroll) scrollStepIntoView(shell, idx);
  }

  function clearFocus(shell) {
    const state = getState(shell);
    state.selectedIdx = null;
    state.hoverIdx = null;
    applyVisualState(shell);
    renderInspector(shell);
  }

  document.addEventListener('mousedown', e => {
    const wrap = e.target.closest('.fxh-wrap');
    if (!wrap) return;
    dragEl = wrap;
    startX = e.pageX;
    startScroll = wrap.scrollLeft;
    moved = false;
    wrap.classList.add('fxh-dragging');
  });

  document.addEventListener('mousemove', e => {
    if (!dragEl) return;
    const dx = e.pageX - startX;
    if (Math.abs(dx) > 4) moved = true;
    dragEl.scrollLeft = startScroll - dx;
  });

  function endDrag() {
    if (dragEl) dragEl.classList.remove('fxh-dragging');
    dragEl = null;
  }
  document.addEventListener('mouseup', endDrag);
  document.addEventListener('mouseleave', endDrag);

  document.addEventListener('click', e => {
    if (moved && e.target.closest('.fxh-wrap')) {
      e.preventDefault();
      e.stopPropagation();
      moved = false;
      return;
    }

    const shell = e.target.closest('.fxh-diagram-shell');
    if (!shell) return;

    const stepEl = e.target.closest('.fxh-svg-step');
    if (stepEl) {
      const idx = Number(stepEl.dataset.stepIdx);
      const state = getState(shell);
      if (state.selectedIdx === idx) clearFocus(shell);
      else selectStep(shell, idx, false);
      return;
    }

    const laneEl = e.target.closest('.fxh-svg-lane-group');
    if (laneEl) {
      const state = getState(shell);
      const key = laneEl.dataset.lane || 'all';
      state.selectedIdx = null;
      state.decisionOnly = false;
      state.laneFilter = state.laneFilter === key ? 'all' : key;
      applyVisualState(shell);
      renderInspector(shell);
      return;
    }

    const lanePill = e.target.closest('.fxh-lane-pill');
    if (lanePill) {
      const state = getState(shell);
      const key = lanePill.dataset.laneFilter || 'all';
      state.selectedIdx = null;
      state.decisionOnly = false;
      state.laneFilter = (key !== 'all' && state.laneFilter === key) ? 'all' : key;
      applyVisualState(shell);
      renderInspector(shell);
      return;
    }

    const decBtn = e.target.closest('.fxh-dec-filter');
    if (decBtn) {
      const state = getState(shell);
      state.selectedIdx = null;
      state.laneFilter = 'all';
      state.decisionOnly = !state.decisionOnly;
      applyVisualState(shell);
      renderInspector(shell);
      return;
    }

    const walkBtn = e.target.closest('[data-walk]');
    if (walkBtn) {
      const meta = getMeta(shell);
      const state = getState(shell);
      if (!meta || !meta.steps || !meta.steps.length) return;
      const dir = walkBtn.dataset.walk;
      let nextIdx;
      if (state.selectedIdx === null) {
        nextIdx = dir === 'prev' ? meta.steps.length - 1 : 0;
      } else {
        nextIdx = dir === 'prev'
          ? Math.max(0, state.selectedIdx - 1)
          : Math.min(meta.steps.length - 1, state.selectedIdx + 1);
      }
      selectStep(shell, nextIdx, true);
      return;
    }

    const jumpBtn = e.target.closest('[data-jump-step]');
    if (jumpBtn) {
      selectStep(shell, Number(jumpBtn.dataset.jumpStep), true);
      return;
    }

    const clearBtn = e.target.closest('[data-clear-focus]');
    if (clearBtn) {
      clearFocus(shell);
      return;
    }

    const viewEtapasBtn = e.target.closest('[data-view-etapas]');
    if (viewEtapasBtn) {
      const stepIdx = Number(viewEtapasBtn.dataset.viewEtapas);
      const card = shell.closest('.fx-flow-card');
      const dir = card && card.dataset.dir;
      if (dir && typeof setFxMode === 'function') {
        setFxMode(dir, 'texto');
        const textoWrap = card.querySelector('.fx-view-texto');
        const rows = textoWrap ? [...textoWrap.querySelectorAll('.fx-row')] : [];
        const targetRow = rows[stepIdx] || rows[0];
        if (targetRow) {
          rows.forEach(r => r.classList.remove('fx-row-match'));
          targetRow.classList.add('fx-row-match');
          targetRow.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    }
  }, true);

  document.addEventListener('keydown', e => {
    const stepEl = e.target.closest && e.target.closest('.fxh-svg-step');
    if (stepEl && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      const shell = stepEl.closest('.fxh-diagram-shell');
      if (shell) selectStep(shell, Number(stepEl.dataset.stepIdx), true);
      return;
    }
    if (e.key === 'Escape') {
      document.querySelectorAll('.fxh-diagram-shell').forEach(sh => {
        const st = getState(sh);
        if (st.selectedIdx !== null) clearFocus(sh);
      });
    }
  });

  document.addEventListener('mouseover', e => {
    const stepEl = e.target.closest('.fxh-svg-step');
    if (!stepEl) return;
    const shell = stepEl.closest('.fxh-diagram-shell');
    if (!shell) return;
    const state = getState(shell);
    if (state.selectedIdx !== null) return;
    const idx = Number(stepEl.dataset.stepIdx);
    if (state.hoverIdx === idx) return;
    state.hoverIdx = idx;
    applyVisualState(shell);
  });

  document.addEventListener('mouseout', e => {
    const stepEl = e.target.closest('.fxh-svg-step');
    if (!stepEl) return;
    if (e.relatedTarget && stepEl.contains(e.relatedTarget)) return;
    const shell = stepEl.closest('.fxh-diagram-shell');
    if (!shell) return;
    const state = getState(shell);
    if (state.hoverIdx === null) return;
    state.hoverIdx = null;
    applyVisualState(shell);
  });

  document.addEventListener('wheel', e => {
    const wrap = e.target.closest('.fxh-wrap');
    if (!wrap) return;
    if (e.ctrlKey) {
      e.preventDefault();
      const shell = wrap.closest('.fxh-diagram-shell');
      const svg = shell && shell.querySelector('.fxh-svg');
      if (!shell || !svg) return;
      const cur = parseFloat(svg.dataset.scale || '1');
      _fxhApplyScale(shell, cur + (e.deltaY < 0 ? 0.1 : -0.1));
      return;
    }
    if (wrap.scrollWidth <= wrap.clientWidth) return;
    wrap.scrollLeft += e.deltaY;
    e.preventDefault();
  }, { passive: false });
})();
