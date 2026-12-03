<div align="center">

# 📻 Controle de Rádios

**Retirada e devolução de rádios walk-talk por QR Code, com painel em tempo real para o CPD**

![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Open Source](https://img.shields.io/badge/100%25-open%20source-ff6633)

</div>

---

## 💡 O problema

Em uma filial de varejo, os rádios walk-talk eram controlados em uma **prancheta de papel**. Toda retirada exigia que o responsável fosse até o CPD, e a equipe precisava abrir a porta a cada assinatura. Não havia visão rápida de quem estava com qual rádio.

## ✨ A solução

Uma aplicação web leve, feita só com tecnologias **open source**, que roda em um PC da própria loja:

- 📱 **QR Code**: o encarregado escaneia e preenche a retirada pelo celular (nome, setor, nº do rádio, bateria e observação)
- ↩️ **Devolução** em poucos toques, com busca por nome ou número do rádio
- 📋 **Painel do CPD** com senha, contadores, filtros (todos, em uso, devolvidos), busca e atualização automática a cada 30 s
- 🚫 **Bloqueio de duplicidade**: o servidor recusa a retirada de um rádio que já está em uso
- 🌐 Funciona na **rede local**, sem banco de dados externo (dados em `dados.json`)

## 🖥️ Demonstração do sistema

### 📱 Retirada do rádio
Formulário acessado pelo celular através do QR Code, permitindo registrar a retirada de um rádio.

![Retirada do Rádio](docs/retirada-radio.png)

### ↩️ Devolução
Interface para localizar um rádio em uso e registrar sua devolução.

![Devolução](docs/devolucao.png)

### 🔐 Login do CPD
Tela de acesso ao painel administrativo.

![Login CPD](docs/login-cpd.png)

### 📊 Dashboard do CPD
Painel de acompanhamento das retiradas e devoluções, com indicadores, filtros e busca de registros.

![Dashboard CPD](docs/dashboard-cpd.png)

### 📷 QR Code de acesso
QR Code utilizado para acessar diretamente o formulário de retirada e devolução pelo celular.

![QR Code de acesso](docs/qrcode-acesso.png)

## 🧰 Stack

| Camada | Tecnologia |
|---|---|
| Front-end | HTML5, CSS3 e JavaScript puro (sem frameworks) |
| Back-end | Node.js + Express |
| Persistência | Arquivo JSON |
| QR Code | [qrcodejs](https://github.com/davidshimjs/qrcodejs) (MIT) |

## 🗂️ Estrutura

```
radios-server/
├── server.js          # API REST e servidor de arquivos estáticos
├── package.json
└── public/
    ├── index.html     # formulário de retirada e devolução (acesso via QR)
    ├── painel.html    # painel do CPD
    ├── qrcode.html    # gerador do QR Code para imprimir
    └── estilo.css     # identidade visual única das 3 telas
```

## 🚀 Como rodar

```bash
npm install
npm start
```

| Tela | Endereço |
|---|---|
| Formulário | `http://IP-DO-PC:3000` |
| Painel CPD | `http://IP-DO-PC:3000/painel.html` |
| QR Code | `http://IP-DO-PC:3000/qrcode.html` |

Celulares e PC precisam estar na mesma rede. Senha de exemplo do painel: `cpd035` (altere em `public/painel.html`).

## 🔌 API

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/registros` | Lista todos os registros |
| POST | `/api/retirada` | Registra uma retirada (409 se o rádio já está em uso) |
| POST | `/api/devolucao/:id` | Registra a devolução |
| DELETE | `/api/registro/:id` | Remove um registro |
| DELETE | `/api/registros` | Remove todos os registros |

## ⚠️ Limitações conhecidas

- A senha do painel é conferida no navegador e as rotas de exclusão não exigem autenticação. Indicado apenas para rede interna confiável.
- Persistência em arquivo JSON, sem controle de concorrência.
- Ainda sem testes automatizados.

## 🗺️ Próximos passos

- [ ] Autenticação no servidor (token ou sessão) para o painel e rotas de exclusão
- [ ] Exportar relatório em CSV
- [ ] Testes de API (Postman/Newman) e E2E (Cypress)
- [ ] Troca do JSON por SQLite

## 👤 Autor

Feito por **Thiago** · [GitHub](https://github.com/ThiagoHAlonso)
