<div align="center">

# 🏆 Maratona Studio — Desafios da OBI em C

**Soluções em C acompanhadas de uma interface web interativa com simuladores visuais, análise de complexidade e bateria de testes automatizada.**

![Linguagem C](https://img.shields.io/badge/C-00599C?style=for-the-badge&logo=c&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![OBI](https://img.shields.io/badge/OBI-Maratona%20de%20Programa%C3%A7%C3%A3o-6366F1?style=for-the-badge)

</div>

---

## 📖 Sobre o Projeto

Este repositório reúne soluções em **C** para problemas clássicos da **Olimpíada Brasileira de Informática (OBI)** e adiciona o **Maratona Studio** — uma interface web moderna (sem dependências externas de build) que permite visualizar o funcionamento de cada algoritmo passo a passo, testar entradas personalizadas e validar os resultados contra casos oficiais e de borda.

---

## ✨ Funcionalidades da Interface

- **🖐️ Simulador Visual — Ogro**
  - Animação dinâmica das duas mãos (0 a 10 dedos) com slider e seleção rápida.
  - Rastreamento ao vivo da ramificação lógica executada (`N == 0`, `1 ≤ N ≤ 5`, `N > 5`).
  - **Modo Quiz interativo** para adivinhar o número exibido nas mãos do Ogro.
- **🤖 Simulador de Grade — Robô**
  - Editor interativo de ladrilhos pretos (`1`) e brancos (`0`), escolha da posição inicial `(A, B)` e redimensionamento de grade (`L × C`).
  - Presets prontos (*Exemplo OBI*, *Espiral*, *Zigue-Zague*, *Ponto Único*).
  - Controles de reprodução (**Simular**, **Passo a Passo**, **Reiniciar** e **Velocidade**) com telemetria e gerador automático de `stdin` no formato da OBI.
- **🎾 Simulador de Placar — Torneio de Tênis**
  - Placar clicável das 6 partidas (`V` / `P`), cenários rápidos e simulação aleatória.
  - Classificação instantânea por grupo (`1`, `2`, `3` ou `-1`), taxa de vitórias e barra de faixas.
- **💻 Visualizador de Código C & Runner de Testes**
  - Código-fonte em C com destaque de sintaxe, botão de copiar e download direto do arquivo `.c`.
  - Bateria de testes automatizada com rastreamento de progresso salvo no navegador (`localStorage`).
  - **Runner personalizado** (`stdin` → `stdout`) e alternância entre **Tema Escuro / Claro**.

---

## 🧩 Desafios Incluídos

| Desafio | Arquivo | Edição OBI | Complexidade (Tempo / Espaço) | Descrição |
| :--- | :--- | :--- | :---: | :--- |
| **Ogro** | [`Ogro.c`](./Ogro.c) | OBI 2021 · Fase 1 | `O(1)` / `O(1)` | Exibe um número `N` (`0 ≤ N ≤ 10`) como dedos (`I`) em duas mãos, usando `*` para mão fechada. |
| **Robô** | [`Robo.c`](./Robo.c) | OBI 2013 · Fase 1 | `O(L × C)` / `O(L × C)` | Percorre uma trilha de ladrilhos pretos (`1`) a partir de `(A, B)` sem revisitar casas e informa a posição final. |
| **Torneio de Tênis** | [`torneio.c`](./torneio.c) | OBI 2021 · Fase 1 | `O(1)` / `O(1)` | Classifica um jogador nos grupos `1`, `2`, `3` ou `-1` (eliminado) conforme o número de vitórias em 6 jogos. |

---

## 🛠️ Melhorias Aplicadas nos Códigos em C

Durante a organização do repositório, pequenos bugs de casos de borda foram corrigidos nas soluções originais:

- **`Ogro.c`**: tratado o caso `N = 0` para imprimir `*\n*` corretamente e adicionada validação de entrada.
- **`Robo.c`**: movida a matriz `mapa[1002][1002]` para memória estática (evitando *stack overflow*), unificada a indexação `1-based` com `(A, B)` e adicionada marcação de ladrilhos visitados com condição de parada.
- **`torneio.c`**: ajustado `scanf(" %c", ...)` com espaço antes de `%c` para ignorar quebras de linha no buffer de entrada.

---

## 🚀 Como Executar

### 1. Abrir a Interface Web

Não é necessário instalar pacotes ou rodar build. Escolha uma das opções:

- **Direto no navegador:** abra o arquivo [`index.html`](./index.html) no seu navegador favorito.
- **Servidor local (recomendado):**
  ```bash
  # Com Python
  python -m http.server 8000
  ```
  Depois acesse `http://localhost:8000`.
- **GitHub Pages:** ative o GitHub Pages apontando para a branch `main` (`/ (root)`).

### 2. Compilar e Rodar as Soluções em C

Com o **GCC** instalado:

```bash
# Ogro
gcc Ogro.c -o ogro && ./ogro

# Robô
gcc Robo.c -o robo && ./robo

# Torneio de Tênis
gcc torneio.c -o torneio && ./torneio
```

<details>
<summary><strong>📌 Exemplos de Entrada e Saída</strong></summary>

#### Ogro (`Ogro.c`)
```text
Entrada:
7

Saída:
IIIII
II
```

#### Robô (`Robo.c`)
```text
Entrada:
5 6
1 2
0 1 1 0 0 0
0 0 1 0 0 0
0 0 1 1 1 0
0 0 0 0 1 0
0 0 0 0 1 1

Saída:
5 6
```

#### Torneio de Tênis (`torneio.c`)
```text
Entrada:
V
V
P
P
P
V

Saída:
2
```

</details>

---

## 📁 Estrutura do Repositório

```text
Maratona/
├── index.html          # Interface principal do Maratona Studio
├── css/
│   └── style.css       # Design system responsivo (temas escuro e claro)
├── js/
│   └── app.js          # Simuladores interativos, syntax highlighter e runner de testes
├── Ogro.c              # Solução em C — Ogro (OBI 2021)
├── Robo.c              # Solução em C — Robô (OBI 2013)
├── torneio.c           # Solução em C — Torneio de Tênis (OBI 2021)
└── README.md           # Documentação do projeto
```

---

## 📄 Licença

Projeto de uso livre para estudos de programação competitiva e preparação para a OBI.
