<div align="center">

# ☁️ CloudFeeder

### _Extração Inteligente de Feeds RSS na Nuvem_

[![Node.js](https://img.shields.io/badge/Node.js-000000?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![Docker](https://img.shields.io/badge/Docker-000000?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)
[![AWS S3](https://custom-icon-badges.demolab.com/badge/AWS_S3-000000.svg?style=for-the-badge&logo=aws&logoColor=white)](https://aws.amazon.com/s3/)
[![AWS EC2](https://custom-icon-badges.demolab.com/badge/AWS_EC2-000000.svg?style=for-the-badge&logo=aws&logoColor=white)](https://aws.amazon.com/ec2/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-000000?style=for-the-badge&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)

</div>

## 📋 Visão Geral

**CloudFeeder** é uma aplicação de extração e processamento de feeds RSS desenvolvida como avaliação técnica das Sprints 2 e 3 do Programa de Bolsas Compass UOL - Artificial Intelligence with AWS (Maio/2025).

O projeto implementa uma solução completa para coleta, processamento e armazenamento de conteúdo RSS do portal [Jovem Nerd](https://jovemnerd.com.br/feed-nerdcast), utilizando tecnologias modernas de desenvolvimento e infraestrutura em nuvem.

## 🏗️ Arquitetura e Tecnologias

### Stack Tecnológica

- **Backend:** Node.js com Express.js
- **Parser RSS:** `rss-parser` para extração e processamento de feeds
- **Segurança:**
  - Helmet.js para proteção de headers HTTP
  - Express Rate Limit para prevenção de DDoS
  - CORS para controle de acesso cross-origin
  - HTTPS com certificados SSL/TLS
- **Containerização:** Docker e Docker Compose
- **Cloud Services:**
  - AWS S3 para armazenamento de dados (via AWS SDK v3)
  - AWS EC2 para hospedagem da aplicação
- **Frontend:** EJS (template engine) com Bootstrap para interface responsiva
- **Logging:** Morgan para registro de requisições HTTP
- **Desenvolvimento:** Nodemon para hot-reload em ambiente de desenvolvimento

### Componentes Principais

- **API REST:** Endpoints para extração e consulta de dados RSS
- **Serviço S3:** Integração com Amazon S3 para persistência de dados em formato JSON
- **Interface Web:** Dashboard interativo com atualização em tempo real
- **Gerenciamento de Projeto:** Metodologia Kanban via GitHub Projects

## ⚡ Funcionalidades

### Extração de Dados

- Parser RSS implementado nativamente para processamento de feeds
- Transformação automática de dados XML em formato JSON estruturado
- Upload automatizado para bucket S3

### API Endpoints

- **Extração:** Endpoint dedicado para coleta e processamento de novos dados
- **Consulta:** Listagem de itens armazenados com suporte a filtros
- **Health Check:** Monitoramento de disponibilidade da aplicação

### Interface do Usuário

- Visualização intuitiva dos dados extraídos
- Atualização em tempo real via interface web
- Design responsivo com Bootstrap

## ⚙️ Configuração

### Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto com as seguintes variáveis:

```env
# AWS Configuration
AWS_ACCESS_KEY_ID=sua_access_key
AWS_SECRET_ACCESS_KEY=sua_secret_key
AWS_REGION=sua_regiao
S3_BUCKET_NAME=nome_do_bucket

# Application
NODE_ENV=production
```

> 🔒 **Importante:** Nunca commite o arquivo `.env` no repositório. Adicione-o ao `.gitignore`.

## 🚀 Como Executar o Projeto

### Pré-requisitos

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (ou Docker Engine e Docker Compose) instalado e em execução
- Conta AWS com acesso ao S3
- Credenciais AWS configuradas

### Instruções de Execução

1. **Construa a imagem Docker e execute o contêiner do projeto:**

   Para que a aplicação possa rodar via HTTPS, o `Dockerfile` gera automaticamente certificados SSL/TLS autoassinados (`server.key` e `server.cert`) dentro do contêiner, usando OpenSSL.

   > ⚠️ **Nota:** Esses certificados são destinados **apenas para desenvolvimento local** e **não devem ser utilizados em ambientes de produção**.

   No diretório raiz do projeto (onde estão o `Dockerfile` e o `docker-compose.yaml`), execute:

   ```sh
   docker compose up --build -d
   ```

   - `--build`: Garante que a imagem seja construída/reconstruída antes de iniciar o contêiner, aplicando quaisquer alterações feitas no `Dockerfile`
   - `-d`: Roda o contêiner em segundo plano (detached mode), liberando seu terminal

   Após a execução, o servidor estará disponível em:

   - **URL:** `https://localhost:443`
   - **Endpoint de teste:** `https://localhost/api/rss/parse?url=https://jovemnerd.com.br/feed-nerdcast/`
   - **Health Check:** `https://localhost/api/health`

   > ⚠️ **Aviso:** Seu navegador pode exibir um alerta de segurança devido ao certificado autoassinado. Isso é esperado em ambiente de desenvolvimento.

2. **Para parar e remover o contêiner (e a rede criada):**

   ```sh
   docker compose down
   ```

3. **Para remover a imagem Docker gerada (opcional):**

   Após `docker compose down`, a imagem construída pode permanecer no sistema. Para removê-la:

   ```sh
   docker rmi cloudfeeder
   ```

   - `cloudfeeder`: Nome da imagem definida no `docker-compose.yaml` para o serviço `web`

## 🔌 Endpoints da API

### Extração de RSS

```http
GET /api/rss?url={feed_url}
```

Extrai e processa um feed RSS, armazenando os dados no S3.

**Parâmetros:**

- `url` (obrigatório): URL do feed RSS

**Resposta de Sucesso (200):**

```json
{
  "status": "success",
  "results": 10,
  "data": [...]
}
```

### Extração via Rota Dedicada

```http
POST /api/extract
```

Rota dedicada para extração de dados RSS.

### Consulta de Itens

```http
GET /
```

Interface web para visualização dos itens armazenados.

### Health Check

```http
GET /api/health
```

Verifica o status de disponibilidade da aplicação.

## 🛡️ Segurança

- **Rate Limiting:** Máximo de 100 requisições por IP a cada 15 minutos
- **Helmet.js:** Headers de segurança HTTP configurados automaticamente
- **HTTPS:** Comunicação criptografada (certificados autoassinados em desenvolvimento)
- **CORS:** Controle de acesso cross-origin habilitado
- **Validação:** Validação de parâmetros obrigatórios nas requisições

## 📁 Estrutura do Projeto

```plaintext
.
├── docker-compose.yaml
├── Dockerfile
├── nodemon.json
├── package.json
├── README.md
├── server.js
└── src/
    ├── app.js
    ├── public/
    │   ├── script.js
    │   └── style.css
    ├── routes/
    │   ├── extract.js
    │   ├── healthCheck.routes.js
    │   └── query.js
    ├── services/
    │   ├── apiService.js
    │   ├── rssService.js
    │   └── s3Service.js
    └── views/
        └── itens_list.ejs
```

## 👥 Equipe de Desenvolvimento

<div align="center">

| Desenvolvedor                 | GitHub                                                                                                                             |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Alison da Costa Silva         | [![GitHub](https://img.shields.io/badge/GitHub-alisuco-181717?style=flat&logo=github)](https://github.com/alisuco)                 |
| Caio Henrique Lopes Sousa     | [![GitHub](https://img.shields.io/badge/GitHub-cls2311-181717?style=flat&logo=github)](https://github.com/cls2311)                 |
| Caroline Paulino Silva Santos | [![GitHub](https://img.shields.io/badge/GitHub-carolinepaulino-181717?style=flat&logo=github)](https://github.com/carolinepaulino) |
| Filipe da Silva Rodrigues     | [![GitHub](https://img.shields.io/badge/GitHub-filipe--rds-181717?style=flat&logo=github)](https://github.com/filipe-rds)          |
| Stefhany Nunes Adiers         | [![GitHub](https://img.shields.io/badge/GitHub-SNunesA-181717?style=flat&logo=github)](https://github.com/SNunesA)                 |

</div>

---

<div align="center">

**CloudFeeder** - _Transformando feeds RSS em insights armazenados na nuvem_ ☁️

Desenvolvido com ❤️ pela equipe do Programa de Bolsas Compass UOL

</div>
