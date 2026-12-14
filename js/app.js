/* ==========================================================================
   Maratona Studio — Interactive Simulators, Code Viewer & Test Runner
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     Problem Metadata, Fixed C Source Code & Official/Edge Test Suites
     ------------------------------------------------------------------------ */
  const PROBLEMS = {
    ogro: {
      id: 'ogro',
      kicker: 'OBI 2021 · Fase 1 · Nível Júnior',
      title: 'Ogro — Contagem com as Mãos',
      filename: 'Ogro.c',
      compileCmd: 'gcc Ogro.c -o ogro && ./ogro',
      complexity: { time: 'O(1)', space: 'O(1)' },
      fixes: [
        'Corrigido o caso de borda N = 0, que agora exibe "*\\n*" em vez de linha vazia.',
        'Adicionada validação da leitura do scanf e faixa válida (0 ≤ N ≤ 10).',
        'Garantida quebra de linha final consistente em todas as ramificações.'
      ],
      defaultStdin: '7',
      code: `#include <stdio.h>

int main(void) {
    int N;
    if (scanf("%d", &N) != 1 || N < 0 || N > 10) {
        return 1;
    }

    if (N == 0) {
        printf("*\\n*\\n");
    } else if (N <= 5) {
        for (int i = 0; i < N; i++) {
            printf("I");
        }
        printf("\\n*\\n");
    } else {
        printf("IIIII\\n");
        for (int i = 0; i < N - 5; i++) {
            printf("I");
        }
        printf("\\n");
    }

    return 0;
}`,
      tests: [
        { name: 'Exemplo OBI — N = 3', input: '3', expected: 'III\n*' },
        { name: 'Exemplo OBI — N = 7', input: '7', expected: 'IIIII\nII' },
        { name: 'Caso de borda — N = 0 (mãos fechadas)', input: '0', expected: '*\n*' },
        { name: 'Caso de borda — N = 5 (uma mão cheia)', input: '5', expected: 'IIIII\n*' },
        { name: 'Caso de borda — N = 10 (duas mãos cheias)', input: '10', expected: 'IIIII\nIIIII' }
      ],
      solve: solveOgro
    },

    robo: {
      id: 'robo',
      kicker: 'OBI 2013 · Fase 1 · Nível 1',
      title: 'Robô — Caminho dos Ladrilhos Pretos',
      filename: 'Robo.c',
      compileCmd: 'gcc Robo.c -o robo && ./robo',
      complexity: { time: 'O(L × C)', space: 'O(L × C)' },
      fixes: [
        'Movida a matriz mapa[1002][1002] para memória estática (evita stack overflow).',
        'Corrigida indexação 1-based consistente entre leitura da grade e coordenadas (A, B).',
        'Adicionada marcação de ladrilhos visitados e condição de parada ao chegar no fim do caminho.'
      ],
      defaultStdin: `5 6
1 2
0 1 1 0 0 0
0 0 1 0 0 0
0 0 1 1 1 0
0 0 0 0 1 0
0 0 0 0 1 1`,
      code: `#include <stdio.h>

static int mapa[1002][1002];

int main(void) {
    int L, C, A, B;
    if (scanf("%d %d", &L, &C) != 2) {
        return 1;
    }
    if (scanf("%d %d", &A, &B) != 2) {
        return 1;
    }

    for (int i = 1; i <= L; i++) {
        for (int j = 1; j <= C; j++) {
            scanf("%d", &mapa[i][j]);
        }
    }

    int linha = A;
    int coluna = B;
    const int dLinha[4] = {-1, 0, 1, 0};  // Norte, Leste, Sul, Oeste
    const int dColuna[4] = {0, 1, 0, -1};

    // Percorre os ladrilhos pretos adjacentes sem revisitar posições
    while (1) {
        mapa[linha][coluna] = 0; // Marca como visitado
        int moveu = 0;

        for (int d = 0; d < 4; d++) {
            int proxLinha = linha + dLinha[d];
            int proxColuna = coluna + dColuna[d];

            if (proxLinha >= 1 && proxLinha <= L &&
                proxColuna >= 1 && proxColuna <= C &&
                mapa[proxLinha][proxColuna] == 1) {
                linha = proxLinha;
                coluna = proxColuna;
                moveu = 1;
                break;
            }
        }

        if (!moveu) {
            break;
        }
    }

    printf("%d %d\\n", linha, coluna);
    return 0;
}`,
      tests: [
        {
          name: 'Exemplo OBI — Caminho em L (5×6)',
          input: '5 6\n1 2\n0 1 1 0 0 0\n0 0 1 0 0 0\n0 0 1 1 1 0\n0 0 0 0 1 0\n0 0 0 0 1 1',
          expected: '5 6'
        },
        {
          name: 'Caminho horizontal simples (3×4)',
          input: '3 4\n2 1\n0 0 0 0\n1 1 1 1\n0 0 0 0',
          expected: '2 4'
        },
        {
          name: 'Espiral fechando no centro (4×4)',
          input: '4 4\n1 1\n1 1 1 1\n0 0 0 1\n0 1 1 1\n0 1 0 0',
          expected: '4 2'
        },
        {
          name: 'Caso de borda — Sem vizinhos pretos (3×3)',
          input: '3 3\n2 2\n0 0 0\n0 1 0\n0 0 0',
          expected: '2 2'
        }
      ],
      solve: solveRobo
    },

    torneio: {
      id: 'torneio',
      kicker: 'OBI 2021 · Fase 1 · Nível 1 / 2',
      title: 'Torneio de Tênis — Classificação',
      filename: 'torneio.c',
      compileCmd: 'gcc torneio.c -o torneio && ./torneio',
      complexity: { time: 'O(1)', space: 'O(1)' },
      fixes: [
        'Alterado scanf("%c") para scanf(" %c") para ignorar quebras de linha e espaços.',
        'Suporte a entrada minúscula ("v") além de "V" com validação de leitura.',
        'Estrutura simplificada em um único laço de contagem.'
      ],
      defaultStdin: 'V\nV\nP\nP\nP\nV',
      code: `#include <stdio.h>

int main(void) {
    char result[6];
    int vitoria = 0;

    for (int i = 0; i < 6; i++) {
        if (scanf(" %c", &result[i]) != 1) {
            return 1;
        }
        if (result[i] == 'V' || result[i] == 'v') {
            vitoria++;
        }
    }

    if (vitoria >= 5) {
        printf("1\\n");
    } else if (vitoria >= 3) {
        printf("2\\n");
    } else if (vitoria >= 1) {
        printf("3\\n");
    } else {
        printf("-1\\n");
    }

    return 0;
}`,
      tests: [
        { name: 'Exemplo OBI — 3 vitórias (Grupo 2)', input: 'V\nV\nP\nP\nP\nV', expected: '2' },
        { name: 'Exemplo OBI — 0 vitórias (Eliminado)', input: 'P\nP\nP\nP\nP\nP', expected: '-1' },
        { name: 'Campeão invicto — 6 vitórias (Grupo 1)', input: 'V\nV\nV\nV\nV\nV', expected: '1' },
        { name: 'Limite superior — 5 vitórias (Grupo 1)', input: 'V\nP\nV\nV\nV\nV', expected: '1' },
        { name: 'Limite inferior — 1 vitória (Grupo 3)', input: 'P\nP\nV\nP\nP\nP', expected: '3' }
      ],
      solve: solveTorneio
    }
  };

  /* ------------------------------------------------------------------------
     Core Solvers (matching the exact C logic)
     ------------------------------------------------------------------------ */
  function solveOgro(rawInput) {
    const tokens = rawInput.trim().split(/\s+/);
    const n = Number.parseInt(tokens[0], 10);
    if (Number.isNaN(n) || n < 0 || n > 10) {
      return 'Erro: informe um inteiro N entre 0 e 10.';
    }
    if (n === 0) return '*\n*';
    if (n <= 5) return `${'I'.repeat(n)}\n*`;
    return `IIIII\n${'I'.repeat(n - 5)}`;
  }

  function computeRoboPath(L, C, A, B, grid) {
    const visited = Array.from({ length: L }, () => Array(C).fill(false));
    let r = A - 1;
    let c = B - 1;
    if (r < 0 || r >= L || c < 0 || c >= C) {
      return { path: [], finalRow: A, finalCol: B, error: 'Coordenada inicial fora dos limites.' };
    }

    const path = [[r, c]];
    visited[r][c] = true;
    const dirs = [
      [-1, 0], // Norte
      [0, 1],  // Leste
      [1, 0],  // Sul
      [0, -1]  // Oeste
    ];

    while (true) {
      let moved = false;
      for (const [dr, dc] of dirs) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= 0 && nr < L && nc >= 0 && nc < C && grid[nr][nc] === 1 && !visited[nr][nc]) {
          r = nr;
          c = nc;
          visited[r][c] = true;
          path.push([r, c]);
          moved = true;
          break;
        }
      }
      if (!moved) break;
    }

    return { path, finalRow: r + 1, finalCol: c + 1 };
  }

  function solveRobo(rawInput) {
    const nums = rawInput.trim().split(/\s+/).map(Number);
    if (nums.length < 4 || nums.some(Number.isNaN)) {
      return 'Erro: entrada inválida. Formato esperado: L C, A B, e matriz L×C.';
    }
    const [L, C, A, B] = nums;
    if (nums.length < 4 + L * C) {
      return `Erro: esperados ${L * C} valores na matriz, recebidos ${nums.length - 4}.`;
    }
    const grid = [];
    let idx = 4;
    for (let i = 0; i < L; i++) {
      const row = [];
      for (let j = 0; j < C; j++) {
        row.push(nums[idx++]);
      }
      grid.push(row);
    }
    const res = computeRoboPath(L, C, A, B, grid);
    if (res.error) return `Erro: ${res.error}`;
    return `${res.finalRow} ${res.finalCol}`;
  }

  function solveTorneio(rawInput) {
    const chars = rawInput
      .toUpperCase()
      .replace(/[^VP]/g, '')
      .split('');
    if (chars.length < 6) {
      return 'Erro: informe 6 resultados usando V (vitória) ou P (derrota).';
    }
    const wins = chars.slice(0, 6).filter((ch) => ch === 'V').length;
    if (wins >= 5) return '1';
    if (wins >= 3) return '2';
    if (wins >= 1) return '3';
    return '-1';
  }

  /* ------------------------------------------------------------------------
     Global State
     ------------------------------------------------------------------------ */
  const state = {
    activeProblem: 'ogro',
    activeTab: 'simulator',
    passedProblems: new Set(JSON.parse(localStorage.getItem('maratona_passed') || '[]')),
    // Ogro
    ogroN: 3,
    ogroQuizActive: false,
    ogroQuizSecret: 0,
    // Robo
    roboL: 5,
    roboC: 6,
    roboStart: [1, 2],
    roboGrid: [],
    roboTool: 'toggle',
    roboPath: [],
    roboStepIndex: 0,
    roboTimer: null,
    // Torneio
    torneioMatches: ['V', 'V', 'P', 'P', 'P', 'V']
  };

  /* ------------------------------------------------------------------------
     Toast Helper & Clipboard
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  async function copyText(text, label = 'Copiado para a área de transferência!') {
    try {
      await navigator.clipboard.writeText(text);
      showToast(label);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast(label);
    }
  }

  /* ------------------------------------------------------------------------
     Theme Management
     ------------------------------------------------------------------------ */
  function initTheme() {
    const saved = localStorage.getItem('maratona_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', saved);

    document.getElementById('theme-toggle').addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme');
      const next = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('maratona_theme', next);
    });
  }

  /* ------------------------------------------------------------------------
     Navigation: Problem Switcher & Tabs
     ------------------------------------------------------------------------ */
  function updateProgressUI() {
    const count = state.passedProblems.size;
    document.getElementById('progress-text').textContent = `${count}/3 validados`;
    for (const id of Object.keys(PROBLEMS)) {
      const badge = document.getElementById(`status-${id}`);
      if (state.passedProblems.has(id)) {
        badge.textContent = '✓ Validado';
        badge.classList.add('passed');
      } else {
        badge.textContent = 'Pendente';
        badge.classList.remove('passed');
      }
    }
  }

  function selectProblem(id) {
    stopRoboPlayback();
    state.activeProblem = id;
    const prob = PROBLEMS[id];

    document.querySelectorAll('.problem-card').forEach((card) => {
      card.classList.toggle('active', card.dataset.problem === id);
    });

    document.getElementById('ws-kicker').textContent = prob.kicker;
    document.getElementById('ws-title').textContent = prob.title;

    document.querySelectorAll('.sim-view').forEach((v) => {
      v.classList.toggle('active', v.id === `sim-${id}`);
    });

    renderCodeTab(prob);
    renderTestsTab(prob);
  }

  function selectTab(tabName) {
    state.activeTab = tabName;
    document.querySelectorAll('.tab').forEach((btn) => {
      const active = btn.dataset.tab === tabName;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('.tab-panel').forEach((panel) => {
      panel.classList.toggle('active', panel.id === `panel-${tabName}`);
    });
  }

  /* ------------------------------------------------------------------------
     Syntax Highlighter (Lightweight C Tokenizer)
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function highlightC(source) {
    const escaped = escapeHtml(source);
    const pattern = /(\/\/[^\n]*)|(#\w+\s*&lt;[^&]+&gt;|#\w+)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\b(if|else|for|while|return|break|const|static)\b|\b(int|char|void)\b|\b(\d+)\b/g;

    return escaped.replace(pattern, (match, cmt, pre, str, kw, type, num) => {
      if (cmt) return `<span class="tok-cmt">${cmt}</span>`;
      if (pre) return `<span class="tok-pre">${pre}</span>`;
      if (str) return `<span class="tok-str">${str}</span>`;
      if (kw) return `<span class="tok-kw">${kw}</span>`;
      if (type) return `<span class="tok-type">${type}</span>`;
      if (num) return `<span class="tok-num">${num}</span>`;
      return match;
    });
  }

  function renderCodeTab(prob) {
    document.getElementById('code-filename').textContent = prob.filename;
    document.getElementById('code-content').innerHTML = highlightC(prob.code);
    document.getElementById('comp-time').textContent = prob.complexity.time;
    document.getElementById('comp-space').textContent = prob.complexity.space;
    document.getElementById('compile-cmd').textContent = prob.compileCmd;

    const fixesList = document.getElementById('code-fixes-list');
    fixesList.innerHTML = prob.fixes.map((f) => `<li>${escapeHtml(f)}</li>`).join('');
  }

  /* ------------------------------------------------------------------------
     Tests & Custom Runner Tab
     ------------------------------------------------------------------------ */
  function renderTestsTab(prob, results = null) {
    const list = document.getElementById('test-list');
    const summary = document.getElementById('test-summary-text');

    if (!results) {
      summary.textContent = `${prob.tests.length} casos prontos para validação (${prob.filename}).`;
    } else {
      const passed = results.filter((r) => r.pass).length;
      summary.textContent = `Resultado: ${passed}/${results.length} testes passaram com sucesso.`;
    }

    list.innerHTML = prob.tests
      .map((t, idx) => {
        const res = results ? results[idx] : null;
        const pillClass = res ? (res.pass ? 'pass' : 'fail') : '';
        const pillText = res ? (res.pass ? 'PASSOU' : 'FALHOU') : 'Pronto';
        return `
          <div class="test-item">
            <div class="test-item-top">
              <span class="test-name">${escapeHtml(t.name)}</span>
              <span class="test-pill ${pillClass}">${pillText}</span>
            </div>
            <div class="test-io-row">
              <div class="test-io-cell"><strong>Entrada (stdin)</strong>${escapeHtml(t.input)}</div>
              <div class="test-io-cell"><strong>Esperado${res ? ' / Obtido' : ''}</strong>${escapeHtml(t.expected)}${
                res && !res.pass ? `\n---\nObtido:\n${escapeHtml(res.actual)}` : ''
              }</div>
            </div>
          </div>
        `;
      })
      .join('');

    document.getElementById('custom-stdin').value = prob.defaultStdin;
    document.getElementById('custom-stdout').textContent = prob.solve(prob.defaultStdin);
  }

  function runAllTestsForActive() {
    const prob = PROBLEMS[state.activeProblem];
    const results = prob.tests.map((t) => {
      const actual = prob.solve(t.input).trim();
      const expected = t.expected.trim();
      return { pass: actual === expected, actual };
    });

    renderTestsTab(prob, results);
    const allPassed = results.every((r) => r.pass);
    if (allPassed) {
      state.passedProblems.add(prob.id);
      localStorage.setItem('maratona_passed', JSON.stringify([...state.passedProblems]));
      updateProgressUI();
      showToast(`Todos os ${results.length} testes de ${prob.filename} passaram!`);
    } else {
      showToast('Alguns testes falharam. Verifique os detalhes.');
    }
  }

  /* ------------------------------------------------------------------------
     SIMULATOR 1: OGRO
     ------------------------------------------------------------------------ */
  function renderOgroFingers(containerId, count) {
    const el = document.getElementById(containerId);
    el.innerHTML = '';
    for (let i = 0; i < 5; i++) {
      const f = document.createElement('div');
      f.className = `finger finger-${i} ${i < count ? 'up' : 'down'}`;
      el.appendChild(f);
    }
  }

  function updateOgroUI(n) {
    state.ogroN = n;
    const left = Math.min(5, n);
    const right = Math.max(0, n - 5);

    renderOgroFingers('ogro-left-fingers', left);
    renderOgroFingers('ogro-right-fingers', right);

    const leftCountEl = document.getElementById('ogro-left-count');
    const rightCountEl = document.getElementById('ogro-right-count');

    leftCountEl.textContent = left === 0 ? '0 dedos (*)' : `${left} ${left === 1 ? 'dedo' : 'dedos'}`;
    leftCountEl.classList.toggle('closed', left === 0);

    rightCountEl.textContent = right === 0 ? '0 dedos (*)' : `${right} ${right === 1 ? 'dedo' : 'dedos'}`;
    rightCountEl.classList.toggle('closed', right === 0);

    document.getElementById('ogro-range').value = String(n);
    document.getElementById('ogro-value-display').textContent = state.ogroQuizActive ? '?' : String(n);
    document.getElementById('ogro-stdout').textContent = state.ogroQuizActive ? 'Modo Quiz ativo...\nDescubra N!' : solveOgro(String(n));

    document.querySelectorAll('#ogro-quick-numbers .num-btn').forEach((btn) => {
      btn.classList.toggle('active', !state.ogroQuizActive && Number(btn.dataset.n) === n);
    });

    const activeBranch = n === 0 ? 'zero' : n <= 5 ? 'le5' : 'gt5';
    document.querySelectorAll('#ogro-logic-steps li').forEach((li) => {
      li.classList.toggle('active-branch', !state.ogroQuizActive && li.dataset.branch === activeBranch);
    });
  }

  function startOgroQuizRound() {
    state.ogroQuizActive = true;
    state.ogroQuizSecret = Math.floor(Math.random() * 11);
    const banner = document.getElementById('ogro-quiz-banner');
    const optionsEl = document.getElementById('ogro-quiz-options');
    const feedback = document.getElementById('ogro-quiz-feedback');

    banner.classList.remove('hidden');
    feedback.textContent = '';

    // Build 4 distinct choices including secret
    const set = new Set([state.ogroQuizSecret]);
    while (set.size < 4) {
      set.add(Math.floor(Math.random() * 11));
    }
    const choices = [...set].sort((a, b) => a - b);

    optionsEl.innerHTML = '';
    choices.forEach((choice) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-ghost btn-sm';
      btn.textContent = String(choice);
      btn.addEventListener('click', () => {
        if (choice === state.ogroQuizSecret) {
          feedback.textContent = `✅ Correto! O Ogro mostrou ${state.ogroQuizSecret}.`;
          feedback.style.color = 'var(--emerald)';
          setTimeout(() => {
            if (state.ogroQuizActive) startOgroQuizRound();
          }, 1050);
        } else {
          feedback.textContent = `❌ Quase! Tente contar novamente os dedos levantados.`;
          feedback.style.color = 'var(--rose)';
        }
      });
      optionsEl.appendChild(btn);
    });

    updateOgroUI(state.ogroQuizSecret);
  }

  function initOgroSimulator() {
    const quickWrap = document.getElementById('ogro-quick-numbers');
    for (let i = 0; i <= 10; i++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'num-btn';
      btn.dataset.n = String(i);
      btn.textContent = String(i);
      btn.addEventListener('click', () => {
        exitOgroQuiz();
        updateOgroUI(i);
      });
      quickWrap.appendChild(btn);
    }

    document.getElementById('ogro-range').addEventListener('input', (e) => {
      exitOgroQuiz();
      updateOgroUI(Number(e.target.value));
    });

    document.getElementById('ogro-random-btn').addEventListener('click', () => {
      exitOgroQuiz();
      const next = Math.floor(Math.random() * 11);
      updateOgroUI(next);
    });

    document.getElementById('ogro-quiz-btn').addEventListener('click', () => {
      if (state.ogroQuizActive) {
        exitOgroQuiz();
        updateOgroUI(state.ogroN);
      } else {
        document.getElementById('ogro-quiz-btn').textContent = 'Sair do Quiz';
        startOgroQuizRound();
      }
    });

    updateOgroUI(3);
  }

  function exitOgroQuiz() {
    if (!state.ogroQuizActive) return;
    state.ogroQuizActive = false;
    document.getElementById('ogro-quiz-banner').classList.add('hidden');
    document.getElementById('ogro-quiz-btn').textContent = 'Modo Quiz';
  }

  /* ------------------------------------------------------------------------
     SIMULATOR 2: ROBÔ
     ------------------------------------------------------------------------ */
  const ROBO_PRESETS = {
    obi: {
      L: 5, C: 6, start: [1, 2],
      grid: [
        [0, 1, 1, 0, 0, 0],
        [0, 0, 1, 0, 0, 0],
        [0, 0, 1, 1, 1, 0],
        [0, 0, 0, 0, 1, 0],
        [0, 0, 0, 0, 1, 1]
      ]
    },
    spiral: {
      L: 6, C: 6, start: [1, 1],
      grid: [
        [1, 1, 1, 1, 1, 1],
        [0, 0, 0, 0, 0, 1],
        [0, 1, 1, 1, 0, 1],
        [0, 1, 0, 1, 0, 1],
        [0, 1, 0, 0, 0, 1],
        [0, 1, 1, 1, 1, 1]
      ]
    },
    zigzag: {
      L: 5, C: 7, start: [1, 1],
      grid: [
        [1, 1, 0, 0, 1, 1, 1],
        [0, 1, 0, 0, 1, 0, 1],
        [0, 1, 1, 1, 1, 0, 1],
        [0, 0, 0, 0, 0, 0, 1],
        [0, 0, 0, 0, 1, 1, 1]
      ]
    },
    single: {
      L: 4, C: 4, start: [2, 3],
      grid: [
        [0, 0, 0, 0],
        [0, 0, 1, 0],
        [0, 0, 0, 0],
        [0, 0, 0, 0]
      ]
    }
  };

  function stopRoboPlayback() {
    if (state.roboTimer) {
      clearInterval(state.roboTimer);
      state.roboTimer = null;
    }
    const playBtn = document.getElementById('robo-play-btn');
    if (playBtn) playBtn.textContent = '▶ Simular';
  }

  function loadRoboPreset(name) {
    stopRoboPlayback();
    const p = ROBO_PRESETS[name] || ROBO_PRESETS.obi;
    state.roboL = p.L;
    state.roboC = p.C;
    state.roboStart = [...p.start];
    state.roboGrid = p.grid.map((row) => [...row]);
    document.getElementById('robo-rows').value = String(p.L);
    document.getElementById('robo-cols').value = String(p.C);
    recalcRoboPath();
  }

  function recalcRoboPath() {
    stopRoboPlayback();
    const [sr, sc] = state.roboStart;
    // Ensure start cell is black (1)
    if (state.roboGrid[sr - 1] && state.roboGrid[sr - 1][sc - 1] !== undefined) {
      state.roboGrid[sr - 1][sc - 1] = 1;
    }
    const result = computeRoboPath(state.roboL, state.roboC, sr, sc, state.roboGrid);
    state.roboPath = result.path;
    state.roboStepIndex = 0;
    renderRoboGrid();
    updateRoboTelemetry();
  }

  function renderRoboGrid() {
    const gridEl = document.getElementById('robo-grid');
    gridEl.style.gridTemplateColumns = `repeat(${state.roboC}, auto)`;
    gridEl.innerHTML = '';

    const visitedSet = new Map();
    for (let k = 0; k <= state.roboStepIndex && k < state.roboPath.length; k++) {
      const [pr, pc] = state.roboPath[k];
      visitedSet.set(`${pr},${pc}`, k);
    }

    const curPos = state.roboPath[state.roboStepIndex] || [state.roboStart[0] - 1, state.roboStart[1] - 1];

    for (let r = 0; r < state.roboL; r++) {
      for (let c = 0; c < state.roboC; c++) {
        const cell = document.createElement('button');
        cell.type = 'button';
        const val = state.roboGrid[r][c];
        const key = `${r},${c}`;
        const isStart = r === state.roboStart[0] - 1 && c === state.roboStart[1] - 1;
        const isRobot = curPos[0] === r && curPos[1] === c;
        const stepNum = visitedSet.get(key);

        let cls = `robo-cell tile-${val}`;
        if (isStart) cls += ' start-cell';
        if (stepNum !== undefined && !isRobot) cls += ' visited';
        if (isRobot) cls += ' robot-here';

        cell.className = cls;
        cell.title = `Linha ${r + 1}, Coluna ${c + 1} (${val === 1 ? 'Preto' : 'Branco'})`;
        cell.textContent = isRobot ? '🤖' : stepNum !== undefined ? String(stepNum) : String(val);

        cell.addEventListener('click', () => {
          if (state.roboTool === 'start') {
            state.roboStart = [r + 1, c + 1];
            state.roboGrid[r][c] = 1;
          } else {
            if (isStart) {
              showToast('O ponto inicial (A, B) precisa permanecer preto (1).');
              return;
            }
            state.roboGrid[r][c] = val === 1 ? 0 : 1;
          }
          recalcRoboPath();
        });

        gridEl.appendChild(cell);
      }
    }
  }

  function updateRoboTelemetry() {
    const [sr, sc] = state.roboStart;
    const cur = state.roboPath[state.roboStepIndex] || [sr - 1, sc - 1];
    const last = state.roboPath[state.roboPath.length - 1] || [sr - 1, sc - 1];
    const finished = state.roboStepIndex >= state.roboPath.length - 1;

    document.getElementById('robo-start-pos').textContent = `(${sr}, ${sc})`;
    document.getElementById('robo-cur-pos').textContent = `(${cur[0] + 1}, ${cur[1] + 1})`;
    document.getElementById('robo-steps-count').textContent = `${state.roboStepIndex} / ${Math.max(0, state.roboPath.length - 1)}`;
    document.getElementById('robo-final-out').textContent = finished ? `${last[0] + 1} ${last[1] + 1}` : 'Em curso...';

    const lines = [
      `${state.roboL} ${state.roboC}`,
      `${sr} ${sc}`,
      ...state.roboGrid.map((row) => row.join(' '))
    ];
    document.getElementById('robo-stdin-preview').textContent = lines.join('\n');
  }

  function stepRoboForward() {
    if (state.roboStepIndex < state.roboPath.length - 1) {
      state.roboStepIndex++;
      renderRoboGrid();
      updateRoboTelemetry();
      return true;
    }
    return false;
  }

  function resizeRoboGrid(newL, newC) {
    const L = Math.max(2, Math.min(10, newL));
    const C = Math.max(2, Math.min(10, newC));
    const nextGrid = Array.from({ length: L }, (_, r) =>
      Array.from({ length: C }, (_, c) => (state.roboGrid[r] && state.roboGrid[r][c] ? 1 : 0))
    );
    state.roboL = L;
    state.roboC = C;
    state.roboStart = [Math.min(state.roboStart[0], L), Math.min(state.roboStart[1], C)];
    state.roboGrid = nextGrid;
    recalcRoboPath();
  }

  function initRoboSimulator() {
    document.getElementById('robo-preset').addEventListener('change', (e) => {
      loadRoboPreset(e.target.value);
    });

    document.getElementById('robo-clear-btn').addEventListener('click', () => {
      state.roboGrid = Array.from({ length: state.roboL }, () => Array(state.roboC).fill(0));
      state.roboGrid[state.roboStart[0] - 1][state.roboStart[1] - 1] = 1;
      recalcRoboPath();
    });

    document.querySelectorAll('.tool-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        state.roboTool = chip.dataset.tool;
        document.querySelectorAll('.tool-chip').forEach((c) => c.classList.toggle('active', c === chip));
      });
    });

    document.getElementById('robo-rows').addEventListener('change', (e) => {
      resizeRoboGrid(Number(e.target.value), state.roboC);
    });
    document.getElementById('robo-cols').addEventListener('change', (e) => {
      resizeRoboGrid(state.roboL, Number(e.target.value));
    });

    document.getElementById('robo-play-btn').addEventListener('click', () => {
      if (state.roboTimer) {
        stopRoboPlayback();
        return;
      }
      if (state.roboStepIndex >= state.roboPath.length - 1) {
        state.roboStepIndex = 0;
        renderRoboGrid();
        updateRoboTelemetry();
      }
      const speedVal = Number(document.getElementById('robo-speed').value);
      const delay = 900 - speedVal; // Higher slider = faster
      document.getElementById('robo-play-btn').textContent = '⏸ Pausar';
      state.roboTimer = setInterval(() => {
        const moved = stepRoboForward();
        if (!moved) {
          stopRoboPlayback();
          const last = state.roboPath[state.roboPath.length - 1];
          showToast(`Robô parou na posição (${last[0] + 1}, ${last[1] + 1})!`);
        }
      }, delay);
    });

    document.getElementById('robo-step-btn').addEventListener('click', () => {
      stopRoboPlayback();
      if (!stepRoboForward()) {
        showToast('O robô já chegou ao destino final.');
      }
    });

    document.getElementById('robo-reset-btn').addEventListener('click', () => {
      stopRoboPlayback();
      state.roboStepIndex = 0;
      renderRoboGrid();
      updateRoboTelemetry();
    });

    loadRoboPreset('obi');
  }

  /* ------------------------------------------------------------------------
     SIMULATOR 3: TORNEIO DE TÊNIS
     ------------------------------------------------------------------------ */
  function updateTorneioUI() {
    const container = document.getElementById('torneio-matches');
    container.innerHTML = '';

    state.torneioMatches.forEach((res, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `match-btn ${res === 'V' ? 'win' : 'loss'}`;
      btn.innerHTML = `
        <span class="match-num">Jogo ${idx + 1}</span>
        <span class="match-letter">${res}</span>
        <span class="match-label">${res === 'V' ? 'Vitória' : 'Derrota'}</span>
      `;
      btn.addEventListener('click', () => {
        state.torneioMatches[idx] = res === 'V' ? 'P' : 'V';
        updateTorneioUI();
      });
      container.appendChild(btn);
    });

    const wins = state.torneioMatches.filter((m) => m === 'V').length;
    const losses = 6 - wins;
    const stdinStr = state.torneioMatches.join('\n');
    const out = solveTorneio(stdinStr);

    document.getElementById('torneio-stdin').textContent = stdinStr;
    document.getElementById('torneio-stdout').textContent = out;
    document.getElementById('torneio-winrate').textContent = `${Math.round((wins / 6) * 100)}%`;
    document.getElementById('torneio-score-sub').textContent = `${wins}V · ${losses}P`;

    const badge = document.getElementById('torneio-group-badge');
    const title = document.getElementById('torneio-result-title');
    const desc = document.getElementById('torneio-result-desc');

    badge.className = 'class-badge';
    if (out === '1') {
      badge.classList.add('tier-1');
      badge.textContent = 'Grupo 1';
      title.textContent = 'Classificado para o Grupo 1 (Elite)';
      desc.textContent = 'Desempenho excelente! Com 5 ou 6 vitórias, o atleta garante vaga no grupo principal.';
    } else if (out === '2') {
      badge.classList.add('tier-2');
      badge.textContent = 'Grupo 2';
      title.textContent = 'Classificado para o Grupo 2';
      desc.textContent = 'Com 3 ou 4 vitórias, o jogador integra o segundo nível de treinamento.';
    } else if (out === '3') {
      badge.classList.add('tier-3');
      badge.textContent = 'Grupo 3';
      title.textContent = 'Classificado para o Grupo 3';
      desc.textContent = 'Com 1 ou 2 vitórias, o jogador entra no grupo de desenvolvimento.';
    } else {
      badge.classList.add('tier-elim');
      badge.textContent = 'Eliminado';
      title.textContent = 'Não classificado (Saída: -1)';
      desc.textContent = 'Sem nenhuma vitória nas 6 partidas, o atleta não foi convidado para os treinamentos.';
    }

    document.querySelectorAll('.tier-step').forEach((step) => {
      step.classList.toggle('active', step.dataset.tier === out);
    });
  }

  function initTorneioSimulator() {
    document.getElementById('torneio-random-btn').addEventListener('click', () => {
      state.torneioMatches = Array.from({ length: 6 }, () => (Math.random() < 0.5 ? 'V' : 'P'));
      updateTorneioUI();
    });

    document.getElementById('torneio-reset-btn').addEventListener('click', () => {
      state.torneioMatches = ['P', 'P', 'P', 'P', 'P', 'P'];
      updateTorneioUI();
    });

    document.querySelectorAll('[data-torneio-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.torneioMatches = btn.dataset.torneioPreset.split('');
        updateTorneioUI();
      });
    });

    updateTorneioUI();
  }

  /* ------------------------------------------------------------------------
     Global Event Wiring & Boot
     ------------------------------------------------------------------------ */
  function initGlobalEvents() {
    document.querySelectorAll('.problem-card').forEach((card) => {
      card.addEventListener('click', () => selectProblem(card.dataset.problem));
    });

    document.querySelectorAll('.tab').forEach((tab) => {
      tab.addEventListener('click', () => selectTab(tab.dataset.tab));
    });

    document.querySelectorAll('[data-copy-target]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.dataset.copyTarget);
        if (target) copyText(target.textContent);
      });
    });

    document.getElementById('copy-code-btn').addEventListener('click', () => {
      const prob = PROBLEMS[state.activeProblem];
      copyText(prob.code, `${prob.filename} copiado!`);
    });

    document.getElementById('download-code-btn').addEventListener('click', () => {
      const prob = PROBLEMS[state.activeProblem];
      const blob = new Blob([prob.code], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = prob.filename;
      a.click();
      URL.revokeObjectURL(url);
      showToast(`Download de ${prob.filename} iniciado!`);
    });

    document.getElementById('run-tests-btn').addEventListener('click', runAllTestsForActive);

    document.getElementById('run-custom-btn').addEventListener('click', () => {
      const prob = PROBLEMS[state.activeProblem];
      const input = document.getElementById('custom-stdin').value;
      document.getElementById('custom-stdout').textContent = prob.solve(input);
      showToast('Entrada personalizada executada!');
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initGlobalEvents();
    initOgroSimulator();
    initRoboSimulator();
    initTorneioSimulator();
    updateProgressUI();
    selectProblem('ogro');
  });
})();
