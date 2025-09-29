# Banco API Tests

Projeto de **automação de testes** para a [Banco API](https://github.com/juliodelimas/banco-api), desenvolvido em **JavaScript** com foco em contribuir com a qualidade dos testes nos endpoints REST.

---

## 🎯 Objetivo
Validar os principais fluxos da API Banco:
- Respostas corretas dos endpoints
- Conformidade de status codes
- Estrutura e conteúdo dos retornos JSON

---

## 🛠️ Stack utilizada
- [Node.js](https://nodejs.org/)
- [Mocha](https://mochajs.org/) – Framework de testes
- [Chai](https://www.chaijs.com/) – Biblioteca de asserções
- [Supertest](https://www.npmjs.com/package/supertest) – Testes de integração para HTTP
- [Mochawesome](https://www.npmjs.com/package/mochawesome) – Relatórios em HTML

---

## 📂 Estrutura de diretórios
```
banco-api-tests/
│
├── test/                 # Testes organizados por funcionalidades
│   └── login.test.js
│   └── transferencias.test.js
├── mochawesome-report/    # Relatórios gerados em HTML (após execução)
│
├── .env                   # Configurações locais (não versionado)
├── .gitignore                 
├── package.json           # Dependências e scripts
└── README.md              # Documentação do projeto
```

---

## ⚙️ Configuração do `.env`
Antes de rodar os testes, é necessário criar um arquivo **.env** na raiz do projeto com o seguinte conteúdo:

```ini
BASE_URL=http://localhost:3000
```

> 🔹 Ajuste a `BASE_URL` conforme a URL onde a [Banco API](https://github.com/juliodelimas/banco-api) estiver rodando.

---

## 🚀 Executando os testes
1. Instale as dependências:
```bash
npm install
```

2. Execute os testes:
```bash
npm test
```

3. Gere o relatório em HTML com o Mochawesome:
```bash
npx mocha test --reporter mochawesome
```

O relatório será salvo em:
```
mochawesome-report/mochawesome.html
```

---

## 📖 Documentações úteis
- [Node.js](https://nodejs.org/en/docs/)
- [Mocha](https://mochajs.org/)
- [Chai](https://www.chaijs.com/guide/)
- [Supertest](https://www.npmjs.com/package/supertest)
- [Mochawesome](https://www.npmjs.com/package/mochawesome)
- [Dotenv](https://www.npmjs.com/package/dotenv)

---

## 🤝 Contribuição
Contribuições são bem-vindas!  
Abra uma issue ou envie um pull request para melhorias.

---

## 📜 Licença
Este projeto segue a licença do repositório original [Banco API](https://github.com/juliodelimas/banco-api).
