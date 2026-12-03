const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DB_FILE = path.join(__dirname, 'dados.json');

// ── Inicializa banco de dados se não existir
if (!fs.existsSync(DB_FILE)) {
  fs.writeFileSync(DB_FILE, JSON.stringify([], null, 2));
}

function lerDados() {
  try { return JSON.parse(fs.readFileSync(DB_FILE, 'utf8')); }
  catch { return []; }
}

function salvarDados(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ── GET todos os registros
app.get('/api/registros', (req, res) => {
  res.json(lerDados());
});

// ── POST nova retirada
app.post('/api/retirada', (req, res) => {
  const { nome, setor, radio, bateria, obs } = req.body;
  if (!nome || !setor || !radio || !bateria) {
    return res.status(400).json({ erro: 'Campos obrigatórios faltando.' });
  }
  const dados = lerDados();
  const emUso = dados.find(r => r.radio == radio && r.status === 'retirado');
  if (emUso) {
    return res.status(409).json({ erro: `Rádio ${radio} já está em uso por ${emUso.nome}.` });
  }
  const registro = {
    id: Date.now(),
    nome, setor, radio, bateria, obs: obs || '',
    status: 'retirado',
    dataRetirada: new Date().toISOString(),
    dataDevolucao: null,
    obsDevol: ''
  };
  dados.push(registro);
  salvarDados(dados);
  res.json({ ok: true, registro });
});

// ── POST devolução
app.post('/api/devolucao/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { obsDevol } = req.body;
  const dados = lerDados();
  const reg = dados.find(r => r.id === id);
  if (!reg) return res.status(404).json({ erro: 'Registro não encontrado.' });
  if (reg.status === 'devolvido') return res.status(400).json({ erro: 'Já devolvido.' });
  reg.status = 'devolvido';
  reg.dataDevolucao = new Date().toISOString();
  reg.obsDevol = obsDevol || '';
  salvarDados(dados);
  res.json({ ok: true, registro: reg });
});

// ── DELETE registro
app.delete('/api/registro/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const dados = lerDados().filter(r => r.id !== id);
  salvarDados(dados);
  res.json({ ok: true });
});

// ── DELETE todos
app.delete('/api/registros', (req, res) => {
  salvarDados([]);
  res.json({ ok: true });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log('');
  console.log('╔══════════════════════════════════════╗');
  console.log('║   SERVIDOR DE RÁDIOS - FILIAL 035    ║');
  console.log('╠══════════════════════════════════════╣');
  console.log(`║  Rodando em: http://localhost:${PORT}    ║`);
  console.log('║  Acesse pelo celular via IP da rede  ║');
  console.log('╚══════════════════════════════════════╝');
  console.log('');
});
