'use strict';
/* ============================================================
   buque.py — um buquê de código pra Rebeca 🌷
   chuva acorda as flores, o sol chama, o arco-íris comemora
   e 365 comentários de amor, um pra cada dia do nosso ano.
   ============================================================ */

/* ---------------- os 365 comentários ---------------- */
const INICIOS = [
  'Te amo pelo seu sorriso, que arruma qualquer dia meu.',
  'Te amo pela sua risada, meu som favorito no mundo.',
  'Te amo pelo seu abraço, que é meu lugar seguro.',
  'Te amo pela sua voz, que me acalma até nos dias ruins.',
  'Te amo pelo seu olhar, que me entende sem eu falar nada.',
  'Te amo pela sua mão na minha, simples e perfeita.',
  'Te amo pelo seu cheiro, que virou cheiro de casa pra mim.',
  'Te amo pela sua companhia, até no silêncio ela é boa.',
  'Te amo pelo seu carinho, que nunca vem pela metade.',
  'Te amo pela sua paciência comigo, que é gigante.',
  'Te amo pela sua força, que me inspira todo dia.',
  'Te amo pela sua doçura, que derrete meu coração durão.',
  'Te amo pelo seu jeito de cuidar de mim sem eu pedir.',
  'Te amo pelas suas mensagens, que salvam meu dia do nada.',
  'Te amo pelo seu bom dia, que já começa meu dia certo.',
  'Te amo pelo seu boa noite, que fecha meu dia em paz.',
  'Te amo quando você ri das minhas piadas sem graça.',
  'Te amo quando você me olha do nada e sorri.',
  'Te amo quando você encosta em mim sem motivo.',
  'Te amo quando você me conta seu dia inteiro.',
  'Te amo quando você acredita em mim mais que eu mesmo.',
  'Te amo quando você me abraça forte e não solta.',
  'Te amo quando você fica boba comigo, sem vergonha.',
  'Te amo quando você me chama do seu jeitinho.',
  'Obrigado por ficar, mesmo nos dias difíceis.',
  'Obrigado por me escolher todos os dias.',
  'Obrigado por transformar o comum em especial.',
  'Obrigado por ser meu porto e minha aventura ao mesmo tempo.',
  'Você é a melhor parte da minha rotina.',
  'Você é meu pensamento favorito antes de dormir.',
  'Você é a razão de eu querer ser melhor.',
  'Você fez meu coração virar casa.',
];
const MEIOS = [
  'Com você, até um dia comum vira memória boa.',
  'Do seu lado, o tempo passa voando e eu nem percebo.',
  'Você deixa tudo mais leve só de estar perto.',
  'Meu lugar favorito no mundo é do seu lado.',
  'Você é meu acaso mais bonito.',
  'Cada dia com você vale por mil.',
  'Você me faz rir até quando eu quero chorar.',
  'Seu amor é meu combustível pra tudo.',
  'Você enxerga em mim o que nem eu via.',
  'Com você eu aprendi o que é amar de verdade.',
  'Você é meu sol em dia nublado.',
  'Seu carinho cura o que o mundo machuca.',
  'Você é a calma que meu coração procurava.',
  'Ao seu lado, eu sou minha melhor versão.',
  'Você transformou minha vida sem nem perceber.',
  'Meu coração bate no seu ritmo.',
  'Você é meu presente de todo dia, não só de data especial.',
  'Com você, qualquer lugar vira o melhor lugar.',
  'Você é a história que eu quero contar pra sempre.',
  'Seu sorriso é meu remédio pra qualquer tristeza.',
  'Você me completa de um jeito que eu nem sabia que faltava.',
  'Amar você é a coisa mais fácil que eu já fiz.',
  'Você é meu para sempre disfarçado de todo dia.',
  'Do seu lado, até o futuro dá menos medo.',
  'Você é a luz que acendeu tudo em mim.',
  'Seu amor me faz querer conquistar o mundo por nós.',
  'Você é meu lar, independente do endereço.',
  'Cada risada sua é um tesouro que eu guardo.',
  'Você faz meu coração fazer festa só de aparecer.',
  'Com você, eu entendi o sentido de "nós".',
  'Você é a flor mais bonita do meu jardim.',
  'Seu abraço é onde meu mundo se ajeita.',
];
const FECHOS = [
  'Pra sempre, viu?', 'Te amo, Rebeca. ❤️', 'Hoje, amanhã e sempre.',
  'Você é meu tudo.', 'Não troco você por nada.', 'Meu coração é seu.',
  'Que venham mil anos assim.', 'Você + eu = pra sempre.',
  'Te amo mais que ontem.', 'E menos que amanhã.',
  'Você é meu amor todinho.', 'Obrigado por existir.',
  'Meu amor por você só cresce.', 'Você é meu destino favorito.',
  'Te amo sem medida.', 'Pra toda a vida, amor.',
  'Você é minha escolha diária.', 'Eternamente seu, Carlos.',
];
const ESPECIAIS = {
  1:   'Dia um do nosso para sempre — e eu já sabia que era você. Te amo, Rebeca. ❤️',
  7:   'Uma semana de nós e meu coração já tinha certeza: é você.',
  30:  'Um mês ao seu lado e eu já não imaginava a vida sem você.',
  50:  'Cinquenta dias te amando e cada um valeu ouro.',
  100: 'Cem dias de nós! Se eu pudesse, te dava cem buquês hoje.',
  150: 'Cento e cinquenta dias e meu amor só aprendeu a crescer.',
  200: 'Duzentos dias do seu lado: a melhor decisão da minha vida.',
  250: 'Duzentos e cinquenta dias e você continua sendo meu lugar favorito.',
  300: 'Trezentos dias te amando — e eu faria tudo de novo, do mesmo jeito.',
  364: 'Amanhã faz um ano... e eu te amo mais do que no primeiro dia.',
  365: '365 dias, 365 motivos, um só coração: o meu, que é seu. Feliz 1 ano, Rebeca! 🌷❤️',
};

function rngSemeado(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function gerarComentarios() {
  const rand = rngSemeado(30122025); // a data em que tudo começou ❤️
  const usados = new Set(Object.values(ESPECIAIS));
  const lista = [];
  while (lista.length < 365) {
    const a = INICIOS[Math.floor(rand() * INICIOS.length)];
    const b = MEIOS[Math.floor(rand() * MEIOS.length)];
    const c = FECHOS[Math.floor(rand() * FECHOS.length)];
    const texto = `${a} ${b} ${c}`;
    if (usados.has(texto)) continue;
    usados.add(texto);
    lista.push(texto);
  }
  for (const [dia, texto] of Object.entries(ESPECIAIS)) lista[Number(dia) - 1] = texto;
  return lista;
}
const COMENTARIOS = gerarComentarios();

const CARTA = [
  'Rebeca, meu amor,',
  'Hoje faz um ano que a minha vida ficou mais bonita. Um ano do seu sorriso arrumando meus dias, da sua risada sendo meu som favorito e do seu abraço sendo meu lugar seguro.',
  'Eu queria muito te entregar um buquê de verdade hoje, daqueles bem grandes, com tulipas de todas as cores. Mas a grana tá curta, amor — e eu não ia deixar nosso primeiro ano passar em branco por causa disso.',
  'Então eu fiz o que eu sei fazer: programei um buquê pra você. 🌷 Nele, a chuva acorda as flores, o sol chama cada pétala, o arco-íris comemora — e embaixo roda um código com 365 comentários de amor, um pra cada dia que eu te amei nesse ano. E olha a vantagem: esse buquê nunca murcha. Igualzinho ao meu amor por você.',
  'Obrigado por ficar, por me escolher todos os dias, por acreditar em mim e por transformar minha vida sem nem perceber. Você é meu lar, minha calma e minha melhor história.',
  'Feliz 1 ano de namoro, meu amor. Que venham muitos e muitos anos — e nos próximos, prometo, o buquê de verdade vem junto. Mas esse aqui, o de código, é só seu, pra sempre.',
  'Te amo. Hoje, amanhã e em todos os dias que vierem. ❤️',
];

function gerarTxt() {
  const linhas = [
    '🌷 UM BUQUÊ PRA VOCÊ, REBECA 🌷',
    '365 dias · 365 motivos · 1 ano de nós',
    '========================================',
    '',
    'from amor import rain, sunshine, rainbow, florescer',
    '',
    'rain()        # a chuva acorda as flores',
    'sunshine()    # o sol chama cada pétala',
    'rainbow()     # e o céu comemora junto',
    'florescer("Rebeca")',
    '',
    'for dia in range(1, 366):',
  ];
  COMENTARIOS.forEach((texto, i) => {
    linhas.push(`    # dia ${String(i + 1).padStart(3, '0')} — ${texto}`);
  });
  linhas.push(
    '    print("te amo, Rebeca ❤️")',
    '',
    '========================================',
    '💌 A CARTA',
    '========================================',
    '',
    ...CARTA.flatMap(p => [p, '']),
    '— Carlos ❤️',
    '',
    '(buquê de código feito com amor — esse nunca murcha 🌷)',
  );
  return linhas.join('\n');
}

/* ---------------- o buquê ASCII ---------------- */
const canvas = document.getElementById('buque');
const ctx = canvas.getContext('2d');
let W = 0, H = 0, COLS = 52, ROWS = 34, CW = 10, CH = 14;

function ajustarCanvas() {
  const r = canvas.parentElement.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  W = r.width; H = r.height;
  canvas.width = Math.round(W * dpr);
  canvas.height = Math.round(H * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  CW = W / COLS;
  CH = CW * 1.32;
  ROWS = Math.max(24, Math.floor(H / CH));
  ctx.font = `bold ${Math.round(CH)}px "Courier New", monospace`;
  ctx.textBaseline = 'top';
}
window.addEventListener('resize', ajustarCanvas);

const FLORES = [
  { x: .50, y: .235, s: 1.30, cor: '#ff4d7e', clara: '#ff9ec0', escura: '#c9184a' },
  { x: .30, y: .26, s: 1.15, cor: '#ff7aa8', clara: '#ffc2d6', escura: '#e75480' },
  { x: .70, y: .26, s: 1.15, cor: '#ff5c5c', clara: '#ffb3a7', escura: '#d90429' },
  { x: .16, y: .36, s: 1.05, cor: '#c77dff', clara: '#e0aaff', escura: '#9d4edd' },
  { x: .84, y: .36, s: 1.05, cor: '#ff8fab', clara: '#ffd6e0', escura: '#fb6f92' },
  { x: .40, y: .34, s: 1.10, cor: '#ffb703', clara: '#ffe29a', escura: '#fb8500' },
  { x: .60, y: .34, s: 1.10, cor: '#ff7096', clara: '#ffc2d6', escura: '#ff477e' },
  { x: .25, y: .45, s: .95,  cor: '#ff9770', clara: '#ffd6ba', escura: '#f15bb5' },
  { x: .75, y: .45, s: .95,  cor: '#f15bb5', clara: '#ffc8dd', escura: '#c9184a' },
];
const MOLDES = [
  [' .@. ', ' @@@ ', ' @@@ ', '  V  '],
  ['\\@ @/', ' @@@ ', ' @@@ ', '  V  '],
  ['\\@*@/', '(@o@)', ' @@@ ', ' \\V/ '],
];
const estrelas = Array.from({ length: 70 }, () => ({
  x: Math.random(), y: Math.random() * .8, c: Math.random() < .25 ? '+' : '.',
  f: Math.random() * Math.PI * 2,
}));
const chuva = Array.from({ length: 110 }, () => ({
  x: Math.random(), y: Math.random(), v: .5 + Math.random() * .8,
  c: ['|', "'", ':', '¦'][Math.floor(Math.random() * 4)],
}));
const petalas = Array.from({ length: 46 }, () => novaPetala(true));
function novaPetala(espalhada) {
  return {
    x: Math.random(), y: espalhada ? Math.random() : -0.05,
    v: .018 + Math.random() * .035, f: Math.random() * Math.PI * 2,
    c: ['o', '*', '<3', '~', '♥'][Math.floor(Math.random() * 5)],
    cor: ['#ff8fab', '#ffb3cd', '#ff7096', '#ffd6e0'][Math.floor(Math.random() * 4)],
  };
}

let progresso = 0;       // 0..1 — quanto dos 365 já rolou
let explosaoAte = 0;     // corações extras no final
const clamp01 = v => Math.max(0, Math.min(1, v));
const suave = v => { v = clamp01(v); return v * v * (3 - 2 * v); };

function porCelula(gx, gy, ch, cor, alpha = 1) {
  if (alpha <= 0.01) return;
  ctx.globalAlpha = alpha;
  ctx.fillStyle = cor;
  ctx.fillText(ch, gx * CW, gy * CH);
  ctx.globalAlpha = 1;
}

function desenhar(t) {
  const p = progresso;
  const abertura = suave((p - 0.04) / 0.34);
  const chuvaForca = p < 0.16 ? 1 - suave(p / 0.16) : 0;
  const solForca = suave((p - 0.06) / 0.16);
  const arcoForca = suave((p - 0.14) / 0.22);

  const fundo = ctx.createLinearGradient(0, 0, 0, H);
  fundo.addColorStop(0, '#241031');
  fundo.addColorStop(.55, '#33143d');
  fundo.addColorStop(1, '#1c0b26');
  ctx.fillStyle = fundo;
  ctx.fillRect(0, 0, W, H);

  for (const e of estrelas) {
    const brilho = .25 + .55 * Math.abs(Math.sin(t * .001 + e.f));
    porCelula(e.x * COLS, e.y * ROWS, e.c, '#ffe9f3', brilho * (1 - solForca * .5));
  }

  /* arco-íris de caracteres */
  if (arcoForca > 0) {
    const cores = ['#ff5c5c', '#ff9f45', '#ffd166', '#7bd88a', '#5cc8ff', '#c77dff'];
    const cx = COLS / 2, cy = ROWS * .86;
    cores.forEach((cor, i) => {
      const raio = COLS * (.46 - i * .028);
      for (let a = Math.PI; a <= Math.PI * 2; a += .045) {
        const gx = cx + Math.cos(a) * raio;
        const gy = cy + Math.sin(a) * raio * (CH / CW) * .62;
        if (gy < ROWS * .06) continue;
        porCelula(gx, gy, '~', cor, arcoForca * .8);
      }
    });
  }

  /* sol */
  if (solForca > 0) {
    const sx = COLS * .88, sy = ROWS * .14;
    const raios = ['-', '\\', '|', '/', '-', '\\', '|', '/'];
    raios.forEach((c, i) => {
      const a = (i / raios.length) * Math.PI * 2 + Math.sin(t * .0006) * .15;
      porCelula(sx + Math.cos(a) * 3.4, sy + Math.sin(a) * 2.2, c, '#ffd166', solForca);
    });
    porCelula(sx - .5, sy - .5, '@', '#ffe29a', solForca);
    porCelula(sx + .5, sy - .5, '@', '#ffd166', solForca);
    porCelula(sx - .5, sy + .5, '@', '#ffd166', solForca);
    porCelula(sx + .5, sy + .5, '@', '#ffe29a', solForca);
  }

  const cx = COLS / 2;
  const amarraY = ROWS * .70;

  /* caules convergindo pro laço */
  FLORES.forEach((f, i) => {
    const balanco = Math.sin(t * .0011 + i * 1.7) * .45 * abertura;
    const hx = f.x * COLS + balanco, hy = f.y * ROWS + 3.2 * f.s;
    f._hx = hx; f._hy = f.y * ROWS;
    const passos = 26;
    for (let s = 0; s <= passos; s++) {
      const u = s / passos;
      const gx = hx + (cx - hx) * u * u;
      const gy = hy + (amarraY - hy) * u;
      porCelula(gx, gy, '|', u < .5 ? '#57a773' : '#3d7a52', .95);
      if (s === 11) porCelula(gx - 1.1, gy, '{', '#7bd88a', .9);
      if (s === 16) porCelula(gx + 1.1, gy, '}', '#57a773', .9);
    }
  });

  /* papel do buquê */
  const topoPapel = ROWS * .665, basePapel = ROWS * .94;
  for (let gy = topoPapel; gy <= basePapel; gy += .92) {
    const u = (gy - topoPapel) / (basePapel - topoPapel);
    const meia = COLS * (0.27 - 0.16 * u);
    for (let gx = cx - meia; gx <= cx + meia; gx += .92) {
      const borda = Math.abs(gx - cx) > meia - 1.1 || gy < topoPapel + .95;
      const padrao = ['#', '%', '/'][(Math.floor(gx) + Math.floor(gy)) % 3];
      porCelula(gx, gy, borda ? '=' : padrao, borda ? '#e75480' : ['#ffd6e0', '#ffc2d6', '#fff0f3'][(Math.floor(gx * 2) + Math.floor(gy)) % 3], .96);
    }
  }
  /* laço */
  const laco = ['\\   /', ' >X< ', '/   \\'];
  laco.forEach((linha, dy) => {
    [...linha].forEach((c, dx) => {
      if (c !== ' ') porCelula(cx - 2.5 + dx, amarraY - 1 + dy, c, '#ff477e');
    });
  });
  porCelula(cx - 1, amarraY + 2.2, '|', '#ff7096');
  porCelula(cx + 1, amarraY + 2.2, '|', '#ff7096');

  /* cabeças das tulipas */
  const molde = MOLDES[abertura < .38 ? 0 : abertura < .78 ? 1 : 2];
  FLORES.forEach((f, i) => {
    const escala = f.s * (0.95 + 0.65 * abertura);
    const cresce = suave((p * 1.6 - i * .05));
    const s = escala * Math.max(.25, cresce);
    molde.forEach((linha, dy) => {
      [...linha].forEach((c, dx) => {
        if (c === ' ') return;
        const cor = c === '@' ? f.cor : c === 'V' ? '#3d7a52'
          : c === 'o' ? '#ffe29a' : f.clara;
        porCelula(f._hx + (dx - 2) * s, f._hy + dy * s, c, cor);
      });
    });
    if (abertura > .8 && Math.sin(t * .004 + i * 2.4) > .55) {
      porCelula(f._hx + 2.6 * s, f._hy - .6, '+', '#ffe29a', .9);
    }
  });

  /* chuva que acorda as flores */
  if (chuvaForca > 0) {
    for (const g of chuva) {
      g.y += g.v * .012;
      if (g.y > 1) { g.y = -0.03; g.x = Math.random(); }
      porCelula(g.x * COLS, g.y * ROWS, g.c, '#a8d8ff', chuvaForca * .85);
    }
  }

  /* pétalas e corações caindo */
  const festa = t < explosaoAte;
  const visiveis = Math.floor(petalas.length * clamp01(.15 + p) * (festa ? 1 : .85));
  petalas.forEach((pt, i) => {
    pt.y += pt.v * (festa ? 1.7 : 1) * .06;
    pt.x += Math.sin(t * .0016 + pt.f) * .0009;
    if (pt.y > 1.05) Object.assign(pt, novaPetala(false));
    if (i < visiveis) porCelula(pt.x * COLS, pt.y * ROWS, pt.c, pt.cor, .9);
  });
}

let ultimoFrame = 0;
function loop(t) {
  requestAnimationFrame(loop);
  if (t - ultimoFrame < 33) return; // ~30fps: leve no celular
  ultimoFrame = t;
  desenhar(t);
}

/* ---------------- o código andando ---------------- */
const codigoEl = document.getElementById('codigo');
const contadorEl = document.getElementById('contador');
const fillEl = document.getElementById('progresso-fill');
const INTRO = [
  { html: '<span class="com"># buque.py — pra Rebeca, com amor (e sem um real no bolso)</span>' },
  { html: '<span class="kw">from</span> amor <span class="kw">import</span> rain, sunshine, rainbow, florescer' },
  { html: '' },
  { html: '<span class="kw">def</span> <span class="fn">main</span>():' },
  { html: '    <span class="fn">rain</span>()        <span class="com"># a chuva acorda as flores</span>' },
  { html: '    <span class="fn">sunshine</span>()    <span class="com"># o sol chama cada pétala</span>' },
  { html: '    <span class="fn">rainbow</span>()     <span class="com"># e o céu comemora junto</span>' },
  { html: '    <span class="fn">florescer</span>(<span class="str">"Rebeca"</span>)' },
  { html: '' },
  { html: '    <span class="kw">for</span> dia <span class="kw">in</span> <span class="fn">range</span>(<span class="num">1</span>, <span class="num">366</span>):' },
  { html: '        <span class="com"># um comentário pra cada dia nosso:</span>' },
];
const FECHO = [
  '        <span class="fn">print</span>(<span class="str">"te amo, Rebeca ❤️"</span>)',
  '    <span class="kw">return</span> <span class="str">"para sempre"</span>',
  '',
  '<span class="kw">if</span> __name__ == <span class="str">"__main__"</span>:',
  '    <span class="fn">main</span>()',
];

let dia = 0, rodando = false, rapido = false, timer = null, geracao = 0;

function rolar() { codigoEl.scrollTop = codigoEl.scrollHeight; }
function novaLinha(html, classe) {
  const div = document.createElement('div');
  if (classe) div.className = classe;
  div.innerHTML = html || '&nbsp;';
  codigoEl.appendChild(div);
  rolar();
  return div;
}
function atualizarContador() {
  contadorEl.textContent = `dia ${dia} de 365 ❤️`;
  fillEl.style.width = `${(dia / 365) * 100}%`;
  progresso = dia / 365;
}
const espera = ms => new Promise(r => { timer = setTimeout(r, ms); });

async function digitarIntro(gen) {
  for (const linha of INTRO) {
    if (gen !== geracao) return false;
    const div = novaLinha('', 'cursor');
    const tmp = document.createElement('div');
    tmp.innerHTML = linha.html;
    const texto = tmp.textContent;
    for (let i = 1; i <= texto.length; i++) {
      if (gen !== geracao) return false;
      div.textContent = texto.slice(0, i);
      rolar();
      await espera(rapido ? 2 : 11);
    }
    div.className = '';
    div.innerHTML = linha.html || '&nbsp;';
    await espera(rapido ? 30 : 190);
  }
  return true;
}

function linhaComentario(i) {
  return `        <span class="amor"># <b>dia ${String(i + 1).padStart(3, '0')}</b> — ${COMENTARIOS[i]}</span>`;
}

async function rodarComentarios(gen) {
  while (dia < 365) {
    if (gen !== geracao) return false;
    novaLinha(linhaComentario(dia));
    dia++;
    atualizarContador();
    await espera(rapido ? 34 : 105);
  }
  return true;
}

async function finalizar(gen) {
  for (const linha of FECHO) {
    if (gen !== geracao) return;
    novaLinha(linha);
    await espera(260);
  }
  explosaoAte = performance.now() + 4200;
  await espera(900);
  if (gen !== geracao) return;
  mostrarCarta();
}

async function comecar() {
  const gen = ++geracao;
  rodando = true;
  dia = 0; progresso = 0;
  codigoEl.innerHTML = '';
  atualizarContador();
  document.getElementById('carta-fundo').hidden = true;
  if (await digitarIntro(gen) && await rodarComentarios(gen)) finalizar(gen);
}

function pularProFinal() {
  const gen = ++geracao;
  codigoEl.innerHTML = '';
  INTRO.forEach(l => novaLinha(l.html));
  for (let i = 0; i < 365; i++) novaLinha(linhaComentario(i));
  dia = 365;
  atualizarContador();
  finalizar(gen);
}

function mostrarCarta() {
  const texto = document.getElementById('carta-texto');
  texto.innerHTML = CARTA.map(p => `<p>${p}</p>`).join('');
  document.getElementById('carta-fundo').hidden = false;
}

document.getElementById('btn-velocidade').addEventListener('click', e => {
  rapido = !rapido;
  e.currentTarget.textContent = rapido ? '🐢 devagarinho' : '⏩ acelerar';
});
document.getElementById('btn-pular').addEventListener('click', pularProFinal);
document.getElementById('btn-rever').addEventListener('click', comecar);
document.getElementById('btn-baixar').addEventListener('click', () => {
  const blob = new Blob([gerarTxt()], { type: 'text/plain;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'buque-pra-rebeca-365-dias.txt';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
});

/* ganchos de conferência (não aparecem pra ela) */
window.__buque = {
  pular: pularProFinal,
  estado: () => ({ dia, comentarios: COMENTARIOS.length, unicos: new Set(COMENTARIOS).size }),
  txt: gerarTxt,
};

ajustarCanvas();
requestAnimationFrame(loop);
comecar();
