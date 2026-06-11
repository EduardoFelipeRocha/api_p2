# API P2

API backend desenvolvida em Node.js com Express para atender dois contextos de persistencia: MongoDB para os recursos carro, moto e marca de roupa, e PostgreSQL para usuarios do sistema.

O projeto utiliza JWT para autenticacao e aplica autorizacao por perfil, separando usuarios comuns de administradores.
As rotas de catalogo usam banco NoSQL porque os documentos podem evoluir com flexibilidade de campos.
O CRUD de usuarios usa banco relacional SQL porque email unico, papeis de acesso e credenciais se beneficiam de restricoes estruturadas.
A aplicacao carrega configuracoes por variaveis de ambiente usando `.env`, mantendo segredos fora do codigo.
Foram adicionados mecanismos de seguranca inspirados na OWASP Top 10, como Helmet, CORS configuravel, rate limit, sanitizacao contra NoSQL Injection, protecao contra parameter pollution e validacao de entrada.
As senhas sao armazenadas com hash BCrypt e nunca sao retornadas nas respostas da API.
A documentacao automatica e disponibilizada via Swagger em `/api-docs`.
Os testes de integracao foram escritos com Jest e Supertest, cobrindo autenticacao, usuarios, carros, motos, marcas de roupa e fluxo de autorizacao.
O Dockerfile empacota a API e o `docker-compose.yml` orquestra API, MongoDB e PostgreSQL.
A execucao principal do trabalho deve ser feita via Docker Compose, garantindo ambiente reproduzivel.

## Como executar

1. Ajuste o arquivo `.env` se desejar trocar credenciais ou porta.
2. Suba os servicos:

```bash
docker compose up --build
```

3. Acesse:

- API: `http://localhost:3000`
- Swagger: `http://localhost:3000/api-docs`

## Testes

Os testes podem ser executados dentro do container da API:

```bash
docker compose run --rm api npm test
```

## Fluxo de autenticacao

1. Crie um usuario em `POST /auth/register`.
2. Faca login em `POST /auth/login`.
3. Envie o token no header:

```http
Authorization: Bearer seu_token_jwt
```

Usuarios com perfil `admin` podem criar, atualizar e remover recursos protegidos e gerenciar usuarios.
