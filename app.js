/**
 * 《兔系还是狼系？》核心交互、四维向量+兔狼成分匹配引擎、极简高清结果卡生成器
 */
(function () {
  'use strict';

  const DATA = window.RW_DATA;
  const NAME_TO_ARCH = {};
  DATA.archetypes.forEach((a) => { NAME_TO_ARCH[a.name] = a; });

  const state = {
    idx: 0,
    answers: new Array(DATA.questions.length).fill(null),
    lastResult: null,
    posterUrl: null
  };

  const screens = {
    landing: document.getElementById('screenLanding'),
    quiz: document.getElementById('screenQuiz'),
    loading: document.getElementById('screenLoading'),
    result: document.getElementById('screenResult')
  };

  const els = {
    btnBrandHome: document.getElementById('btnBrandHome'),
    btnHeaderGallery: document.getElementById('btnHeaderGallery'),
    btnLandingGallery: document.getElementById('btnLandingGallery'),
    btnStart: document.getElementById('btnStart'),
    btnPrev: document.getElementById('btnPrev'),
    btnRetakeTop: document.getElementById('btnRetakeTop'),
    btnRetakeBottom: document.getElementById('btnRetakeBottom'),
    btnOpenGallery: document.getElementById('btnOpenGallery'),
    btnSaveCard: document.getElementById('btnSaveCard'),

    qTag: document.getElementById('qTag'),
    qCurrent: document.getElementById('qCurrent'),
    qTotal: document.getElementById('qTotal'),
    progressFill: document.getElementById('progressFill'),
    quizCard: document.getElementById('quizCard'),
    qScene: document.getElementById('qScene'),
    optionsList: document.getElementById('optionsList'),

    resSprite: document.getElementById('resSprite'),
    resBadge: document.getElementById('resBadge'),
    resName: document.getElementById('resName'),
    resTagline: document.getElementById('resTagline'),
    resKeywords: document.getElementById('resKeywords'),
    resRabbitPct: document.getElementById('resRabbitPct'),
    resWolfPct: document.getElementById('resWolfPct'),
    ratioFillRabbit: document.getElementById('ratioFillRabbit'),
    ratioFillWolf: document.getElementById('ratioFillWolf'),
    resStory: document.getElementById('resStory'),
    resDimensions: document.getElementById('resDimensions'),
    resStrengths: document.getElementById('resStrengths'),
    resDrains: document.getElementById('resDrains'),
    resCareNeeded: document.getElementById('resCareNeeded'),
    resCompanions: document.getElementById('resCompanions'),
    resTip: document.getElementById('resTip'),

    cardModal: document.getElementById('cardModal'),
    btnCloseCardModal: document.getElementById('btnCloseCardModal'),
    posterImg: document.getElementById('posterImg'),
    btnDownloadPoster: document.getElementById('btnDownloadPoster'),

    galleryModal: document.getElementById('galleryModal'),
    btnCloseGalleryModal: document.getElementById('btnCloseGalleryModal'),
    galleryGrid: document.getElementById('galleryGrid'),

    toast: document.getElementById('toast')
  };

  function showScreen(name) {
    Object.keys(screens).forEach((k) => {
      screens[k].classList.toggle('active', k === name);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => els.toast.classList.remove('show'), 2200);
  }

  // ==================== 答题流程 ====================
  function startQuiz() {
    state.idx = 0;
    state.answers.fill(null);
    state.posterUrl = null;
    els.qTotal.textContent = String(DATA.questions.length).padStart(2, '0');
    showScreen('quiz');
    renderQuestion(false);
  }

  function renderQuestion(animate) {
    const q = DATA.questions[state.idx];
    const total = DATA.questions.length;

    const draw = () => {
      els.qTag.textContent = q.tag;
      els.qCurrent.textContent = String(state.idx + 1).padStart(2, '0');
      els.progressFill.style.width = `${((state.idx + 1) / total) * 100}%`;
      els.btnPrev.disabled = state.idx === 0;
      els.qScene.textContent = q.scene;

      const selected = state.answers[state.idx];
      els.optionsList.innerHTML = '';

      q.options.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'opt-btn' + (selected === i ? ' selected' : '');
        btn.setAttribute('role', 'radio');
        btn.setAttribute('aria-checked', selected === i ? 'true' : 'false');
        btn.innerHTML = `
          <span class="opt-letter">${opt.label}</span>
          <span>${opt.text}</span>
        `;
        btn.addEventListener('click', () => pickOption(i));
        els.optionsList.appendChild(btn);
      });
    };

    if (animate) {
      els.quizCard.classList.add('switching');
      setTimeout(() => {
        draw();
        els.quizCard.classList.remove('switching');
      }, 150);
    } else {
      draw();
    }
  }

  function pickOption(optIdx) {
    state.answers[state.idx] = optIdx;
    els.optionsList.querySelectorAll('.opt-btn').forEach((b, i) => {
      b.classList.toggle('selected', i === optIdx);
      b.setAttribute('aria-checked', i === optIdx ? 'true' : 'false');
    });

    setTimeout(() => {
      if (state.idx < DATA.questions.length - 1) {
        state.idx += 1;
        renderQuestion(true);
      } else {
        runReveal();
      }
    }, 200);
  }

  // ==================== 四维 + 兔狼成分匹配引擎 ====================
  function computeResult() {
    const dimKeys = ['care', 'boundary', 'express', 'recover'];
    const raw = { care: 0, boundary: 0, express: 0, recover: 0 };
    const minP = { care: 0, boundary: 0, express: 0, recover: 0 };
    const maxP = { care: 0, boundary: 0, express: 0, recover: 0 };
    let wolfRaw = 0, wolfMin = 0, wolfMax = 0;

    DATA.questions.forEach((q, qIdx) => {
      const opt = q.options[state.answers[qIdx] ?? 0];
      dimKeys.forEach((k) => {
        raw[k] += opt.scores[k] || 0;
        const vals = q.options.map((o) => o.scores[k] || 0);
        minP[k] += Math.min(...vals);
        maxP[k] += Math.max(...vals);
      });
      wolfRaw += opt.wolf || 0;
      const wVals = q.options.map((o) => o.wolf || 0);
      wolfMin += Math.min(...wVals);
      wolfMax += Math.max(...wVals);
    });

    const scores = {};
    dimKeys.forEach((k) => {
      const span = maxP[k] - minP[k] || 1;
      scores[k] = Math.round(Math.max(8, Math.min(92, ((raw[k] - minP[k]) / span) * 100)));
    });

    const wolfPct = Math.round(Math.max(8, Math.min(92, ((wolfRaw - wolfMin) / (wolfMax - wolfMin || 1)) * 100)));
    const rabbitPct = 100 - wolfPct;
    const userVec = dimKeys.map((k) => scores[k]);

    let bestArch = DATA.archetypes[0];
    let bestDist = Infinity;

    DATA.archetypes.forEach((arch) => {
      const dimDist = arch.vector.reduce((sum, v, i) => sum + Math.pow(userVec[i] - v, 2), 0);
      const wolfDist = Math.pow((wolfPct - arch.targetWolf) * 1.45, 2);
      const total = Math.sqrt(dimDist + wolfDist);
      if (total < bestDist) {
        bestDist = total;
        bestArch = arch;
      }
    });

    return { archetype: bestArch, scores, wolfPct, rabbitPct };
  }

  function runReveal() {
    showScreen('loading');
    setTimeout(() => {
      const res = computeResult();
      state.lastResult = res;
      renderResult(res);
      showScreen('result');
    }, 1000);
  }

  // ==================== 渲染结果手册 ====================
  function renderResult(res) {
    const { archetype, scores, wolfPct, rabbitPct } = res;
    state.posterUrl = null;

    els.resSprite.className = `arch-sprite result-sprite sprite-${archetype.spriteCol}-${archetype.spriteRow}`;
    els.resBadge.textContent = archetype.badge;
    els.resBadge.className = `result-badge ${archetype.side === 'rabbit' ? 'is-rabbit' : 'is-wolf'}`;
    els.resName.textContent = archetype.name;
    els.resTagline.textContent = archetype.tagline;
    els.resKeywords.innerHTML = archetype.keywords.map((k) => `<span class="kw-item"># ${k}</span>`).join('');

    els.resRabbitPct.textContent = `${rabbitPct}%`;
    els.resWolfPct.textContent = `${wolfPct}%`;
    els.ratioFillRabbit.style.width = `${rabbitPct}%`;
    els.ratioFillWolf.style.width = `${wolfPct}%`;
    els.resStory.textContent = archetype.story;

    els.resDimensions.innerHTML = DATA.dimensions
      .map((d) => {
        const val = scores[d.key];
        const isRabbitLean = val < 46;
        const lean = val < 46 ? `偏向「${d.leftLabel}」` : val > 54 ? `偏向「${d.rightLabel}」` : '两极平衡';
        return `
          <div>
            <div class="dim-top">
              <span class="dim-title">${d.title}</span>
              <span class="dim-val ${isRabbitLean ? 'is-rabbit' : ''}">${lean}</span>
            </div>
            <div class="dim-track">
              <div class="dim-mid"></div>
              <div class="dim-dot" style="left: ${val}%; background: ${isRabbitLean ? '#DF8B72' : '#435A70'};"></div>
            </div>
            <div class="dim-poles">
              <span>${d.leftLabel}</span>
              <span>${d.rightLabel}</span>
            </div>
          </div>
        `;
      })
      .join('');

    els.resStrengths.innerHTML = archetype.strengths.map((s) => `<li>${s}</li>`).join('');
    els.resDrains.innerHTML = archetype.drains.map((s) => `<li>${s}</li>`).join('');
    els.resCareNeeded.innerHTML = archetype.careNeeded.map((s) => `<li>${s}</li>`).join('');

    els.resCompanions.innerHTML = archetype.companions
      .map((c) => {
        const target = NAME_TO_ARCH[c.name] || DATA.archetypes[0];
        return `
          <div class="comp-card">
            <div class="arch-sprite comp-thumb sprite-${target.spriteCol}-${target.spriteRow}" aria-hidden="true"></div>
            <div>
              <div class="comp-name">${c.name}</div>
              <p class="comp-reason">${c.reason}</p>
            </div>
          </div>
        `;
      })
      .join('');

    els.resTip.textContent = archetype.tip;
  }

  // ==================== 6 档图鉴总览 ====================
  function renderGallery() {
    els.galleryGrid.innerHTML = DATA.archetypes
      .map(
        (a, i) => `
          <button class="g-card" type="button" data-idx="${i}">
            <div class="arch-sprite g-thumb sprite-${a.spriteCol}-${a.spriteRow}" aria-hidden="true"></div>
            <div class="g-badge">${a.badge}</div>
            <div class="g-name">${a.name}</div>
          </button>
        `
      )
      .join('');

    els.galleryGrid.querySelectorAll('.g-card').forEach((card) => {
      card.addEventListener('click', () => {
        const arch = DATA.archetypes[Number(card.dataset.idx)];
        const preview = {
          archetype: arch,
          scores: {
            care: arch.vector[0],
            boundary: arch.vector[1],
            express: arch.vector[2],
            recover: arch.vector[3]
          },
          wolfPct: arch.targetWolf,
          rabbitPct: 100 - arch.targetWolf
        };
        state.lastResult = preview;
        closeModal(els.galleryModal);
        renderResult(preview);
        showScreen('result');
      });
    });
  }

  // ==================== 极简高清结果卡 PNG 生成器 ====================
  function loadImg(src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function wrap(ctx, text, x, y, maxW, lh, maxL) {
    const chars = Array.from(text);
    let line = '';
    let cy = y;
    let count = 0;
    for (let i = 0; i < chars.length; i++) {
      const test = line + chars[i];
      if (ctx.measureText(test).width > maxW && line) {
        count += 1;
        if (maxL && count >= maxL) {
          ctx.fillText(line.slice(0, -1) + '…', x, cy);
          return cy + lh;
        }
        ctx.fillText(line, x, cy);
        line = chars[i];
        cy += lh;
      } else {
        line = test;
      }
    }
    if (line) {
      ctx.fillText(line, x, cy);
      cy += lh;
    }
    return cy;
  }

  async function buildPoster(res) {
    const { archetype, scores, wolfPct, rabbitPct } = res;
    const W = 900;
    const H = 1520;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    const serif = '"Songti SC", "STSong", "Noto Serif SC", Georgia, serif';
    const sans = '-apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif';

    ctx.fillStyle = '#FBF9F5';
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = '#E6DFD4';
    ctx.lineWidth = 2;
    rr(ctx, 34, 34, W - 68, H - 68, 28);
    ctx.stroke();

    // 顶部标头
    ctx.fillStyle = '#8B939B';
    ctx.font = `600 19px ${sans}`;
    ctx.textAlign = 'left';
    ctx.fillText('兔系 / 狼系', 78, 96);

    const isR = archetype.side === 'rabbit';
    ctx.fillStyle = isR ? '#FDF0EB' : '#EDF2F6';
    rr(ctx, W - 260, 68, 182, 40, 20);
    ctx.fill();
    ctx.fillStyle = isR ? '#B45D44' : '#2F4559';
    ctx.font = `600 18px ${sans}`;
    ctx.textAlign = 'center';
    ctx.fillText(archetype.badge, W - 169, 95);

    // 圆形水彩插画（从 3x2 精灵图精准裁切）
    const sheet = await loadImg('./assets/archetypes-sheet.jpg');
    const cx = W / 2;
    const cy = 248;
    const rad = 118;

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, rad + 4, 0, Math.PI * 2);
    ctx.strokeStyle = '#E6DFD4';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    ctx.fillStyle = '#FBF9F5';
    ctx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);

    if (sheet) {
      const cw = sheet.width / 3;
      const ch = sheet.height / 2;
      ctx.drawImage(
        sheet,
        archetype.spriteCol * cw,
        archetype.spriteRow * ch,
        cw,
        ch,
        cx - rad,
        cy - rad,
        rad * 2,
        rad * 2
      );
    }
    ctx.restore();

    // 名称与标语
    ctx.textAlign = 'center';
    ctx.fillStyle = '#1F2429';
    ctx.font = `700 60px ${serif}`;
    ctx.fillText(archetype.name, W / 2, 442);

    ctx.fillStyle = '#59626A';
    ctx.font = `400 23px ${sans}`;
    ctx.fillText(archetype.tagline, W / 2, 486);

    // 兔狼成分比例卡
    let y = 524;
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#E9E2D8';
    ctx.lineWidth = 1.5;
    rr(ctx, 74, y, W - 148, 108, 18);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#B45D44';
    ctx.font = `700 21px ${sans}`;
    ctx.fillText(`兔系 ${rabbitPct}%`, 104, y + 42);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#2F4559';
    ctx.fillText(`${wolfPct}% 狼系`, W - 104, y + 42);

    const barX = 104;
    const barW = W - 208;
    const rW = Math.max(16, (barW - 6) * (rabbitPct / 100));
    const wW = Math.max(16, barW - 6 - rW);

    ctx.fillStyle = '#DF8B72';
    rr(ctx, barX, y + 64, rW, 16, 8);
    ctx.fill();

    ctx.fillStyle = '#435A70';
    rr(ctx, barX + rW + 6, y + 64, wW, 16, 8);
    ctx.fill();

    // 四维光谱卡
    y = 654;
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#E9E2D8';
    rr(ctx, 74, y, W - 148, 186, 18);
    ctx.fill();
    ctx.stroke();

    const colW = (W - 236) / 2;
    DATA.dimensions.forEach((d, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const bx = 104 + col * (colW + 32);
      const by = y + 44 + row * 74;
      const val = scores[d.key];

      ctx.textAlign = 'left';
      ctx.fillStyle = '#1F2429';
      ctx.font = `600 18px ${sans}`;
      ctx.fillText(d.title, bx, by);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#8B939B';
      ctx.font = `400 15px ${sans}`;
      ctx.fillText(`${d.leftLabel} / ${d.rightLabel}`, bx + colW, by);

      ctx.fillStyle = '#F2ECE3';
      rr(ctx, bx, by + 13, colW, 9, 4.5);
      ctx.fill();

      const mx = bx + (val / 100) * colW;
      ctx.beginPath();
      ctx.arc(mx, by + 17.5, 8.5, 0, Math.PI * 2);
      ctx.fillStyle = val < 50 ? '#DF8B72' : '#435A70';
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2.5;
      ctx.stroke();
    });

    // 核心说明书摘要
    y = 862;
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#E9E2D8';
    rr(ctx, 74, y, W - 148, 396, 18);
    ctx.fill();
    ctx.stroke();

    const items = [
      { title: '相处优势', color: '#2F4559', text: archetype.strengths[0] },
      { title: '容易消耗', color: '#B45D44', text: archetype.drains[0] },
      { title: '需要的照顾', color: '#2F4559', text: archetype.careNeeded[0] },
      { title: '适合的陪伴', color: '#1F2429', text: archetype.companions.map((c) => `【${c.name}】${c.reason}`).join(' ') }
    ];

    let ty = y + 42;
    items.forEach((it, idx) => {
      ctx.textAlign = 'left';
      ctx.fillStyle = it.color;
      ctx.font = `700 20px ${sans}`;
      ctx.fillText(`●  ${it.title}`, 104, ty);
      ty += 30;
      ctx.fillStyle = '#4A525A';
      ctx.font = `400 19.5px ${sans}`;
      ty = wrap(ctx, it.text, 104, ty, W - 208, 29, 2);
      ty += idx < items.length - 1 ? 12 : 0;
    });

    // 今日小建议
    y = 1280;
    ctx.fillStyle = '#1F2429';
    rr(ctx, 74, y, W - 148, 136, 18);
    ctx.fill();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#E8B8A7';
    ctx.font = `700 17px ${sans}`;
    ctx.fillText('今日小建议', 104, y + 38);

    ctx.fillStyle = '#F7F4EE';
    ctx.font = `400 20px ${sans}`;
    wrap(ctx, archetype.tip, 104, y + 74, W - 208, 30, 2);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#8B939B';
    ctx.font = `400 16px ${sans}`;
    ctx.fillText('趣味自我探索参考，非专业心理诊断', W / 2, 1456);

    return canvas.toDataURL('image/png');
  }

  // ==================== 弹窗 ====================
  function openModal(el) {
    el.classList.add('open');
    el.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(el) {
    el.classList.remove('open');
    el.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // ==================== 绑定事件 ====================
  els.btnBrandHome.addEventListener('click', () => showScreen('landing'));
  els.btnStart.addEventListener('click', startQuiz);
  els.btnPrev.addEventListener('click', () => {
    if (state.idx > 0) {
      state.idx -= 1;
      renderQuestion(true);
    }
  });
  els.btnRetakeTop.addEventListener('click', startQuiz);
  els.btnRetakeBottom.addEventListener('click', startQuiz);

  const openGallery = () => {
    renderGallery();
    openModal(els.galleryModal);
  };
  els.btnHeaderGallery.addEventListener('click', openGallery);
  els.btnLandingGallery.addEventListener('click', openGallery);
  els.btnOpenGallery.addEventListener('click', openGallery);

  els.btnSaveCard.addEventListener('click', async () => {
    if (!state.lastResult) return;
    if (!state.posterUrl) {
      state.posterUrl = await buildPoster(state.lastResult);
    }
    els.posterImg.src = state.posterUrl;
    openModal(els.cardModal);
  });

  els.btnDownloadPoster.addEventListener('click', () => {
    if (!state.posterUrl || !state.lastResult) return;
    const a = document.createElement('a');
    a.download = `兔系还是狼系-${state.lastResult.archetype.name}.png`;
    a.href = state.posterUrl;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showToast('高清结果卡已开始下载~');
  });

  els.btnCloseCardModal.addEventListener('click', () => closeModal(els.cardModal));
  els.btnCloseGalleryModal.addEventListener('click', () => closeModal(els.galleryModal));

  [els.cardModal, els.galleryModal].forEach((m) => {
    m.addEventListener('click', (e) => {
      if (e.target === m) closeModal(m);
    });
  });
})();
